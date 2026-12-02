// ==UserScript==
// @name         陕西电局 · 主页快照导出
// @namespace    local.sn.tax.homesnap
// @version      1.0.1
// @description  全自动逐户切换税号，抓取每户主页网页文字快照，导出 Excel（第一列税号，第二列网页文字快照）
// @author       local
// @match        https://etax.shaanxi.chinatax.gov.cn/*
// @match        https://tpass.shaanxi.chinatax.gov.cn:8443/*
// @match        https://dppt.shaanxi.chinatax.gov.cn:8443/*
// @match        https://znhd.shaanxi.chinatax.gov.cn:8443/*
// @grant        GM_setValue
// @grant        GM_getValue
// @grant        GM_deleteValue
// @grant        GM_addStyle
// @grant        GM_download
// @require      https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js
// @run-at       document-idle
// @noframes
// ==/UserScript==

(function () {
  'use strict';

  /* ====================================================================
   * 常量
   * ================================================================== */
  const HOME_URL = 'https://etax.shaanxi.chinatax.gov.cn/loginb/';
  const SWITCH_URL = 'https://tpass.shaanxi.chinatax.gov.cn:8443/#/identitySwitch/agent';
  const KEY_JOB = 'sn_homesnap_job';
  const KEY_CFG = 'sn_homesnap_cfg';

  const TAXID_RE = /^[0-9A-Z]{15,20}$/;
  const INPUT_WAIT_MS = 30000;    // 等「统一社会信用代码」输入框
  const QUERY_TRIES = 3;          // 点「查询」最多重试次数
  const QUERY_REACT_MS = 8000;    // 点查询后等「表格出现反应」的时间
  const RESULT_WAIT_MS = 15000;   // 表格已刷新后，等目标税号出现的时间
  const DIALOG_WAIT_MS = 20000;   // 等身份切换确认弹窗
  const HOME_READY_MS = 60000;    // 等主页显示目标税号
  const GRAB_EXTRA_MS = 2000;     // 主页就绪后再等一会儿，让「我的待办」等异步块加载完
  const MAX_CELL = 32000;         // Excel 单元格上限 32767，留点余量

  /* ====================================================================
   * 基础工具
   * ================================================================== */
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const pad2 = (n) => String(n).padStart(2, '0');
  function hm(d) {
    const t = d || new Date();
    return `${pad2(t.getHours())}:${pad2(t.getMinutes())}:${pad2(t.getSeconds())}`;
  }
  function nowStamp(d) {
    const t = d || new Date();
    return `${t.getFullYear()}${pad2(t.getMonth() + 1)}${pad2(t.getDate())}_${pad2(t.getHours())}${pad2(t.getMinutes())}${pad2(t.getSeconds())}`;
  }
  const qsa = (root, sel) => Array.from((root || document).querySelectorAll(sel));
  const textMatch = (el, kw) => (el.textContent || '').replace(/\s+/g, '').includes(kw);

  function visible(el) {
    if (!el) return false;
    const s = getComputedStyle(el);
    if (s.display === 'none' || s.visibility === 'hidden' || s.opacity === '0') return false;
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  }

  function clickEl(el) {
    if (!el) return false;
    try { el.scrollIntoView({ block: 'center', inline: 'center' }); } catch (e) { /* ignore */ }
    try {
      ['mouseover', 'mousedown', 'mouseup'].forEach((t) => {
        el.dispatchEvent(new MouseEvent(t, { bubbles: true, cancelable: true }));
      });
    } catch (e) { /* ignore */ }
    try { el.click(); } catch (e) { /* ignore */ }
    return true;
  }

  function setNativeValue(el, value) {
    const proto = Object.getPrototypeOf(el);
    const desc = Object.getOwnPropertyDescriptor(proto, 'value');
    if (desc && desc.set) desc.set.call(el, value); else el.value = value;
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
    el.dispatchEvent(new KeyboardEvent('keyup', { bubbles: true, key: 'Enter' }));
    el.dispatchEvent(new Event('blur', { bubbles: true }));
  }

  /** 只写入值并派发 input/change，不派发 Enter / blur
   *  （避免页面自带的「回车即查询」「失焦即清空」逻辑提前介入，导致后续点不到查询） */
  function fillInput(el, value) {
    const proto = Object.getPrototypeOf(el);
    const desc = Object.getOwnPropertyDescriptor(proto, 'value');
    if (desc && desc.set) desc.set.call(el, value); else el.value = value;
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
  }

  /** 结果表指纹：行数 + 首行/末行文本 + 分页总数，用来判断「查询是否真的刷新了表格」 */
  function tableSig() {
    const rows = qsa(document, '.el-table__row');
    const head = rows.length ? (rows[0].textContent || '').replace(/\s+/g, '').slice(0, 60) : '';
    const tail = rows.length > 1 ? (rows[rows.length - 1].textContent || '').replace(/\s+/g, '').slice(0, 60) : '';
    const totalEl = document.querySelector('.el-pagination__total');
    const total = ((totalEl && totalEl.textContent) || '').replace(/\s+/g, '');
    return rows.length + '|' + head + '|' + tail + '|' + total;
  }

  /** 是否正在加载（Element UI 的 loading 遮罩） */
  function isLoading() {
    return qsa(document, '.el-loading-mask, .el-loading-spinner').some(visible);
  }

  function isHome() {
    return location.hostname === 'etax.shaanxi.chinatax.gov.cn' && location.pathname.startsWith('/loginb');
  }
  function isSwitch() {
    return location.hostname === 'tpass.shaanxi.chinatax.gov.cn' && location.href.includes('identitySwitch');
  }

  /** 标签页在后台时，浏览器把定时器节流到 1 秒以上；这里把轮询间隔放大，避免空转也避免超时误判 */
  function pollInterval() {
    return document.visibilityState === 'hidden' ? 1000 : 300;
  }

  /** 税号解析：支持 Excel 整列粘贴、中文逗号、空格、顿号；自动去重转大写、丢弃公司名 */
  function parseTaxIds(text) {
    const out = [];
    String(text || '')
      .replace(/[\u200b-\u200f\u202a-\u202e\ufeff]/g, '')
      .split(/[，,；;、|｜\t\r\n\s]+/)
      .forEach((seg) => {
        const s = seg.replace(/[^0-9A-Za-z]/g, '').toUpperCase();
        if (!s) return;
        if (s.length <= 20) {
          if (TAXID_RE.test(s)) out.push(s);
          return;
        }
        for (let i = 0; i + 18 <= s.length; i += 18) {
          const piece = s.slice(i, i + 18);
          if (TAXID_RE.test(piece)) out.push(piece);
        }
      });
    return Array.from(new Set(out));
  }

  /* ====================================================================
   * 状态存储
   * ================================================================== */
  const defaultJob = () => ({
    list: [],        // 税号列表
    idx: -1,         // 当前处理到第几家（-1 = 未开始）
    active: false,   // 是否正在跑
    phase: 'idle',   // idle | go | grab | done | fail | paused | finished
    taxId: '',       // 当前目标税号
    err: '',
    mode: 'auto',    // auto = 全自动跑完；step = 一次一家
    rows: [],        // [{ taxId, text }]
    done: [],        // 切户成功的税号
    noPerm: [],      // 无权限的税号
    logs: [],
  });

  const defaultCfg = () => ({ taxText: '', gapMs: 3000, min: false, pos: null });

  function getJob() {
    const raw = GM_getValue(KEY_JOB, null);
    const j = Object.assign(defaultJob(), raw || {});
    if (!Array.isArray(j.list)) j.list = [];
    if (!Array.isArray(j.rows)) j.rows = [];
    if (!Array.isArray(j.done)) j.done = [];
    if (!Array.isArray(j.noPerm)) j.noPerm = [];
    if (!Array.isArray(j.logs)) j.logs = [];
    return j;
  }
  function setJob(j) {
    GM_setValue(KEY_JOB, j);
    render();
  }
  function getCfg() {
    const raw = GM_getValue(KEY_CFG, null);
    return Object.assign(defaultCfg(), raw || {});
  }
  function setCfg(c) { GM_setValue(KEY_CFG, c); }

  function log(msg) {
    const j = getJob();
    j.logs.push(`${hm()} ${msg}`);
    if (j.logs.length > 100) j.logs = j.logs.slice(-100);
    setJob(j);
  }

  /* ====================================================================
   * 主页文字快照
   * ================================================================== */
  function cleanText(s) {
    return String(s || '')
      .replace(/\u00a0/g, ' ')
      .replace(/[ \t]+\n/g, '\n')
      .replace(/\n{3,}/g, '\n\n')
      .replace(/[ \t]{2,}/g, ' ')
      .trim()
      .slice(0, MAX_CELL);
  }

  /** 抓整页文字；先临时隐藏自己的面板，避免把面板文字写进快照 */
  function grabPageText() {
    const p = document.getElementById('snHsWrap');
    const prev = p ? p.style.display : '';
    if (p) p.style.display = 'none';
    let txt = '';
    try {
      const body = document.body;
      txt = body.innerText || '';
      // 某些情况下（如标签页在后台、布局未更新）innerText 可能为空，退回 textContent
      if (!String(txt).trim()) txt = body.textContent || '';
    } catch (e) {
      txt = '';
    }
    if (p) p.style.display = prev;
    return cleanText(txt);
  }

  /** 主页是否已经显示目标税号（左侧企业信息卡加载完成） */
  function homeReady(taxId) {
    const title = document.querySelector('.leftTopItem .title');
    if (!title) return false;
    if (!(title.textContent || '').trim()) return false;
    const body = (document.body.innerText || '').toUpperCase();
    return body.includes(String(taxId || '').toUpperCase());
  }

  async function waitHomeReady(taxId, timeout) {
    const t0 = Date.now();
    while (Date.now() - t0 < timeout) {
      if (abortFlag) return false;
      try { if (homeReady(taxId)) return true; } catch (e) { /* ignore */ }
      await sleep(pollInterval());
    }
    return false;
  }

  /* ====================================================================
   * 导出 Excel
   * ================================================================== */
  function buildAoa(rows) {
    const aoa = [['税号', '网页文字快照']];
    (rows || []).forEach((r) => {
      aoa.push([r.taxId || '', String(r.text == null ? '' : r.text).slice(0, MAX_CELL)]);
    });
    return aoa;
  }

  function revokeLater(url) {
    setTimeout(() => { try { URL.revokeObjectURL(url); } catch (e) { /* ignore */ } }, 20000);
  }

  function saveBlob(blob, fileName) {
    const url = URL.createObjectURL(blob);
    try {
      if (typeof GM_download === 'function') {
        let settled = false;
        GM_download({
          url,
          name: fileName,
          saveAs: false,
          onload: () => { settled = true; revokeLater(url); },
          onerror: () => {
            // 下载器报错时才兜底，且延迟一会儿，避免与成功下载叠加成两份
            setTimeout(() => {
              if (settled) return;
              const a = document.createElement('a');
              a.href = url;
              a.download = fileName;
              document.body.appendChild(a);
              a.click();
              a.remove();
              revokeLater(url);
            }, 1500);
          },
        });
        return;
      }
    } catch (e) { /* 走下面的 a 标签 */ }
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    a.remove();
    revokeLater(url);
  }

  function downloadXlsx(job) {
    const rows = job.rows || [];
    const fileName = `主页快照_${nowStamp()}.xlsx`;
    try {
      if (typeof XLSX === 'undefined') throw new Error('XLSX 未加载');
      const ws = XLSX.utils.aoa_to_sheet(buildAoa(rows));
      ws['!cols'] = [{ wch: 22 }, { wch: 120 }];
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, '主页快照');
      const buf = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
      saveBlob(new Blob([buf], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      }), fileName);
      log(`⬇ 已导出 ${fileName}（${rows.length} 行）`);
    } catch (e) {
      // XLSX 库没加载成功时，退化成 CSV，至少不丢数据
      const csv = buildAoa(rows)
        .map((r) => r.map((c) => `"${String(c == null ? '' : c).replace(/"/g, '""')}"`).join(','))
        .join('\r\n');
      saveBlob(new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' }), fileName.replace(/\.xlsx$/, '.csv'));
      log(`⬇ XLSX 不可用，已导出 CSV（${rows.length} 行）：${(e && e.message) || e}`);
    }
  }

  /* ====================================================================
   * 切户核心（从「电局发票导出」脚本提取）
   * ================================================================== */
  let abortFlag = false;
  let running = false;

  async function waitFor(fn, timeout, interval) {
    const step = interval || pollInterval();
    const t0 = Date.now();
    while (Date.now() - t0 < timeout) {
      if (abortFlag) return null;
      try { const v = fn(); if (v) return v; } catch (e) { /* ignore */ }
      await sleep(step);
    }
    return null;
  }

  async function doSwitch(taxId) {
    const input = await waitFor(
      () => document.querySelector('input[placeholder="请输入统一社会信用代码"]'),
      INPUT_WAIT_MS
    );
    if (abortFlag) return { ok: false, aborted: true };
    if (!input) return { ok: false, step: 1, error: '未找到「请输入统一社会信用代码」输入框' };

    const U = taxId.toUpperCase();

    // 1) 输入税号并回读校验
    fillInput(input, taxId);
    await sleep(300);
    if ((input.value || '').trim().toUpperCase() !== U) {
      fillInput(input, taxId);
      await sleep(300);
    }
    if ((input.value || '').trim().toUpperCase() !== U) {
      return { ok: false, step: 1, error: `输入框未能写入税号（当前值「${input.value}」）` };
    }
    log(`已填入税号 ${taxId}`);

    const qBtn = await waitFor(() => qsa(document, 'button.el-button--primary').find((b) => textMatch(b, '查询')), 12000);
    if (abortFlag) return { ok: false, aborted: true };
    if (!qBtn) return { ok: false, step: 2, error: '未找到「查询」按钮' };

    // 2) 点查询，并确认表格真的刷新了
    //    关键：区分「查询没点到」和「确实没有这个税号」，前者不能记为无权限
    const reactMs = Math.max(2000, Number(getCfg().queryWaitMs) || QUERY_REACT_MS);
    const sig0 = tableSig();
    let reacted = false;
    for (let tries = 1; tries <= QUERY_TRIES && !reacted; tries++) {
      if ((input.value || '').trim().toUpperCase() !== U) fillInput(input, taxId);
      clickEl(qBtn);
      log(`已点击查询（第 ${tries} 次，查询前 ${qsa(document, '.el-table__row').length} 行）`);
      reacted = !!(await waitFor(() => isLoading() || tableSig() !== sig0, reactMs, 200));
      if (!reacted && tries < QUERY_TRIES) log(`点查询后 ${Math.round(reactMs / 1000)} 秒表格无变化，重试点击`);
    }

    // 3) 等本次查询彻底结束
    if (isLoading()) await waitFor(() => !isLoading(), 15000, 200);
    await sleep(400);

    // 4) 清空输入框（此时查询已发出并已有结果，清空不会影响结果）
    try { fillInput(input, ''); } catch (e) { /* ignore */ }
    log('已清空输入框，开始对比结果中的税号');

    // 5) 对比税号：结果表里出现该税号才算成功
    const findRow = () => qsa(document, '.el-table__row').find((tr) => (tr.textContent || '').toUpperCase().includes(U));
    let row = findRow();
    if (!row && reacted) row = await waitFor(findRow, RESULT_WAIT_MS);
    if (abortFlag) return { ok: false, aborted: true };
    if (!row) {
      if (!reacted) {
        return {
          ok: false,
          step: 3,
          error: `连续 ${QUERY_TRIES} 次点「查询」后表格都没有任何变化（查询未生效），未记为无权限，请检查页面状态`,
        };
      }
      return {
        ok: false,
        noPermission: true,
        step: 3,
        error: `查询已刷新，但结果中没有该税号（当前 ${qsa(document, '.el-table__row').length} 行）`,
      };
    }
    log(`结果中已找到该税号（当前 ${qsa(document, '.el-table__row').length} 行），准备进入`);

    const enterBtn = qsa(row, 'button').find((b) => textMatch(b, '进入'));
    if (!enterBtn) return { ok: false, step: 4, error: '结果行中未找到「进入」按钮' };
    clickEl(enterBtn);

    const dlgBtn = await waitFor(() => {
      const box = document.querySelector('.el-message-box__wrapper');
      if (!box || !visible(box)) return null;
      return qsa(box, 'button').find((b) => textMatch(b, '确定'));
    }, DIALOG_WAIT_MS);
    if (abortFlag) return { ok: false, aborted: true };
    if (!dlgBtn) {
      // 弹窗没出现不代表失败：可能页面已经自己跳走、切换其实已生效
      if (!isSwitch()) return { ok: true, viaFallback: true };
      return { ok: false, step: 5, error: '未出现身份切换确认弹窗或未找到「确定」' };
    }
    await sleep(300);
    clickEl(dlgBtn);

    await sleep(4000);
    return { ok: true };
  }

  /* ====================================================================
   * 流程控制
   * ================================================================== */
  function gapMs() {
    const n = Number(getCfg().gapMs);
    return Math.max(0, Number.isFinite(n) ? n : 3000);
  }

  /** 切户页：执行切户，成功后回主页抓快照 */
  async function runOnSwitch() {
    if (running) return;
    const j0 = getJob();
    if (!j0.active || j0.phase !== 'go') return;
    running = true;
    abortFlag = false;
    try {
      const r = await doSwitch(j0.taxId);
      const j = getJob();

      if (r.ok) {
        j.phase = 'grab';
        j.err = '';
        if (!j.done.includes(j.taxId)) j.done.push(j.taxId);
        setJob(j);
        log(`✅ 已切到 ${j.taxId}，回主页抓快照`);
        location.href = HOME_URL;
        return;
      }

      if (r.aborted) {
        const jj = getJob();
        jj.active = false;
        jj.phase = 'paused';
        setJob(jj);
        log('⏸ 已中止');
        return;
      }

      j.err = r.error || '未知错误';
      if (r.noPermission) {
        if (!j.noPerm.includes(j.taxId)) j.noPerm.push(j.taxId);
        setJob(j);
        log(`⚠ ${j.taxId} 无权限`);
      } else {
        setJob(j);
        log(`❌ ${j.taxId} 切户失败：${j.err}`);
      }
      afterItemFail(r.noPermission ? '无权限' : '切户失败');
    } finally {
      running = false;
    }
  }

  /** 主页：等企业信息加载完成后抓文字快照，再决定继续下一家还是停下 */
  async function runOnHome() {
    if (running) return;
    const j0 = getJob();
    if (!j0.active || j0.phase !== 'grab') return;
    running = true;
    abortFlag = false;
    try {
      const taxId = j0.taxId;
      const ready = await waitHomeReady(taxId, HOME_READY_MS);
      if (abortFlag) {
        const ja = getJob();
        ja.active = false;
        ja.phase = 'paused';
        setJob(ja);
        return;
      }
      await sleep(GRAB_EXTRA_MS);
      const text = grabPageText();

      const j = getJob();
      j.rows.push({
        taxId,
        text: ready ? text : `[主页未就绪，可能未切换成功] ${text}`,
      });
      setJob(j);
      log(`📄 已抓取 ${taxId} 主页文字（${text.length} 字）${ready ? '' : '（未就绪）'}`);

      if (j.mode === 'auto' && j.active) {
        setTimeout(() => { goNext(); }, gapMs());
      } else {
        const js = getJob();
        js.active = false;
        js.phase = 'done';
        setJob(js);
        log('已停下，点「下一家」继续');
      }
    } finally {
      running = false;
    }
  }

  function afterItemFail(kind) {
    const j = getJob();
    j.rows.push({ taxId: j.taxId, text: `[${kind}] ${j.err || ''}`.trim() });
    setJob(j);
    if (j.mode === 'auto' && j.active) {
      setTimeout(() => { goNext(); }, gapMs());
    } else {
      const js = getJob();
      js.active = false;
      js.phase = 'fail';
      setJob(js);
    }
  }

  /** 进入下一家；到底则完成并导出 */
  function goNext() {
    const j = getJob();
    if (!j.active) return;
    const next = j.idx + 1;
    if (next >= j.list.length) { completeJob(); return; }
    j.idx = next;
    j.taxId = j.list[next];
    j.phase = 'go';
    j.err = '';
    setJob(j);
    log(`▶ 第 ${next + 1}/${j.list.length} 家：${j.taxId}`);
    if (isSwitch()) {
      runOnSwitch();
    } else {
      setTimeout(() => { location.href = SWITCH_URL; }, 200);
    }
  }

  function completeJob() {
    const j = getJob();
    j.active = false;
    j.phase = 'finished';
    setJob(j);
    log(`🎉 全部完成：共 ${j.list.length} 家，成功 ${j.done.length}，无权限 ${j.noPerm.length}`);
    downloadXlsx(getJob());
  }

  function pauseJob() {
    abortFlag = true;
    const j = getJob();
    j.active = false;
    j.phase = 'paused';
    setJob(j);
    log(`⏸ 已暂停：已处理 ${j.rows.length}/${j.list.length}，导出 Excel`);
    downloadXlsx(getJob());
  }

  /* ====================================================================
   * 面板
   * ================================================================== */
  const CSS = `
  #snHsWrap{position:fixed;z-index:2147483000;left:12px;top:12px;font:13px/1.5 -apple-system,"Segoe UI","Microsoft YaHei",sans-serif;color:#222}
  #snHsCard{width:308px;background:#fff;border:1px solid #dfe3e8;border-radius:10px;box-shadow:0 6px 24px rgba(0,0,0,.14);overflow:hidden}
  #snHsCard.min{width:auto}
  #snHsCard.min .bd{display:none}
  #snHsHead{display:flex;align-items:center;gap:6px;padding:7px 10px;background:#f6f8fb;border-bottom:1px solid #eef0f3;cursor:move;user-select:none}
  #snHsHead .ttl{flex:1;font-weight:600;color:#1f2937}
  #snHsHead button{border:0;background:transparent;cursor:pointer;color:#6b7280;font-size:14px;padding:0 2px}
  #snHsCard.min #snHsHead{background:#fff;border-bottom:0;padding:4px 5px;gap:2px}
  #snHsCard.min #snHsHead .ttl{display:none}
  #snHsCard.min #snHsHead .fold{display:none}
  #snHsCard .miniMain,#snHsCard .gear{display:none}
  #snHsCard.min .miniMain,#snHsCard.min .gear{display:inline-flex;align-items:center}
  #snHsCard .miniMain{padding:4px 11px;border:1px solid #1677ff;background:#1677ff;color:#fff;border-radius:13px;font-size:12px;font-weight:600;line-height:1.4;white-space:nowrap}
  #snHsCard .miniMain:hover{background:#0e63e6}
  #snHsCard.min .miniMain.stop{background:#dc2626;border-color:#dc2626}
  #snHsCard .gear{padding:4px 6px;color:#8a93a0;border-radius:50%}
  #snHsCard .gear:hover{color:#1677ff;background:#eef4ff}
  #snHsCard .gear svg{display:block}
  #snHsCard .bd{padding:10px}
  #snHsCard .stat{margin:6px 0 8px;padding:6px 8px;background:#f7f9fc;border-radius:6px;font-size:12px;color:#333;word-break:break-all}
  #snHsCard .stat b{color:#1677ff}
  #snHsCard .stat .ok{color:#16a34a;font-weight:700}
  #snHsCard .stat .bad{color:#dc2626;font-weight:700}
  #snHsCard .stat .warn{color:#d97706;font-weight:700}
  #snHsCard textarea{width:100%;height:60px;padding:5px 6px;border:1px solid #ccd;border-radius:5px;resize:vertical;font:12px/1.45 Consolas,Menlo,monospace;box-sizing:border-box}
  #snHsCard .btns{display:flex;gap:6px;margin-top:6px}
  #snHsCard button.act{flex:1;padding:7px 8px;border:1px solid #ccd;border-radius:7px;background:#fff;cursor:pointer;font-size:13px}
  #snHsCard button.act.primary{background:#1677ff;color:#fff;border-color:#1677ff;font-weight:600}
  #snHsCard button.act.primary:hover{background:#0e63e6}
  #snHsCard button.act.danger{background:#dc2626;color:#fff;border-color:#dc2626;font-weight:600}
  #snHsCard button.act.ghost{flex:none;padding:6px 8px;font-size:12px;color:#555}
  #snHsCard .row{display:flex;align-items:center;gap:6px;margin-top:8px;font-size:12px;color:#666}
  #snHsCard .row input[type=number]{width:64px;padding:3px 5px;border:1px solid #ccd;border-radius:5px}
  #snHsCard .logs{margin-top:8px;max-height:84px;overflow:auto;font-size:11px;line-height:1.5;color:#6b7280;
    background:#fafbfc;border:1px solid #f0f2f5;border-radius:6px;padding:5px 7px;white-space:pre-wrap;word-break:break-all}
  #snHsCard .tip{font-size:11px;color:#9aa4b2;margin-top:6px;line-height:1.45}
  `;
  try { GM_addStyle(CSS); } catch (e) {
    const s = document.createElement('style');
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  let wrap = null;
  let card = null;

  const PHASE_TEXT = {
    idle: '待开始',
    go: '正在切户…',
    grab: '正在抓取主页文字…',
    done: '已抓完这一家，等你点「下一家」',
    fail: '这一家失败，可点「重切当前」或「下一家」',
    paused: '已暂停',
    finished: '全部完成',
  };

  function render() {
    if (!card) return;
    const j = getJob();
    const total = j.list.length;
    const cur = j.idx >= 0 && j.idx < total ? j.idx + 1 : 0;

    const statEl = card.querySelector('#snHsStat');
    if (statEl) {
      const cls = j.phase === 'finished' || j.phase === 'done' ? 'ok'
        : (j.phase === 'fail' ? 'bad' : (j.phase === 'go' || j.phase === 'grab' ? '' : 'warn'));
      statEl.innerHTML =
        `进度：<b>${cur}</b> / ${total || '—'} 家　已抓取 ${j.rows.length}<br>`
        + `切户成功 ${j.done.length}　无权限 ${j.noPerm.length}<br>`
        + `当前税号：<b>${j.taxId || '—'}</b><br>`
        + `状态：<span class="${cls}">${PHASE_TEXT[j.phase] || j.phase}</span>`
        + (j.err ? `<br><span class="bad">${j.err}</span>` : '');
    }
    const logsEl = card.querySelector('#snHsLogs');
    if (logsEl) {
      const lines = j.logs.slice(-12);
      logsEl.textContent = lines.length ? lines.join('\n') : '（暂无记录）';
      logsEl.scrollTop = logsEl.scrollHeight;
    }
    const mini = card.querySelector('.miniMain');
    if (mini) {
      const runningNow = !!j.active;
      mini.textContent = runningNow ? '暂停' : '开始';
      mini.classList.toggle('stop', runningNow);
      mini.title = runningNow
        ? `暂停并导出 Excel（${j.rows.length}/${total || '—'}）`
        : `全自动开始（第 ${cur + 1}/${total || '—'} 家起）`;
    }
  }

  function buildPanel() {
    const cfg = getCfg();
    wrap = document.createElement('div');
    wrap.id = 'snHsWrap';
    wrap.innerHTML = `
      <div id="snHsCard">
        <div id="snHsHead">
          <span class="ttl">主页快照</span>
          <button class="miniMain" data-act="toggleRun" title="开始 / 暂停">开始</button>
          <button class="gear" data-act="min" title="展开设置" aria-label="设置">
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
          </button>
          <button class="fold" data-act="min" title="收起">–</button>
        </div>
        <div class="bd">
          <div style="font-size:12px;color:#666;margin-bottom:5px">税号列表（可从 Excel 整列粘贴）</div>
          <textarea id="snHsTax" placeholder="每行一个，或用中文逗号分隔"></textarea>
          <div class="stat" id="snHsStat"></div>
          <div class="btns">
            <button class="act primary" data-act="start">开始（全自动）</button>
            <button class="act danger" data-act="pause">暂停并导出</button>
          </div>
          <div class="btns" style="margin-top:6px">
            <button class="act ghost" data-act="step">下一家</button>
            <button class="act ghost" data-act="again">重切当前</button>
            <button class="act ghost" data-act="reset">重置</button>
          </div>
          <div class="row">
            <span>每户间隔</span>
            <input type="number" id="snGap" min="0" step="1"> 秒
            <span style="margin-left:auto;color:#9aa4b2">后台运行会略慢</span>
          </div>
          <div class="logs" id="snHsLogs"></div>
          <div class="tip">「开始」会一户接一户自动切户并抓主页文字，跑到最后或你点「暂停」时才导出 Excel。</div>
        </div>
      </div>
    `;
    document.body.appendChild(wrap);
    card = wrap.querySelector('#snHsCard');

    const tax = card.querySelector('#snHsTax');
    tax.value = cfg.taxText || '';
    tax.addEventListener('change', () => {
      const c = getCfg();
      c.taxText = tax.value;
      setCfg(c);
    });

    const gap = card.querySelector('#snGap');
    gap.value = String(Math.round((Number(cfg.gapMs) || 3000) / 1000));
    gap.addEventListener('change', () => {
      const c = getCfg();
      const sec = Number(gap.value);
      c.gapMs = Math.max(0, Number.isFinite(sec) ? sec : 3) * 1000;
      setCfg(c);
    });

    if (cfg.pos && Number.isFinite(cfg.pos.left) && Number.isFinite(cfg.pos.top)) {
      wrap.style.left = `${cfg.pos.left}px`;
      wrap.style.top = `${cfg.pos.top}px`;
    }
    if (cfg.min) card.classList.add('min');

    card.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-act]');
      if (!btn) return;
      const act = btn.dataset.act;
      if (act === 'min') {
        card.classList.toggle('min');
        const c = getCfg();
        c.min = card.classList.contains('min');
        setCfg(c);
        return;
      }
      if (act === 'toggleRun') { onToggleRun(); return; }
      if (act === 'start') { onStart(); return; }
      if (act === 'pause') { pauseJob(); render(); return; }
      if (act === 'step') { onStep(); return; }
      if (act === 'again') { onRetry(); return; }
      if (act === 'reset') { onReset(); return; }
    });

    // 拖动
    const head = card.querySelector('#snHsHead');
    let drag = null;
    head.addEventListener('mousedown', (e) => {
      if (e.target.closest('button')) return;
      const r = wrap.getBoundingClientRect();
      drag = { x: e.clientX, y: e.clientY, left: r.left, top: r.top };
      e.preventDefault();
    });
    window.addEventListener('mousemove', (e) => {
      if (!drag) return;
      wrap.style.left = `${Math.max(0, drag.left + e.clientX - drag.x)}px`;
      wrap.style.top = `${Math.max(0, drag.top + e.clientY - drag.y)}px`;
    });
    window.addEventListener('mouseup', () => {
      if (!drag) return;
      drag = null;
      const r = wrap.getBoundingClientRect();
      const c = getCfg();
      c.pos = { left: Math.round(r.left), top: Math.round(r.top) };
      setCfg(c);
    });

    render();
  }

  /* ====================================================================
   * 按钮动作
   * ================================================================== */
  function readTaxText() {
    return (card.querySelector('#snHsTax').value || '').trim();
  }

  function prepareList() {
    const taxText = readTaxText();
    const ids = parseTaxIds(taxText);
    if (!ids.length) {
      alert('请先填税号：可以从 Excel 整列直接粘贴，或用中文逗号分隔；税号为 15–20 位字母数字');
      return null;
    }
    const c = getCfg();
    c.taxText = taxText;
    setCfg(c);

    const j = getJob();
    const same = j.list.length === ids.length && j.list.every((v, i) => v === ids[i]);
    if (!same) {
      j.list = ids;
      j.idx = -1;
      j.rows = [];
      j.done = [];
      j.noPerm = [];
    }
    j.list = ids;
    setJob(j);
    return ids;
  }

  function onToggleRun() {
    const j = getJob();
    if (j.active) { pauseJob(); render(); return; }
    onStart();
  }

  function onStart() {
    const ids = prepareList();
    if (!ids) return;
    const j = getJob();
    j.mode = 'auto';

    // 已经跑完一遍，或已到最后一家：开新一轮
    if (j.phase === 'finished' || j.idx + 1 >= ids.length) {
      j.idx = -1;
      j.rows = [];
      j.done = [];
      j.noPerm = [];
      j.active = true;
      j.phase = 'go';
      j.err = '';
      setJob(j);
      goNext();
      return;
    }

    // 上一家已抓完（单步模式下停在这里）：从下一家继续
    if (j.phase === 'done') {
      j.active = true;
      j.phase = 'go';
      setJob(j);
      goNext();
      return;
    }

    // 半路中断：重跑当前这家（它可能没切完或没抓完）
    j.taxId = j.list[j.idx] || j.taxId;
    j.active = true;
    j.phase = 'go';
    j.err = '';
    setJob(j);
    log(`▶ 继续第 ${j.idx + 1}/${j.list.length} 家：${j.taxId}`);
    if (isSwitch()) runOnSwitch();
    else setTimeout(() => { location.href = SWITCH_URL; }, 200);
  }

  function onStep() {
    const ids = prepareList();
    if (!ids) return;
    const j = getJob();
    j.mode = 'step';
    j.active = true;
    j.phase = 'go';
    setJob(j);
    goNext();
  }

  function onRetry() {
    const ids = parseTaxIds(readTaxText());
    if (!ids.length) { alert('请先填税号'); return; }
    const j = getJob();
    if (j.idx < 0) { onStep(); return; }
    j.list = ids;
    j.taxId = ids[j.idx] || j.taxId;
    j.active = true;
    j.phase = 'go';
    j.err = '';
    setJob(j);
    log(`↻ 重切第 ${j.idx + 1}/${ids.length} 家：${j.taxId}`);
    if (isSwitch()) runOnSwitch();
    else setTimeout(() => { location.href = SWITCH_URL; }, 200);
  }

  function onReset() {
    if (!confirm('清空进度与已抓取数据（税号列表保留）？')) return;
    const taxText = readTaxText();
    GM_setValue(KEY_JOB, Object.assign(defaultJob(), { list: [], idx: -1, taxId: '' }));
    const c = getCfg();
    c.taxText = taxText;
    setCfg(c);
    log('进度已重置');
  }

  /* ====================================================================
   * 启动
   * ================================================================== */
  function boot() {
    if (!document.getElementById('snHsWrap')) buildPanel();
    const j = getJob();
    if (!j.active) { render(); return; }

    if (isSwitch()) {
      if (j.phase === 'go') setTimeout(() => { runOnSwitch(); }, 600);
      return;
    }
    if (isHome()) {
      if (j.phase === 'grab') {
        setTimeout(() => { runOnHome(); }, 600);
      } else if (j.phase === 'go') {
        // 兜底：状态是「该切户」却在主页，补一次跳转
        setTimeout(() => { location.href = SWITCH_URL; }, 800);
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
