// ==UserScript==
// @name         陕西电局 · 切户助手
// @namespace    local.sn.tax.switch
// @version      1.1.1
// @description  多税号逐户切换：面板里粘贴税号列表，点一次切一家，切完停下等你点「下一家」
// @author       local
// @match        https://etax.shaanxi.chinatax.gov.cn/*
// @match        https://tpass.shaanxi.chinatax.gov.cn:8443/*
// @match        https://dppt.shaanxi.chinatax.gov.cn:8443/*
// @match        https://znhd.shaanxi.chinatax.gov.cn:8443/*
// @grant        GM_setValue
// @grant        GM_getValue
// @grant        GM_deleteValue
// @grant        GM_addStyle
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
  const KEY_JOB = 'sn_switch_job';
  const KEY_CFG = 'sn_switch_cfg';

  const TAXID_RE = /^[0-9A-Z]{15,20}$/;
  const INPUT_WAIT_MS = 30000;   // 等输入框出现
  const QUERY_TRIES = 3;          // 点「查询」最多重试次数
  const QUERY_REACT_MS = 8000;    // 点查询后等「表格出现反应」的时间
  const RESULT_WAIT_MS = 15000;   // 表格已刷新后，等目标税号出现的时间
  const DIALOG_WAIT_MS = 20000;  // 等身份切换确认弹窗

  /* ====================================================================
   * 基础工具
   * ================================================================== */
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const pad2 = (n) => String(n).padStart(2, '0');
  function hm(d) {
    const t = d || new Date();
    return `${pad2(t.getHours())}:${pad2(t.getMinutes())}:${pad2(t.getSeconds())}`;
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
    list: [],        // 本次税号列表
    idx: -1,         // 当前已处理到第几家（-1 = 还没开始）
    active: false,   // 是否正在执行切户
    phase: 'idle',   // idle | go | done | noperm | fail
    taxId: '',       // 当前目标税号
    err: '',         // 失败原因
    done: [],        // 已成功切过的税号
    noPerm: [],      // 判定无权限的税号
    logs: [],
  });

  const defaultCfg = () => ({ taxText: '', autoHome: true, queryWaitMs: 8000, min: false, pos: null });

  function getJob() {
    const raw = GM_getValue(KEY_JOB, null);
    return Object.assign(defaultJob(), raw || {});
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
    if (j.logs.length > 80) j.logs = j.logs.slice(-80);
    setJob(j);
  }

  /* ====================================================================
   * 切户核心（从「电局发票导出」脚本提取）
   * ================================================================== */
  let abortFlag = false;

  async function waitFor(fn, timeout, interval) {
    const t0 = Date.now();
    while (Date.now() - t0 < timeout) {
      if (abortFlag) return null;
      try { const v = fn(); if (v) return v; } catch (e) { /* ignore */ }
      await sleep(interval || 300);
    }
    return null;
  }

  /**
   * 执行一次切户：输入税号 → 查询 → 清空输入框 → 等结果行 → 进入 → 确定
   * 返回 { ok } | { ok:false, noPermission } | { ok:false, step, error }
   */
  async function doSwitch(taxId) {
    const input = await waitFor(() => document.querySelector('input[placeholder="请输入统一社会信用代码"]'), INPUT_WAIT_MS);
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
    log('已点击「进入」');

    const dlgBtn = await waitFor(() => {
      const box = document.querySelector('.el-message-box__wrapper');
      if (!box || !visible(box)) return null;
      return qsa(box, 'button').find((b) => textMatch(b, '确定'));
    }, DIALOG_WAIT_MS);
    if (abortFlag) return { ok: false, aborted: true };
    if (!dlgBtn) {
      // 弹窗没出现不代表失败：可能页面已经自己跳走、切换其实已生效
      const stillOnSwitch = isSwitch();
      log(`等 ${DIALOG_WAIT_MS / 1000} 秒未出现确认弹窗；当前${stillOnSwitch ? '仍停留在切户页' : '已离开切户页'}`);
      if (!stillOnSwitch) return { ok: true, viaFallback: true };
      return { ok: false, step: 5, error: '未出现身份切换确认弹窗或未找到「确定」' };
    }
    await sleep(300);
    clickEl(dlgBtn);
    log('已点击身份切换确认「确定」');

    await sleep(4000);
    return { ok: true };
  }

  /* ====================================================================
   * 执行入口
   * ================================================================== */
  let running = false;

  async function runOnce() {
    if (running) return;
    const j0 = getJob();
    if (!j0.active) return;
    running = true;
    abortFlag = false;
    const taxId = j0.taxId;

    try {
      j0.phase = 'go';
      setJob(j0);
      const r = await doSwitch(taxId);

      const j = getJob();
      j.active = false;

      if (r.ok) {
        j.phase = 'done';
        j.err = '';
        if (!j.done.includes(taxId)) j.done.push(taxId);
        setJob(j);
        log(`✅ 已切到 ${taxId}（第 ${j.idx + 1}/${j.list.length} 家）`);
        if (getCfg().autoHome && !isHome()) {
          setTimeout(() => { location.href = HOME_URL; }, 1500);
        }
      } else if (r.noPermission) {
        j.phase = 'noperm';
        j.err = r.error;
        if (!j.noPerm.includes(taxId)) j.noPerm.push(taxId);
        setJob(j);
        log(`⚠ ${taxId} 无权限，已跳过（点「下一家」继续）`);
      } else if (r.aborted) {
        j.phase = 'fail';
        j.err = '已手动中止';
        setJob(j);
        log('已中止');
      } else {
        j.phase = 'fail';
        j.err = r.error || '未知错误';
        setJob(j);
        log(`❌ 切户失败（第 ${j.idx + 1} 家）：${j.err}`);
      }
    } catch (e) {
      const j = getJob();
      j.active = false;
      j.phase = 'fail';
      j.err = `异常：${(e && e.message) || e}`;
      setJob(j);
      log(`❌ 异常：${j.err}`);
    } finally {
      running = false;
      render();
    }
  }

  /* ====================================================================
   * 面板
   * ================================================================== */
  const CSS = `
  #snSwWrap{position:fixed;z-index:2147483000;left:12px;top:12px;font:13px/1.5 -apple-system,"Segoe UI","Microsoft YaHei",sans-serif;color:#222}
  #snSwCard{width:300px;background:#fff;border:1px solid #dfe3e8;border-radius:10px;box-shadow:0 6px 24px rgba(0,0,0,.14);overflow:hidden}
  #snSwCard.min{width:auto}
  #snSwCard.min .bd{display:none}
  #snSwHead{display:flex;align-items:center;gap:6px;padding:7px 10px;background:#f6f8fb;border-bottom:1px solid #eef0f3;cursor:move;user-select:none}
  #snSwHead .ttl{flex:1;font-weight:600;color:#1f2937}
  #snSwHead button{border:0;background:transparent;cursor:pointer;color:#6b7280;font-size:14px;padding:0 2px}
  /* 最小化时：左侧「下一家」，右侧齿轮 */
  #snSwCard.min #snSwHead{background:#fff;border-bottom:0;padding:4px 5px;gap:2px}
  #snSwCard.min #snSwHead .ttl{display:none}
  #snSwCard.min #snSwHead .fold{display:none}
  #snSwCard .miniNext,#snSwCard .gear{display:none}
  #snSwCard.min .miniNext,#snSwCard.min .gear{display:inline-flex;align-items:center}
  #snSwCard .miniNext{padding:4px 11px;border:1px solid #1677ff;background:#1677ff;color:#fff;border-radius:13px;font-size:12px;font-weight:600;line-height:1.4;white-space:nowrap}
  #snSwCard .miniNext:hover{background:#0e63e6}
  #snSwCard .gear{padding:4px 6px;color:#8a93a0;border-radius:50%}
  #snSwCard .gear:hover{color:#1677ff;background:#eef4ff}
  #snSwCard .gear svg{display:block}
  #snSwCard .bd{padding:10px}
  #snSwCard .row{display:flex;align-items:center;gap:6px;margin-bottom:8px}
  #snSwCard .row label{width:52px;text-align:right;color:#555;flex:none}
  #snSwCard textarea{width:100%;height:64px;padding:5px 6px;border:1px solid #ccd;border-radius:5px;resize:vertical;font:12px/1.45 Consolas,Menlo,monospace}
  #snSwCard .stat{margin:8px 0;padding:6px 8px;background:#f7f9fc;border-radius:6px;font-size:12px;color:#333;word-break:break-all}
  #snSwCard .stat b{color:#1677ff}
  #snSwCard .stat .ok{color:#16a34a;font-weight:700}
  #snSwCard .stat .bad{color:#dc2626;font-weight:700}
  #snSwCard .stat .warn{color:#d97706;font-weight:700}
  #snSwCard .btns{display:flex;gap:6px;margin-top:6px}
  #snSwCard button.act{flex:1;padding:7px 10px;border:1px solid #ccd;border-radius:7px;background:#fff;cursor:pointer;font-size:13px}
  #snSwCard button.act.primary{background:#1677ff;color:#fff;border-color:#1677ff;font-weight:600}
  #snSwCard button.act.primary:hover{background:#0e63e6}
  #snSwCard button.act.ghost{flex:none;padding:6px 9px;font-size:12px;color:#555}
  #snSwCard .mini{display:flex;gap:6px;margin-top:6px}
  #snSwCard .logs{margin-top:8px;max-height:92px;overflow:auto;font-size:11px;line-height:1.5;color:#6b7280;
    background:#fafbfc;border:1px solid #f0f2f5;border-radius:6px;padding:5px 7px;white-space:pre-wrap;word-break:break-all}
  #snSwCard .tip{font-size:11px;color:#9aa4b2;margin-top:6px;line-height:1.45}
  `;
  try { GM_addStyle(CSS); } catch (e) {
    const s = document.createElement('style');
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  let wrap = null;
  let card = null;
  let dragging = false;

  const PHASE_TEXT = {
    idle: '待开始',
    go: '正在切户…',
    done: '已切好，等你点「下一家」',
    noperm: '该税号无权限，可点「下一家」跳过',
    fail: '切户失败，可点「重切当前」再试',
  };

  function render() {
    if (!card) return;
    const j = getJob();
    const total = j.list.length;
    const cur = j.idx >= 0 && j.idx < total ? j.idx + 1 : 0;
    const statEl = card.querySelector('#snSwStat');
    if (statEl) {
      const phaseCls = j.phase === 'done' ? 'ok' : (j.phase === 'fail' ? 'bad' : (j.phase === 'noperm' ? 'warn' : ''));
      statEl.innerHTML =
        `进度：<b>${cur}</b> / ${total || '—'} 家`
        + `　成功 ${j.done.length}　无权限 ${j.noPerm.length}<br>`
        + `当前税号：<b>${j.taxId || '—'}</b><br>`
        + `状态：<span class="${phaseCls}">${PHASE_TEXT[j.phase] || j.phase}</span>`
        + (j.err ? `<br><span class="bad">${j.err}</span>` : '');
    }
    const logsEl = card.querySelector('#snSwLogs');
    if (logsEl) {
      const lines = j.logs.slice(-12);
      logsEl.textContent = lines.length ? lines.join('\n') : '（暂无记录）';
      logsEl.scrollTop = logsEl.scrollHeight;
    }
    const miniNext = card.querySelector('.miniNext');
    if (miniNext) miniNext.title = total ? `切下一家（当前 ${cur}/${total}）` : '切下一家';
  }

  function buildPanel() {
    const cfg = getCfg();
    wrap = document.createElement('div');
    wrap.id = 'snSwWrap';
    wrap.innerHTML = `
      <div id="snSwCard">
        <div id="snSwHead">
          <span class="ttl">切户助手</span>
          <button class="miniNext" data-act="next" title="切下一家">下一家</button>
          <button class="gear" data-act="min" title="展开设置" aria-label="设置">
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
          </button>
          <button class="fold" data-act="min" title="收起">–</button>
        </div>
        <div class="bd">
          <div style="font-size:12px;color:#666;margin-bottom:5px">税号列表（可从 Excel 整列粘贴）</div>
          <textarea id="snSwTax" placeholder="每行一个，或用中文逗号分隔"></textarea>
          <div class="stat" id="snSwStat"></div>
          <div class="btns">
            <button class="act primary" data-act="next">下一家</button>
          </div>
          <div class="mini">
            <button class="act ghost" data-act="again">重切当前</button>
            <button class="act ghost" data-act="stop">停止</button>
            <button class="act ghost" data-act="reset">重置进度</button>
          </div>
          <div class="tip" style="margin-top:8px">
            <label style="display:flex;gap:5px;align-items:center;cursor:pointer">
              <input type="checkbox" id="snSwAutoHome"> 切完自动回主页
            </label>
          </div>
          <div class="logs" id="snSwLogs"></div>
          <div class="tip">点「下一家」切一家，切完自动停下；无权限或失败时点「下一家」继续跳过。</div>
        </div>
      </div>
    `;
    document.body.appendChild(wrap);
    card = wrap.querySelector('#snSwCard');

    const tax = card.querySelector('#snSwTax');
    tax.value = cfg.taxText || '';
    tax.addEventListener('change', () => {
      const c = getCfg();
      c.taxText = tax.value;
      setCfg(c);
    });
    const auto = card.querySelector('#snSwAutoHome');
    auto.checked = cfg.autoHome !== false;
    auto.addEventListener('change', () => {
      const c = getCfg();
      c.autoHome = auto.checked;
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
      if (act === 'next') { onClickNext(); return; }
      if (act === 'again') { onClickAgain(); return; }
      if (act === 'stop') { onClickStop(); return; }
      if (act === 'reset') { onClickReset(); return; }
    });

    // 拖动
    const head = card.querySelector('#snSwHead');
    let drag = null;
    head.addEventListener('mousedown', (e) => {
      if (e.target.closest('button')) return;
      const r = wrap.getBoundingClientRect();
      drag = { x: e.clientX, y: e.clientY, left: r.left, top: r.top };
      dragging = true;
      e.preventDefault();
    });
    window.addEventListener('mousemove', (e) => {
      if (!drag) return;
      const left = Math.max(0, drag.left + e.clientX - drag.x);
      const top = Math.max(0, drag.top + e.clientY - drag.y);
      wrap.style.left = `${left}px`;
      wrap.style.top = `${top}px`;
    });
    window.addEventListener('mouseup', () => {
      if (!drag) return;
      drag = null;
      dragging = false;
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
  function startTarget(idx, taxText) {
    const ids = parseTaxIds(taxText);
    if (!ids.length) {
      alert('请先填税号：可以从 Excel 整列直接粘贴，或用中文逗号分隔；税号为 15–20 位字母数字');
      return false;
    }
    const c = getCfg();
    c.taxText = taxText;
    setCfg(c);

    const j = getJob();
    j.list = ids;
    j.idx = idx;
    j.taxId = ids[idx] || '';
    j.active = true;
    j.phase = 'go';
    j.err = '';
    setJob(j);
    log(`目标：第 ${idx + 1}/${ids.length} 家 ${j.taxId}`);
    return true;
  }

  function onClickNext() {
    const taxText = (card.querySelector('#snSwTax').value || '').trim();
    const ids = parseTaxIds(taxText);
    if (!ids.length) {
      alert('请先填税号：可以从 Excel 整列直接粘贴，或用中文逗号分隔；税号为 15–20 位字母数字');
      return;
    }
    const j = getJob();
    const nextIdx = j.idx < 0 ? 0 : j.idx + 1;
    if (nextIdx >= ids.length) {
      alert(`已经是最后一家了（共 ${ids.length} 家）。要重来请点「重置进度」。`);
      return;
    }
    if (!startTarget(nextIdx, taxText)) return;
    if (isSwitch()) {
      runOnce();
    } else {
      location.href = SWITCH_URL;
    }
  }

  function onClickAgain() {
    const taxText = (card.querySelector('#snSwTax').value || '').trim();
    const j = getJob();
    if (j.idx < 0) { onClickNext(); return; }
    if (!startTarget(j.idx, taxText)) return;
    if (isSwitch()) runOnce();
    else location.href = SWITCH_URL;
  }

  function onClickStop() {
    abortFlag = true;
    const j = getJob();
    j.active = false;
    j.phase = 'fail';
    j.err = '已手动中止';
    setJob(j);
    log('已手动中止');
  }

  function onClickReset() {
    if (!confirm('清空当前进度（税号列表保留）？')) return;
    const taxText = (card.querySelector('#snSwTax').value || '').trim();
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
    if (!document.getElementById('snSwWrap')) buildPanel();

    // 切户页：若有待执行任务，自动跑
    if (isSwitch()) {
      const j = getJob();
      if (j.active) setTimeout(() => { runOnce(); }, 600);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
