// ==UserScript==
// @name         抖音评分标记（快捷键）
// @namespace    dsh.local.douyin.scorehotkey
// @version      9.3.0
// @description  评分制过滤 + 快捷键标注：按 Z 喜欢 / R 讨厌即自动调整命中标签权重，并抓取话题标签入词库；空格暂停跳过
// @author       lead
// @match        https://www.douyin.com/*
// @grant        GM_setValue
// @grant        GM_getValue
// @grant        GM_deleteValue
// @run-at       document-end
// ==/UserScript==

/* ============================================================
 * 抖音评分标记脚本 v9.3.0 —— 完整免责声明
 *
 * 本注释块为完整声明，与同目录 DISCLAIMER.md 一致。
 * 下载、安装、运行、复制、修改或分发本项目的任何部分，
 * 即表示您已完整阅读、理解并接受以下全部内容。
 * 如不同意其中任何一项，请立即停止使用并删除本项目。
 *
 * 联系方式（仅用于权利通知与合规沟通）：luoxiashuang11@gmail.com
 * ============================================================
 * # 免责声明
 *
 * **项目名称**：抖音广告过滤脚本（`douyin-ad-skipper.user.js`）
 * **当前版本**：v5.5.0
 * **作者**：lead
 * **发布日期**：2026 年 11 月 22 日
 *
 * > **请先阅读**
 * > 本声明是本项目使用条件的组成部分。下载、安装、运行、复制、修改或分发本项目的任何部分，即表示您已完整阅读、理解并接受本声明的全部内容。如您不同意其中任何一项，请立即停止使用并删除本项目。
 * > 本声明不构成法律意见。如您对自身使用行为的合法性存有疑问，请咨询具备相应资质的专业人士。
 *
 * ---
 *
 * ## 一、项目性质
 *
 * 1. 本项目是个人开发者出于**学习、研究与技术交流**目的编写的浏览器用户脚本（UserScript），需在 Tampermonkey、Violentmonkey 等用户脚本管理器环境中运行。
 * 2. 本项目**不是**抖音、字节跳动或其关联公司的官方产品，**未获得**其授权、认可、赞助或技术支持，与上述主体**不存在**任何隶属、合作、代理或其他关联关系。
 * 3. 项目中出现的"抖音"等名称、商标、标识，其权利归相应权利人所有。本项目仅在说明兼容对象的必要范围内使用上述名称，不构成对任何商标权的取得、主张或授权。
 * 4. 本项目面向个人用户免费提供，用于非商业的学习与研究。作者保留变更授权方式的权利。
 *
 * ## 二、许可范围
 *
 * ### 2.1 授权使用
 *
 * 在遵守所在地法律法规以及您与相关平台之间协议的前提下，您可以：
 *
 * - 阅读、学习本项目的源代码，用于前端技术、DOM 操作、事件模拟等方向的学习与研究；
 * - 在您本人拥有或有权使用的设备上安装并运行本项目，对个人浏览体验作个性化调整；
 * - 在隔离的测试环境（测试账号、独立浏览器配置文件等）中验证功能；
 * - 按本声明第七节的条件转发、转载本项目。
 *
 * ### 2.2 禁止使用
 *
 * 您**不得**将本项目用于：
 *
 * 1. 任何商业用途，包括但不限于出售、出租、付费分发、捆绑销售，或作为付费产品或服务的组成部分；
 * 2. 任何违反中华人民共和国法律或您所在地法律的行为；
 * 3. 规避付费内容、会员权益、付费墙、加密保护或其他技术保护措施，或获取您无权访问的内容；
 * 4. 批量、自动化地抓取、采集、存储或传播平台数据及他人个人信息；
 * 5. 攻击、干扰、破坏平台或其他用户的正常服务，包括但不限于伪造流量、刷量、恶意消耗平台资源；
 * 6. 冒充官方产品、冒充权利人，或以任何方式使他人误认为本项目已获官方授权；
 * 7. 植入恶意代码、后门、数据回传、挖矿程序等损害使用者利益的功能。
 *
 * ### 2.3 权利保留
 *
 * 除本节明确授予的权利外，作者保留对本项目的全部权利。未取得作者事先书面许可，不得超出上述范围使用本项目。
 *
 * ## 三、风险告知
 *
 * **使用本项目存在现实风险。以下风险不会因您阅读或接受本声明而消失，也不会因本声明而转移给作者。**
 *
 * ### 3.1 风险速查
 *
 * | 风险类型 | 典型情形 | 可能性 | 可能后果 | 承担方 |
 * | --- | --- | --- | --- | --- |
 * | 账号与服务 | 平台判定存在自动化脚本干预 | 中 | 功能限制、内容下架、警告、封禁 | 使用者 |
 * | 兼容与误判 | 平台改版、页面结构变化 | 高 | 脚本失效、误跳过正常内容 | 使用者 |
 * | 法律与合规 | 被主张妨碍平台服务正常运行 | 低至中 | 民事索赔、行政责任 | 使用者 |
 * | 信息安全 | 安装来源不明的篡改版本 | 视来源而定 | 信息泄露、恶意代码执行 | 使用者 |
 *
 * ### 3.2 账号与服务风险
 *
 * 1. 平台用户协议通常禁止使用第三方插件、脚本或其他自动化手段干预其服务运行。使用本项目**可能被平台判定为异常行为或违规**，进而导致功能限制、内容下架、账号警告、临时封禁或永久封禁。
 * 2. 平台可能随时更新页面结构、接口或风控策略，导致本项目失效，或产生非预期行为（例如误跳过正常内容、误触其他控件）。
 * 3. 本项目通过模拟用户操作（点击、滚轮、键盘事件）实现内容切换。此类模拟事件缺少真实用户输入的可信属性，可能被平台的安全机制识别。
 *
 * ### 3.3 法律与合规风险
 *
 * 1. 相关法律禁止干扰他人网络正常功能，禁止妨碍、破坏其他经营者合法提供的网络产品或者服务的正常运行。本项目通过模拟用户输入改变平台既定的内容展示逻辑，在特定情形下**可能被主张落入上述规定的范围**，尤其是商业化使用、规模性使用，或已对平台造成实际影响时。
 * 2. 互联网广告应当显著标明关闭标志并确保一键关闭，这是法律对广告主、广告发布者设定的义务。本项目针对重复广告干扰浏览体验的问题而设计，但**该设计初衷不构成对本项目合法性的证明**，也不能排除第 1 项所述风险。
 * 3. 将本项目提供给他人、公开传播或用于经营场景，其法律风险通常**高于**个人在自有设备上的学习性使用；传播者、修改者可能因此承担独立责任。
 *
 * ### 3.4 技术与安全风险
 *
 * 1. 本项目按"现状"提供，可能存在缺陷、误判，或与特定浏览器版本、脚本管理器版本不兼容。
 * 2. 本项目以明文 JavaScript 形式分发，任何人均可修改。**请仅从您信任的来源获取本项目**，并在安装前自行核对代码内容与文件哈希（见第八节）。
 * 3. 安装用户脚本本身涉及在浏览器中执行第三方代码，请自行评估脚本管理器的安全设置与权限配置。
 *
 * ### 3.5 第三方权益
 *
 * 本项目的运行可能影响广告主、广告发布者及平台的商业利益。作者尊重上述主体的合法权益，无意通过本项目获取不正当利益，亦无意损害其正当经营。
 *
 * ## 四、数据处理说明
 *
 * **本项目的设计原则是：数据只留在您的设备上。**
 *
 * 经对 v5.5.0 版本源代码的核查，其技术特征如下：
 *
 * 1. **不含网络通信代码**。项目中没有 `fetch`、`XMLHttpRequest`、`sendBeacon`、`WebSocket` 或 `GM_xmlhttpRequest` 的调用，不会向任何服务器发送数据。
 * 2. **权限范围仅限本地存储**。所申请的用户脚本管理器权限为 `GM_setValue`、`GM_getValue`、`GM_deleteValue`，均用于在本机保存配置。
 * 3. **读取范围限于当前页面**。运行时会读取当前页面已渲染的可见文本与 DOM 结构（如视频描述、昵称、按钮文字）。这些读取**仅在本机内存中完成**，用于匹配您自行设定的关键词、白名单或元素规则，不写入磁盘，也不离开您的设备。
 * 4. **配置仅存本机**。您的配置（关键词、白名单、面板位置与大小、跳过统计等）仅保存在本机浏览器中，您可随时清除。
 * 5. **主动操作才涉及本地写入**。仅在您主动执行操作时（例如点击"导出配置"或"复制日志"），项目才可能调用浏览器剪贴板接口写入文本，或将内容以 JSON 文件保存到本机下载目录。这两个动作均由您本人触发，目标均为本机，不涉及任何上传。
 * 6. **会向页面注入界面元素，并接管右键菜单**。脚本会在页面角落注入一个浮窗按钮与设置面板，并在您右键点击页面时会拦截浏览器默认菜单、替换为脚本提供的"屏蔽/豁免"菜单（该行为可在设置中关闭）。这些注入元素随页面刷新消失，不写入磁盘，也不修改平台的服务端数据。
 * 7. **本地配置清单**。脚本通过 `GM_setValue`（不可用时回退 `localStorage`）在本机保存以下键，均以 `adskip.v9.` 开头：`pos`、`size`、`opacity`、`panelW`、`panelH`、`keywords`、`whitelist`、`keywordLimit`、`whitelistLimit`、`elementRules`、`enabled`、`flipDirection`、`giveUpOnFail`、`nextArrowDir`、`pickEnabled`、`scanFullPage`、`ignoreRightBar`、`showSkipToast`、`detectDelay`、`cooldown`、`stepWait`、`pollMs`、`maxPerMinute`。您可在用户脚本管理器中清除全部数据。
 * 8. **对页面性能的影响**。脚本以可配置的间隔（默认约 250ms）扫描当前可见区域的文本，并对元素规则做合并选择器查询。默认配置下开销很低；但若将扫描间隔调到极小、或配置数千条元素规则，会明显增加页面 CPU 占用，进而影响滚动与播放流畅度。此类配置由使用者自行选择，后果亦由其承担。
 * 9. **不修改平台数据，不上传内容**。脚本只改变本机的浏览行为（跳过当前内容），不发送评论、不点赞、不修改账号状态，也不将页面内容传输至外部。此点同样仅适用于原始版本，第三方修改版不受此约束。
 *
 * 需要特别说明：**上述特征仅适用于作者发布的原始版本**。任何第三方修改版都可能改变这些行为，作者无法保证其安全性，亦不对此承担责任。获取本项目时请核对第八节所列的文件哈希。
 *
 * ## 五、无担保
 *
 * 本项目按"现状"（AS IS）与"现有"（AS AVAILABLE）提供，不附带任何明示或默示的担保，包括但不限于：
 *
 * - 适销性、特定用途适用性的担保；
 * - 不侵权、无错误的担保；
 * - 持续可用、与平台长期兼容的担保；
 * - 检测准确性的担保（包括漏判与误判）。
 *
 * ## 六、责任限制
 *
 * 在适用法律允许的最大范围内：
 *
 * 1. 作者**不对**您因使用或无法使用本项目而产生的任何直接、间接、偶然、特殊、惩罚性或后果性损失承担责任，包括但不限于账号封禁或受限、数据丢失、设备损坏、利润损失、商誉损失及第三方索赔。
 * 2. 作者**不对**任何第三方修改版、转载版、二次打包版的行为、内容或安全性承担责任。
 * 3. 您理解并同意，使用本项目是您**自主、自愿**的决定，相关风险由您**自行评估并承担**。
 *
 * ## 七、转发、转载与修改
 *
 * 1. 您可以在保留本声明完整内容并注明原作者与来源的前提下，免费转发、转载或再分发本项目。
 * 2. 您对原始代码的任何修改由您**自行负责**；您应当在显著位置说明该版本经过修改，且**不得**以原作者名义发布。
 * 3. 您不得删除、篡改、规避或以任何方式使本声明失效。转载时**必须**随附本声明全文。
 * 4. 因您的分发、修改、宣传或使用行为引发的任何争议、索赔或法律责任，由您**独立承担**，与原作者无关。
 *
 * ## 八、文件完整性与来源核验
 *
 * 为防止他人以本项目名义分发被篡改的脚本，现公布当前版本的完整性信息，供下载后自行核对：
 *
 * - 文件名：`douyin-ad-skipper.user.js`
 * - 版本：`v5.5.0`
 * - 大小：见同目录 DISCLAIMER.md
 * - 行数：见同目录 DISCLAIMER.md
 * - SHA-256：【见 DISCLAIMER.md】
 *
 * Windows PowerShell 校验命令：
 *
 * ```powershell
 * Get-FileHash .\douyin-ad-skipper.user.js -Algorithm SHA256
 * ```
 *
 * 哈希值记录于同目录 DISCLAIMER.md。哈希不一致意味着文件已被修改，**请勿安装**。
 *
 * ## 九、权利通知与下架
 *
 * 1. 作者尊重他人的知识产权与其他合法权益。如任何权利人认为本项目侵犯其合法权益（包括但不限于著作权、商标权、商业秘密或其他权利），请通过下方联系方式告知作者，并提供权属证明与具体理由。
 * 2. 参照《中华人民共和国民法典》关于网络侵权"通知—删除"的处理思路，作者在核实后**将及时修改、删除相关内容或停止分发**。
 *
 * **联系方式**：`luoxiashuang11@gmail.com`（仅用于权利通知与合规沟通，不处理技术咨询或功能请求）
 *
 * ## 十、本声明的效力边界
 *
 * **请务必理解以下事实，以免对本声明产生误解：**
 *
 * 1. 本声明是作者对项目性质、使用范围与风险分配的**说明与约定**，其作用在于明确各方预期。它**不能**：
 *    - 免除作者依法应承担的责任；
 *    - 使违反法律强制性规定的行为合法化；
 *    - 作为使用者违反法律法规或平台协议的抗辩理由。
 * 2. 本声明的任何条款如被有管辖权的机关认定为无效或不可执行，**不影响**其余条款的效力。
 * 3. 本声明**不构成对任何具体行为合法性的保证或判断**。
 *
 * ## 十一、适用法律与争议解决
 *
 * 本声明的订立、效力、解释与履行适用**中华人民共和国法律**（不含冲突法规则）。因本声明或本项目产生的争议，双方应友好协商解决；协商不成的，提交作者住所地有管辖权的人民法院处理。
 *
 * ## 十二、生效与变更
 *
 * 1. 本声明自 2026 年 11 月 22 日起生效，适用于本项目 v5.5.0 及此后版本。
 * 2. 作者可能不时更新本声明。更新后的声明自发布之日起生效，并适用于发布时仍在使用本项目的用户。
 * 3. 本文引用的法律法规名称与条款，以发布时现行有效的文本为准；如相关法律修订，以修订后文本为准。
 *
 * ---
 *
 * **最后更新**：2026 年 11 月 23 日
 * **作者**：lead
 *
 * ---
 * ---
 *
 * # 附录 A：脚本内嵌的免责声明
 *
 * 自 `v5.5.0` 起，**完整免责声明已作为注释块内嵌**在 `douyin-ad-skipper.user.js` 的 `// ==/UserScript==` 元数据之后、立即执行函数之前。这意味着：
 *
 * - 即使脚本被单独转发、未附带本文件，内嵌文本仍构成完整声明；
 * - 内嵌版本与本文件内容一致，唯第八节（文件完整性）改为指向本文件，因为脚本无法在自己的注释里引用自身的哈希；
 * - 修改脚本时**不要删除该注释块**，否则将违反第七节关于不得删除声明的约定。
 *
 * 若需在其他场合引用精简版，可使用下面的摘要：
 *
 * ```javascript
 * /* ------------------------------------------------------------------
 *  * 抖音广告过滤脚本 v5.5.0 —— 免责声明（摘要）
 *  *
 *  * 1. 本项目仅供个人学习、研究与技术交流，禁止商业使用及任何违法用途。
 *  * 2. 本项目与抖音、字节跳动及其关联公司无任何关系，未获其授权或认可。
 *  * 3. 使用本脚本可能违反平台用户协议，可能导致账号被限制、封禁等后果；
 *  *    相关风险由使用者自行评估并承担，作者不承担任何责任。
 *  * 4. 本项目按"现状"提供，不作任何明示或默示担保，作者不对使用后果负责。
 *  * 5. 本版本不收集、不上传任何数据，配置仅保存在您本机浏览器。
 *  * 6. 如您不同意上述内容，请立即停止使用并删除本脚本。
 *  *
 *  * 完整免责声明见同目录 DISCLAIMER.md，其内容为本项目许可条件的组成部分。
 *  * 联系方式（仅用于权利通知与合规沟通）：luoxiashuang11@gmail.com
 *  * SHA-256: 【见 DISCLAIMER.md】
 *  * ------------------------------------------------------------------ * /
 * ```
 *
 * # 附录 B：群公告 / 网盘说明（纯文本版）
 *
 * 适合贴在聊天群公告、网盘分享说明、帖子正文等处，可整段复制：
 *
 * ```text
 * 【免责声明｜请务必阅读】
 *
 * 本脚本为个人学习研究作品，免费分享，仅供技术交流，禁止商业使用及任何违法用途。
 *
 * 1. 本脚本与抖音、字节跳动及其关联公司无任何关系，非官方产品，未获其授权或认可。
 * 2. 使用本脚本可能违反平台用户协议，存在账号被限制、封禁的风险，请自行评估并承担。
 * 3. 本版本不收集、不上传任何数据，所有配置仅保存在你本机浏览器，可随时清除。
 * 4. 脚本按"现状"提供，可能随平台改版失效，不保证可用性，作者不承担使用后果。
 * 5. 请勿使用来源不明的修改版；安装前建议核对文件哈希（见分享页说明）。
 *
 * 如不同意以上内容，请立即停止使用并删除本脚本。
 * 完整声明见 DISCLAIMER.md。
 * ```
 *
 * # 附录 C：发布前自查清单（作者自用，不必随脚本发布）
 *
 * - [x] 第九节的**联系方式**已填写为真实可用的渠道。
 * - [ ] 声明中的版本号、文件大小、行数、SHA-256 与本次发布的文件**完全一致**；每次发版后重新计算并更新。
 * - [ ] 发布前再次确认脚本内**没有**新增 `fetch` / `XMLHttpRequest` / `GM_xmlhttpRequest` / `sendBeacon` 等外联代码——一旦加入数据上报，第四节"不收集不上传"的表述即变成虚假陈述，风险显著上升。
 * - [ ] 已在脚本头部加入附录 A 的注释块。
 * - [ ] 分发页面的标题、封面、简介中**没有**"官方""破解""永久免费""内部版"等易引起误解的表述。
 * - [ ] 没有任何暗示与平台存在合作、授权、关联关系的文案、Logo 或图标。
 * - [ ] 没有设置付费下载、打赏解锁、引流到私域变现等安排。若确有此类安排，需重新评估法律风险——它与第二节"禁止商业使用"的定位直接冲突。
 * - [ ] 若打算改用 MIT 等标准开源许可证：请注意 MIT **允许商业使用**，与本声明第二节冲突。二者只能择一，或相应调整声明措辞。
 * - [ ] 已在测试账号环境完整运行一遍，确认不会误跳过正常内容。
 * - [ ] 转载页面保留本声明全文，未作删减或改写。
 * ============================================================ */

(function () {
    'use strict';

    /* ============================================================
     * 0. 配置与存储
     * ============================================================ */
    const KEYS = {
        pos: 'adskip.v9.pos',
        size: 'adskip.v9.size',
        opacity: 'adskip.v9.opacity',
        keywords: 'adskip.v9.keywords',
        enabled: 'adskip.v9.enabled',
        flipDirection: 'adskip.v9.flipDirection',
        giveUpOnFail: 'adskip.v9.giveUpOnFail',
        nextArrowDir: 'adskip.v9.nextArrowDir',
        detectDelay: 'adskip.v9.detectDelay',
        cooldown: 'adskip.v9.cooldown',
        stepWait: 'adskip.v9.stepWait',
        pollMs: 'adskip.v9.pollMs',
        elementRules: 'adskip.v9.elementRules',
        exemptSelectors: 'adskip.v9.exemptSelectors',
        pickEnabled: 'adskip.v9.pickEnabled',
        scanFullPage: 'adskip.v9.scanFullPage',
        ignoreRightBar: 'adskip.v9.ignoreRightBar',
        keywordLimit: 'adskip.v9.keywordLimit',
        whitelistLimit: 'adskip.v9.whitelistLimit',
        showSkipToast: 'adskip.v9.showSkipToast',
        muteOnSkip: 'adskip.v9.muteOnSkip',
        muteDuration: 'adskip.v9.muteDuration',
        toastDuration: 'adskip.v9.toastDuration',
        toastMax: 'adskip.v9.toastMax',
        highlightEnabled: 'adskip.v9.highlightEnabled',
        highlightDuration: 'adskip.v9.highlightDuration',
        tagHits: 'adskip.v9.tagHits',
        exemptNotOverrideAds: 'adskip.v9.exemptNotOverrideAds',
        exemptBloggerAds: 'adskip.v9.exemptBloggerAds',
        superExemptEnabled: 'adskip.v9.superExemptEnabled',
        superWhitelist: 'adskip.v9.superWhitelist',
        autoHideEnabled: 'adskip.v9.autoHideEnabled',
        autoHideDelay: 'adskip.v9.autoHideDelay',
        maxPerMinute: 'adskip.v9.maxPerMinute',
        keywordEnabled: 'adskip.v9.keywordEnabled',
        whitelistEnabled: 'adskip.v9.whitelistEnabled',
        elementEnabled: 'adskip.v9.elementEnabled',
        adsEnabled: 'adskip.v9.adsEnabled',
        blockLive: 'adskip.v9.blockLive',
        blockWordWeight: 'adskip.v9.blockWordWeight',
        exemptWordWeight: 'adskip.v9.exemptWordWeight',
        blockElementWeight: 'adskip.v9.blockElementWeight',
        exemptElementWeight: 'adskip.v9.exemptElementWeight',
        presetAdWeight: 'adskip.v9.presetAdWeight',
        presetLiveWeight: 'adskip.v9.presetLiveWeight',
        passThreshold: 'adskip.v9.passThreshold',
        scanElements: 'adskip.v9.scanElements',
        scanMode: 'adskip.v9.scanMode',
        keywordScores: 'adskip.v9.keywordScores',
        blockScoreMemory: 'adskip.v9.blockScoreMemory',
        exemptScoreMemory: 'adskip.v9.exemptScoreMemory',
        hotkeyEnabled: 'adskip.v9.hotkeyEnabled',
        likeDelta: 'adskip.v9.likeDelta',
        dislikeDelta: 'adskip.v9.dislikeDelta',
        autoCapture: 'adskip.v9.autoCapture',
        captureExemptScore: 'adskip.v9.captureExemptScore',
        captureBlockScore: 'adskip.v9.captureBlockScore',
        migratedV9: 'adskip.v9.migratedV9',
        blockWordWeights: 'adskip.v9.blockWordWeights',
        exemptWordWeights: 'adskip.v9.exemptWordWeights',
        adBadgeEnabled: 'adskip.v9.adBadgeEnabled',
        shopAnchorEnabled: 'adskip.v9.shopAnchorEnabled',
        shopTextEnabled: 'adskip.v9.shopTextEnabled',
        sameStyleEnabled: 'adskip.v9.sameStyleEnabled',
        productCardEnabled: 'adskip.v9.productCardEnabled',
        adTexts: 'adskip.v9.adTexts',
        adTextLimit: 'adskip.v9.adTextLimit',
        adTextEnabled: 'adskip.v9.adTextEnabled',
        subPos: 'adskip.v9.subPos',
        subW: 'adskip.v9.subW',
        subH: 'adskip.v9.subH',
        whitelist: 'adskip.v9.whitelist',
        panelW: 'adskip.v9.panelW',
        panelH: 'adskip.v9.panelH'
    };

    const LIMIT = {
        sizeMin: 8,
        sizeMax: 200,
        opacityMin: 1,
        opacityMax: 100
    };

    const DEFAULTS = {
        size: 40,
        opacity: 96,
        pos: { right: 16, bottom: 120 }
    };

    const CFG = {
        directionTtl: 45000,   // 用户方向记忆有效期
        maxAttempts: 3         // 同一条视频最多尝试几轮
    };

    function clampNum(v, min, max, def) {
        const n = parseInt(v, 10);
        if (isNaN(n)) return def;
        return Math.max(min, Math.min(max, n));
    }

    const store = {
        get(key, def) {
            try {
                if (typeof GM_getValue === 'function') {
                    const v = GM_getValue(key);
                    return v === undefined ? def : v;
                }
            } catch (e) { /* ignore */ }
            try {
                const raw = localStorage.getItem(key);
                return raw ? JSON.parse(raw) : def;
            } catch (e) { return def; }
        },
        set(key, val) {
            try {
                if (typeof GM_setValue === 'function') { GM_setValue(key, val); return; }
            } catch (e) { /* ignore */ }
            try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) { /* ignore */ }
        },
        del(key) {
            try {
                if (typeof GM_deleteValue === 'function') { GM_deleteValue(key); return; }
            } catch (e) { /* ignore */ }
            try { localStorage.removeItem(key); } catch (e) { /* ignore */ }
        }
    };

    const state = {
        size: clampNum(store.get(KEYS.size, DEFAULTS.size), LIMIT.sizeMin, LIMIT.sizeMax, DEFAULTS.size),
        opacity: clampNum(store.get(KEYS.opacity, DEFAULTS.opacity), LIMIT.opacityMin, LIMIT.opacityMax, DEFAULTS.opacity),
        pos: store.get(KEYS.pos, null),
        keywords: [],
        keywordLimit: clampNum(store.get(KEYS.keywordLimit, 60), 1, 1000000, 60),
        whitelistLimit: clampNum(store.get(KEYS.whitelistLimit, 60), 1, 1000000, 60),
        showSkipToast: store.get(KEYS.showSkipToast, true),
        // 跳过时临时静音，避免广告声音漏出
        muteOnSkip: store.get(KEYS.muteOnSkip, true),
        // 跳转后保持静音的时长（毫秒），用户可自行调大
        muteDuration: clampNum(store.get(KEYS.muteDuration, 650), 0, 5000, 650),
        // 跳过原因浮窗：停留时长与同时展示数量
        toastDuration: clampNum(store.get(KEYS.toastDuration, 5000), 1000, 20000, 5000),
        toastMax: clampNum(store.get(KEYS.toastMax, 3), 1, 8, 3),
        // 检测时在页面上闪烁命中的关键词
        highlightEnabled: store.get(KEYS.highlightEnabled, true),
        highlightDuration: clampNum(store.get(KEYS.highlightDuration, 1300), 300, 5000, 1300),
        exemptNotOverrideAds: store.get(KEYS.exemptNotOverrideAds, false),
        // 博主豁免词（@ 开头）不覆盖广告：只放行普通视频，博主的带货广告仍然跳过
        exemptBloggerAds: store.get(KEYS.exemptBloggerAds, false),
        // 超级豁免：被标记的豁免词连广告也放行，优先级高于「豁免不覆盖广告」
        superExemptEnabled: store.get(KEYS.superExemptEnabled, true),
        superWhitelist: (function () {
            const raw = store.get(KEYS.superWhitelist, []);
            if (!Array.isArray(raw)) return [];
            return raw.filter(v => typeof v === 'string' && v.trim()).map(v => v.trim());
        })(),
        // 无操作自动隐藏：面板与子窗口闲置一段时间后自动收起
        autoHideEnabled: store.get(KEYS.autoHideEnabled, true),
        autoHideDelay: clampNum(store.get(KEYS.autoHideDelay, 10000), 2000, 600000, 10000),
        // 三个独立开关：屏蔽标签 / 豁免标签 / 元素屏蔽
        keywordEnabled: store.get(KEYS.keywordEnabled, true),
        whitelistEnabled: store.get(KEYS.whitelistEnabled, true),
        elementEnabled: store.get(KEYS.elementEnabled, true),
        adsEnabled: store.get(KEYS.adsEnabled, true),
        // 屏蔽直播：见到直播间直接跳过，优先级同广告
        blockLive: store.get(KEYS.blockLive, false),

        /* ---------- 评分制核心配置 ---------- */
        // 屏蔽词每命中一次扣多少分（负数）
        blockWordWeight: clampNum(store.get(KEYS.blockWordWeight, -10), -10000, 0, -10),
        // 豁免词每命中一次加多少分
        exemptWordWeight: clampNum(store.get(KEYS.exemptWordWeight, 100), 0, 10000, 100),
        // 屏蔽元素命中扣分
        blockElementWeight: clampNum(store.get(KEYS.blockElementWeight, -100), -10000, 0, -100),
        // 豁免元素命中加分
        exemptElementWeight: clampNum(store.get(KEYS.exemptElementWeight, 100), 0, 10000, 100),
        // 预制广告检测每命中一项扣分
        presetAdWeight: clampNum(store.get(KEYS.presetAdWeight, -60), -10000, 0, -60),
        // 预制直播检测扣分
        presetLiveWeight: clampNum(store.get(KEYS.presetLiveWeight, -100), -10000, 0, -100),
        // 总分低于该阈值则跳过
        passThreshold: clampNum(store.get(KEYS.passThreshold, 0), -10000, 10000, 0),

        // 扫描元素与扫描模式：card=只扫卡片 / whitelist=只扫列出的元素 / append=卡片+列出的元素
        scanElements: (function () {
            const raw = store.get(KEYS.scanElements, []);
            if (!Array.isArray(raw)) return [];
            return raw.filter(v => typeof v === 'string' && v.trim()).map(v => v.trim()).slice(-200);
        })(),
        scanMode: (function () {
            const v = store.get(KEYS.scanMode, 'card');
            return (v === 'whitelist' || v === 'append') ? v : 'card';
        })(),
        // 单个词的实际权重：{ "老师": -20 }；没有记录时用上面的默认权重
        blockWordWeights: (function () {
            const raw = store.get(KEYS.blockWordWeights, {});
            return (raw && typeof raw === 'object' && !Array.isArray(raw)) ? raw : {};
        })(),
        exemptWordWeights: (function () {
            const raw = store.get(KEYS.exemptWordWeights, {});
            return (raw && typeof raw === 'object' && !Array.isArray(raw)) ? raw : {};
        })(),

        /* ---------- 统一关键词评分 ---------- */
        // 每个关键词的评分：正数倾向放行，负数倾向跳过
        keywordScores: (function () {
            const raw = store.get(KEYS.keywordScores, {});
            return (raw && typeof raw === 'object' && !Array.isArray(raw)) ? raw : {};
        })(),
        // 添加时「屏蔽 / 豁免」两个按钮各自记忆的分数
        blockScoreMemory: clampNum(store.get(KEYS.blockScoreMemory, -10), -10000, 0, -10),
        exemptScoreMemory: clampNum(store.get(KEYS.exemptScoreMemory, 100), 0, 10000, 100),

        /* ---------- 快捷键标注 ---------- */
        hotkeyEnabled: store.get(KEYS.hotkeyEnabled, true),
        likeDelta: clampNum(store.get(KEYS.likeDelta, 10), 0, 1000, 10),
        dislikeDelta: clampNum(store.get(KEYS.dislikeDelta, 10), 0, 1000, 10),
        autoCapture: store.get(KEYS.autoCapture, true),
        captureExemptScore: clampNum(store.get(KEYS.captureExemptScore, 50), 0, 10000, 50),
        captureBlockScore: clampNum(store.get(KEYS.captureBlockScore, -5), -10000, 0, -5),
        // 内置广告判定的逐项开关
        adBadgeEnabled: store.get(KEYS.adBadgeEnabled, true),
        shopAnchorEnabled: store.get(KEYS.shopAnchorEnabled, true),
        shopTextEnabled: store.get(KEYS.shopTextEnabled, true),
        sameStyleEnabled: store.get(KEYS.sameStyleEnabled, true),
        productCardEnabled: store.get(KEYS.productCardEnabled, true),
        // 广告文字（优先级等同于内置广告判定）
        adTexts: [],
        adTextLimit: clampNum(store.get(KEYS.adTextLimit, 60), 1, 1000000, 60),
        adTextEnabled: store.get(KEYS.adTextEnabled, true),
        // 三级层子窗口：位置（null = 自动吸附主面板侧边）、宽、高（0 = 自适应）
        subPos: store.get(KEYS.subPos, null),
        subW: clampNum(store.get(KEYS.subW, 340), 240, 800, 340),
        subH: clampNum(store.get(KEYS.subH, 0), 0, 4000, 0),
        maxPerMinute: clampNum(store.get(KEYS.maxPerMinute, 40), 1, 10000, 40),
        enabled: store.get(KEYS.enabled, true),
        flipDirection: store.get(KEYS.flipDirection, false),
        giveUpOnFail: store.get(KEYS.giveUpOnFail, true),
        // next-arrow 实际对应的方向：0 未校准，1 向下，-1 向上
        nextArrowDir: (function () {
            const v = parseInt(store.get(KEYS.nextArrowDir, 0), 10);
            return (v === 1 || v === -1) ? v : 0;
        })(),
        // 可调的节奏参数（毫秒）
        detectDelay: clampNum(store.get(KEYS.detectDelay, 200), 0, 600000, 200),
        cooldown: clampNum(store.get(KEYS.cooldown, 500), 0, 600000, 500),
        stepWait: clampNum(store.get(KEYS.stepWait, 700), 50, 600000, 700),
        pollMs: clampNum(store.get(KEYS.pollMs, 500), 50, 600000, 500),
        // 元素屏蔽规则
        elementRules: normalizeRules(store.get(KEYS.elementRules, [])),
        // 豁免元素：命中的元素整棵子树不参与检测
        exemptSelectors: (function () {
            const raw = store.get(KEYS.exemptSelectors, []);
            if (!Array.isArray(raw)) return [];
            return raw.filter(v => typeof v === 'string' && v.trim()).map(v => v.trim()).slice(-500);
        })(),
        pickEnabled: store.get(KEYS.pickEnabled, true),
        // 扫描范围：true = 当前视口可见的所有内容，false = 只扫当前播放卡片
        scanFullPage: store.get(KEYS.scanFullPage, true),
        // 全页面扫描时豁免右侧互动栏（点赞/评论/收藏区），避免误判
        ignoreRightBar: store.get(KEYS.ignoreRightBar, true),
        // 二级层面板尺寸（0 表示高度自适应）
        panelW: clampNum(store.get(KEYS.panelW, 288), 200, 1200, 288),
        panelH: clampNum(store.get(KEYS.panelH, 0), 0, 4000, 0)
    };

    state.keywords = normalizeKeywords(store.get(KEYS.keywords, []), state.keywordLimit);
    state.whitelist = normalizeKeywords(store.get(KEYS.whitelist, []), state.whitelistLimit);
    state.adTexts = normalizeKeywords(store.get(KEYS.adTexts, []), state.adTextLimit);

    /* ---------- 标签触发统计：{ 标签: { t: 最后触发时间, c: 次数 } } ---------- */
    let tagHits = {};
    let tagHitsDirty = false;
    let tagHitsTimer = null;

    function loadTagHits() {
        try {
            const v = store.get(KEYS.tagHits, {});
            tagHits = (v && typeof v === 'object' && !Array.isArray(v)) ? v : {};
        } catch (e) {
            tagHits = {};
        }
    }

    function scheduleTagHitsSave() {
        tagHitsDirty = true;
        if (tagHitsTimer) return;
        tagHitsTimer = setTimeout(() => {
            tagHitsTimer = null;
            if (!tagHitsDirty) return;
            tagHitsDirty = false;
            store.set(KEYS.tagHits, tagHits);
        }, 2000);
    }

    function noteTagHit(kw) {
        if (!kw) return;
        const cur = tagHits[kw] || { t: 0, c: 0 };
        cur.t = Date.now();
        cur.c = (cur.c || 0) + 1;
        tagHits[kw] = cur;
        scheduleTagHitsSave();
    }

    function getTagHits(kw) {
        const v = tagHits[kw];
        if (!v) return { t: 0, c: 0 };
        return { t: v.t || 0, c: v.c || 0 };
    }

    // 启动时清掉已删除标签的统计，避免无限膨胀
    function pruneTagHits() {
        const alive = new Set(state.keywords.concat(state.whitelist, state.adTexts));
        let changed = false;
        Object.keys(tagHits).forEach(k => {
            if (!alive.has(k)) {
                delete tagHits[k];
                changed = true;
            }
        });
        if (changed) scheduleTagHitsSave();
    }

    /* ---------- 关键词联合匹配器：一次扫描命中所有词 ---------- */
    let keywordRegex = null;

    function escapeRegExp(s) {
        return String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }

    function rebuildKeywordMatcher() {
        const kws = state.keywords;
        if (!kws.length) {
            keywordRegex = null;
            return;
        }

        // 长词排前面，避免「护眼灯」被「护眼」抢先匹配
        const sorted = kws.slice().sort((a, b) => b.length - a.length);

        try {
            keywordRegex = new RegExp(sorted.map(escapeRegExp).join('|'), 'gi');
        } catch (e) {
            keywordRegex = null;
        }
    }

    function matchKeyword(text) {
        if (!keywordRegex || !text) return null;
        keywordRegex.lastIndex = 0;
        const m = keywordRegex.exec(text);
        keywordRegex.lastIndex = 0;
        return m ? m[0] : null;
    }

    // 收集一段文本里命中的全部词（用于浮窗列出多个原因）
    function collectHits(re, text) {
        const hits = [];
        if (!re || !text) return hits;

        re.lastIndex = 0;
        let m;
        let guard = 0;
        while ((m = re.exec(text)) !== null && guard++ < 500) {
            const w = m[0];
            if (w && !hits.some(h => h.toLowerCase() === w.toLowerCase())) hits.push(w);
            if (m.index === re.lastIndex) re.lastIndex++;
        }
        re.lastIndex = 0;
        return hits;
    }

    /* ---------- 豁免词匹配器：命中则完全不做跳过 ---------- */
    let whitelistRegex = null;

    function rebuildWhitelistMatcher() {
        const kws = state.whitelist;
        if (!kws.length) {
            whitelistRegex = null;
            return;
        }
        const sorted = kws.slice().sort((a, b) => b.length - a.length);
        try {
            whitelistRegex = new RegExp(sorted.map(escapeRegExp).join('|'), 'gi');
        } catch (e) {
            whitelistRegex = null;
        }
    }

    function matchWhitelist(text) {
        if (!whitelistRegex || !text) return null;
        whitelistRegex.lastIndex = 0;
        const m = whitelistRegex.exec(text);
        whitelistRegex.lastIndex = 0;
        return m ? m[0] : null;
    }

    /* ---------- 广告文字匹配器：命中后按广告级处理 ---------- */
    let adTextRegex = null;

    function rebuildAdTextMatcher() {
        const kws = state.adTexts;
        if (!kws.length) {
            adTextRegex = null;
            return;
        }
        const sorted = kws.slice().sort((a, b) => b.length - a.length);
        try {
            adTextRegex = new RegExp(sorted.map(escapeRegExp).join('|'), 'gi');
        } catch (e) {
            adTextRegex = null;
        }
    }

    function matchAdText(text) {
        if (!adTextRegex || !text) return null;
        adTextRegex.lastIndex = 0;
        const m = adTextRegex.exec(text);
        adTextRegex.lastIndex = 0;
        return m ? m[0] : null;
    }

    function normalizeRules(list) {
        if (!Array.isArray(list)) return [];
        return list.filter(r => r && (r.selector || r.text)).slice(-1000000);
    }

    function normalizeKeywords(list, limit) {
        if (!Array.isArray(list)) return [];
        const max = clampNum(limit, 1, 1000000, 60);
        const out = [];
        const seen = new Set();
        for (const item of list) {
            const k = String(item || '').trim();
            if (!k) continue;
            const low = k.toLowerCase();
            if (seen.has(low)) continue;
            seen.add(low);
            out.push(k);
        }
        return out.slice(0, max);
    }

    /* ============================================================
     * 1. 通用小工具
     * ============================================================ */
    let toastEl = null;
    let toastTimer = null;

    /* ---------- 跳过原因浮窗（可堆叠，可点击跳转） ---------- */
    let toastStackEl = null;

    function ensureToastStack() {
        if (toastStackEl && toastStackEl.isConnected) return toastStackEl;
        if (!document.body) return null;
        toastStackEl = document.createElement('div');
        toastStackEl.id = 'adskip-toasts';
        document.body.appendChild(toastStackEl);
        return toastStackEl;
    }

    // 点击浮窗里的词 → 打开对应标签页并定位
    function jumpFromToast(kind, text) {
        const kw = extractTagFromReason(text) || String(text || '').trim();
        if (!kw) return;

        if (kind === 'exempt') {
            switchTab('whitelist');
            setTimeout(() => locateTag('ad-wl-tags', kw), 180);
            return;
        }

        // 屏蔽原因：区分关键词与广告文字
        const isAdText = state.adTexts.some(k => k.toLowerCase() === kw.toLowerCase());
        if (isAdText) {
            switchTab('ads');
            setTimeout(() => locateTag('ad-adtext-tags', kw), 180);
        } else {
            switchTab('tags');
            setTimeout(() => locateTag('ad-tags', kw), 180);
        }
    }

    // 浮窗里的屏蔽原因是否来自「广告文字」词库
    function isAdTextWord(text) {
        const t = String(text || '').trim().toLowerCase();
        if (!t) return false;
        return state.adTexts.some(k => String(k).toLowerCase() === t);
    }

    /* ---------- 检测时在页面上闪烁命中词 ---------- */
    const HIGHLIGHT_COLORS = {
        block: 'rgba(248,113,113,.55)',   // 屏蔽：红
        exempt: 'rgba(74,222,128,.55)',   // 豁免：绿
        super: 'rgba(163,230,53,.6)',     // 强豁免：黄绿
        adtext: 'rgba(217,70,239,.55)'    // 广告文字：艳紫
    };

    // 找出某个词在页面文本里的所有位置（不修改原 DOM）
    function findWordRects(word) {
        const rects = [];
        if (!word || !document.body) return rects;

        const lw = word.toLowerCase();
        let node;
        let visited = 0;

        try {
            const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
                acceptNode(n) {
                    const p = n.parentElement;
                    if (!p) return NodeFilter.FILTER_REJECT;
                    if (p.closest('#adskip-panel-wrap, #adskip-fab, #adskip-toasts, #adskip-toast, #adskip-highlights, .ad-pick-menu, script, style, noscript')) {
                        return NodeFilter.FILTER_REJECT;
                    }
                    const t = n.nodeValue;
                    if (!t || !t.toLowerCase().includes(lw)) return NodeFilter.FILTER_REJECT;
                    return NodeFilter.FILTER_ACCEPT;
                }
            });

            while ((node = walker.nextNode()) && visited++ < 4000) {
                const text = node.nodeValue;
                const lower = text.toLowerCase();
                let idx = lower.indexOf(lw);

                while (idx >= 0) {
                    const range = document.createRange();
                    try {
                        range.setStart(node, idx);
                        range.setEnd(node, idx + word.length);
                        const rs = range.getClientRects();
                        for (const r of rs) {
                            if (r.width >= 4 && r.height >= 6) {
                                rects.push({ left: r.left, top: r.top, width: r.width, height: r.height });
                            }
                        }
                    } catch (e) { /* ignore */ }

                    idx = lower.indexOf(lw, idx + word.length);
                    if (rects.length > 120) return rects;
                }
            }
        } catch (e) { /* ignore */ }

        return rects;
    }

    // hits: [{ text, kind }]，kind ∈ block / exempt / super / adtext
    function highlightHits(hits) {
        if (!state.highlightEnabled) return;

        const list = (hits || []).filter(h => h && h.text);
        if (!list.length) return;

        const old = document.getElementById('adskip-highlights');
        if (old) old.remove();

        const box = document.createElement('div');
        box.id = 'adskip-highlights';
        document.body.appendChild(box);

        let painted = 0;

        list.forEach(h => {
            const color = HIGHLIGHT_COLORS[h.kind] || HIGHLIGHT_COLORS.block;
            const rects = findWordRects(h.text);

            rects.forEach(r => {
                if (painted > 200) return;
                painted++;

                const d = document.createElement('div');
                d.className = 'ad-hl';
                d.style.left = r.left + 'px';
                d.style.top = r.top + 'px';
                d.style.width = r.width + 'px';
                d.style.height = r.height + 'px';
                d.style.background = color;
                box.appendChild(d);
            });
        });

        if (!box.children.length) {
            box.remove();
            return;
        }

        const dur = clampNum(state.highlightDuration, 300, 5000, 1300);
        setTimeout(() => { box.remove(); }, dur);
    }

    // 格式：豁免1 | 豁免2 // 屏蔽1 | 屏蔽2
    function showSkipToastCard(info) {
        const box = ensureToastStack();
        if (!box || !info) return;

        let exempts = Array.isArray(info.exempts) ? info.exempts.slice() : [];
        let blocks = Array.isArray(info.blocks) ? info.blocks.slice() : [];

        // 兜底：有些调用只给了 detail（没有结构化原因），
        // 这里从句子里解析出词，保证单个词也能按类型上色。
        // 只去掉行尾的括号说明，保留词内自带的括号（如 @某人（纯享））。
        if (!exempts.length && !blocks.length && info.detail) {
            const d = String(info.detail);
            const stripTail = (s) => s.replace(/（[^）]*）\s*$/, '').trim();

            const exAll = d.match(/^豁免：(.*)$/);
            if (exAll) {
                const w = stripTail(exAll[1]);
                if (w) exempts = [w];
            }

            const blAll = d.match(/^(?:广告文字|标签|元素|元素规则)：(.*)$/);
            if (blAll) {
                const w = stripTail(blAll[1]);
                if (w) blocks = [w];
            }
        }

        const card = document.createElement('div');
        card.className = 'ad-toast-card';

        // 最左侧显示总分
        if (typeof info.score === 'number') {
            const scoreEl = document.createElement('span');
            scoreEl.className = 'ad-toast-score' + (info.score > 0 ? ' positive' : '');
            scoreEl.textContent = info.score > 0 ? '+' + info.score : String(info.score);
            scoreEl.title = '页面总分（低于阈值 ' + state.passThreshold + ' 时跳过）';
            card.appendChild(scoreEl);
        }

        const makeWord = (text, kind) => {
            const el = document.createElement('span');
            el.className = kind === 'exempt' ? 'ad-toast-ex' : 'ad-toast-bl';
            el.textContent = text;
            el.title = '点击跳转到对应标签';
            el.addEventListener('click', (e) => {
                e.stopPropagation();
                jumpFromToast(kind, text);
            });
            return el;
        };

        const makeSep = () => {
            const el = document.createElement('span');
            el.className = 'ad-toast-sep';
            el.textContent = '|';
            return el;
        };

        exempts.forEach((t, i) => {
            if (i) card.appendChild(makeSep());
            card.appendChild(makeWord(t, 'exempt'));
        });

        if (exempts.length && blocks.length) {
            const div = document.createElement('span');
            div.className = 'ad-toast-div';
            div.textContent = '//';
            card.appendChild(div);
        }

        blocks.forEach((t, i) => {
            if (i) card.appendChild(makeSep());

            const el = makeWord(t, 'block');

            // 广告文字标签加金色 *AD 后缀，标明它来自广告词库
            if (isAdTextWord(t)) {
                const ad = document.createElement('em');
                ad.className = 'ad-toast-ad';
                ad.textContent = '*AD';
                el.appendChild(ad);
            }

            card.appendChild(el);
        });

        // 兜底：没有结构化原因时显示原始描述
        if (!exempts.length && !blocks.length) {
            const el = document.createElement('span');
            el.textContent = info.detail || '已跳过';
            card.appendChild(el);
        }

        box.appendChild(card);

        // 数量上限：移除最旧的一条
        const max = clampNum(state.toastMax, 1, 8, 3);
        while (box.children.length > max) {
            box.removeChild(box.firstChild);
        }

        const dur = clampNum(state.toastDuration, 1000, 20000, 5000);
        setTimeout(() => {
            card.classList.add('out');
            setTimeout(() => card.remove(), 240);
        }, dur);
    }

    function toast(msg) {
        if (!document.body) return;
        if (!toastEl) {
            toastEl = document.createElement('div');
            toastEl.id = 'adskip-toast';
            document.body.appendChild(toastEl);
        }
        toastEl.onclick = null;
        toastEl.classList.remove('action');
        toastEl.textContent = msg;
        toastEl.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toastEl.classList.remove('show'), 1800);
    }

    // 带点击动作的提示：点击后执行 onClick，5 秒内有效
    let toastActionTimer = null;
    let toastActionHandler = null;

    function toastAction(msg, onClick) {
        if (!document.body) return;
        if (!toastEl) {
            toastEl = document.createElement('div');
            toastEl.id = 'adskip-toast';
            document.body.appendChild(toastEl);
        }

        clearTimeout(toastActionTimer);
        toastActionHandler = onClick || null;

        toastEl.textContent = msg;
        toastEl.classList.add('show');
        toastEl.classList.toggle('action', !!toastActionHandler);

        toastEl.onclick = (e) => {
            e.stopPropagation();
            const fn = toastActionHandler;
            toastEl.classList.remove('show', 'action');
            toastEl.onclick = null;
            toastActionHandler = null;
            if (fn) fn();
        };

        clearTimeout(toastTimer);
        toastActionTimer = setTimeout(() => {
            toastEl.classList.remove('show', 'action');
            toastEl.onclick = null;
            toastActionHandler = null;
        }, 5000);
    }

    function escapeHtml(s) {
        return String(s).replace(/[&<>"']/g, (c) => ({
            '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
        }[c]));
    }

    function isVisible(el) {
        try {
            const r = el.getBoundingClientRect();
            return r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < window.innerHeight;
        } catch (e) {
            return false;
        }
    }

    function normText(s) {
        return String(s || '').replace(/\s+/g, ' ').trim();
    }

    // 判断一个 class 是否稳定（哈希类名会随发版变化）
    function isStableClass(c) {
        if (!c || c.length < 3 || c.length > 40) return false;
        if (!/^[A-Za-z][A-Za-z0-9_-]*$/.test(c)) return false;
        if (c.includes('-') || c.includes('_')) return true;   // xgplayer-shop-anchor
        if (c === c.toLowerCase()) return true;                // account
        if (c === c.toUpperCase() && c.length <= 6) return false;
        return false;                                          // Gif5fFM4 这类视为哈希
    }

    /* ============================================================
     * 2. 当前播放的是哪一条
     * ============================================================ */
    // 元素在视口内的可见面积
    function viewportOverlap(el) {
        try {
            const r = el.getBoundingClientRect();
            const left = Math.max(0, r.left);
            const top = Math.max(0, r.top);
            const right = Math.min(window.innerWidth, r.right);
            const bottom = Math.min(window.innerHeight, r.bottom);
            if (right <= left || bottom <= top) return 0;
            return (right - left) * (bottom - top);
        } catch (e) {
            return 0;
        }
    }

    // 当前正在看的卡片：官方 active 标记可能瞬间消失，这里以"占视口面积最大"兜底
    let cachedCard = null;
    let cachedCardAt = 0;
    let liveSeq = 0;

    // 跳过动作期间作废卡片缓存，确保读到动画中的最新 DOM。
    // 不这么做的话 120ms 缓存会让 waitForChange 一直读到旧卡片，
    // 误判「未生效」并补发动作，结果一次跳两条。
    function invalidateCardCache() {
        cachedCard = null;
        cachedCardAt = 0;
    }

    // 多信号加权识别当前卡片：
    //   覆盖屏幕中心点（最强） > 内部视频正在播放 > feed-active-video 标记 > 视口重叠占比
    const CARD_SELECTOR = '[data-e2e-vid], [data-e2e="feed-live"]';

    function getCardCandidates() {
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const cx = vw / 2;
        const cy = vh / 2;

        const list = [];

        Array.from(document.querySelectorAll(CARD_SELECTOR)).forEach(el => {
            if (isSmallLiveWindow(el)) return;

            let r;
            try { r = el.getBoundingClientRect(); } catch (e) { return; }
            if (r.width < 50 || r.height < 50) return;

            let score = 0;
            const reasons = [];

            // 1) 覆盖屏幕中心点
            const coversCenter = (cx >= r.left && cx <= r.right && cy >= r.top && cy <= r.bottom);
            if (coversCenter) { score += 100; reasons.push('中心点'); }

            // 2) 内部视频正在播放
            let playing = false;
            try {
                const v = el.querySelector('video');
                if (v && !v.paused && v.currentTime > 0) { playing = true; score += 80; reasons.push('播放中'); }
            } catch (e) { /* ignore */ }

            // 3) feed-active-video 标记
            if (el.getAttribute('data-e2e') === 'feed-active-video') { score += 30; reasons.push('active标记'); }

            // 4) 视口重叠占比
            const overlap = viewportOverlap(el);
            score += Math.round(overlap / (vw * vh) * 50);
            if (overlap > 0) reasons.push('重叠' + Math.round(overlap / (vw * vh) * 100) + '%');

            list.push({
                el,
                score,
                reasons,
                vid: el.getAttribute('data-e2e-vid') || '',
                rect: { left: Math.round(r.left), top: Math.round(r.top), w: Math.round(r.width), h: Math.round(r.height) },
                coversCenter,
                playing
            });
        });

        list.sort((a, b) => b.score - a.score);
        return list;
    }

    function getCurrentCard() {
        const now = Date.now();
        if (cachedCard && now - cachedCardAt < 120 && cachedCard && cachedCard.isConnected) {
            return cachedCard;
        }

        const list = getCardCandidates();
        const best = list.length ? list[0].el : null;

        cachedCard = best;
        cachedCardAt = now;
        return best;
    }

    function getCurrentVid() {
        try {
            const params = new URL(location.href).searchParams;
            const modalId = params.get('modal_id') || params.get('vid') || params.get('aweme_id');
            if (modalId && /^\d+$/.test(modalId)) return modalId;
        } catch (e) { /* ignore */ }

        const m = location.pathname.match(/\/(?:video|note)\/(\d+)/);
        if (m) return m[1];

        const card = getCurrentCard();
        if (card) {
            const id = card.getAttribute('data-e2e-vid');
            if (id) return id;

            // 直播间没有 data-e2e-vid，用一个稳定的伪 id 参与去重。
            // 判据与 isLiveCard 保持一致：只看字样，不看 data-e2e 与尺寸。
            const isLive = detectLivePrompt(card);

            if (isLive) {
                let key = null;
                try { key = card.getAttribute('data-dyadkey'); } catch (e) { /* ignore */ }

                if (!key) {
                    liveSeq++;
                    key = 'live:' + liveSeq;
                    try { card.setAttribute('data-dyadkey', key); } catch (e) { /* ignore */ }
                }
                return key;
            }
        }

        return '';
    }

    function getActiveScope() {
        return getCurrentCard() || document.body || document.documentElement;
    }

    // 结构判定专用作用域：必须是"当前播放的卡片"，不能是整页。
    // 整页扫描时相邻预加载广告卡片的角标/商品按钮会导致误判。
    function resolveCardScope(fallbackScope) {
        const card = getCurrentCard();
        if (card) return card;

        // 兜底：视口内重叠面积最大的 video-info 容器
        try {
            const infos = document.querySelectorAll('[data-e2e="video-info"]');
            let best = null;
            let bestArea = 0;
            for (const el of infos) {
                const a = viewportOverlap(el);
                if (a > bestArea) {
                    bestArea = a;
                    best = el;
                }
            }
            if (best) return best;
        } catch (e) { /* ignore */ }

        return fallbackScope;
    }

    // 视口内重叠面积最大的视频标题（必定属于当前播放的视频）
    function getActiveDescText() {
        try {
            const descs = document.querySelectorAll('[data-e2e="video-desc"]');
            let best = null;
            let bestArea = 0;
            for (const el of descs) {
                const a = viewportOverlap(el);
                if (a > bestArea) {
                    bestArea = a;
                    best = el;
                }
            }
            return best ? (best.textContent || '') : '';
        } catch (e) {
            return '';
        }
    }

    /* ============================================================
     * 3. 判定：购物锚点 / 文本模式 / 用户关键词
     * ============================================================ */

    // 抖音播放器的购物锚点，类名稳定（xgplayer-shop-anchor）
    // 官方「广告」角标：作者信息行内那个 30×16 的 SVG（「广告」二字是 path 图形，
    // textContent 为空，只能靠结构识别）。普通视频的 .account 里没有这个 svg。
    function detectAdBadge(scope) {
        try {
            const acc = scope.querySelector('[data-e2e="video-info"] .account');
            if (!acc) return null;

            const svgs = acc.querySelectorAll('svg');
            for (const svg of svgs) {
                const w = svg.getAttribute('width');
                const h = svg.getAttribute('height');
                const vb = svg.getAttribute('viewBox');
                if ((w === '30' && h === '16') || vb === '0 0 30 16') return svg;
            }
        } catch (e) { /* ignore */ }
        return null;
    }

    function detectShopAnchor(scope) {
        const anchors = scope.querySelectorAll('.xgplayer-shop-anchor, [class*="shop-anchor"]');
        for (const el of anchors) {
            if (isVisible(el)) return el;
        }
        return null;
    }

    // 文本兜底：购物 + 分隔符，或「视频同款」等旧形态
    function detectShopText(scope) {
        const nodes = scope.querySelectorAll('div, span, p, a');
        for (const el of nodes) {
            if (el.children.length > 2) continue;
            const t = (el.textContent || '').replace(/\s+/g, '');
            if (!t || t.length > 46) continue;
            if (!isVisible(el)) continue;
            if (/^购物[|｜·]/.test(t)) return el;
            if (t.includes('视频同款')) return el;
            if (t.includes('购物') && t.includes('同款')) return el;
        }
        return null;
    }

    // 商品卡片形态：没有购物锚点，但播放器里出现「查看详情」这类按钮
    function detectProductCard(scope) {
        const btns = scope.querySelectorAll('button, [role="button"]');
        for (const el of btns) {
            const t = (el.textContent || '').replace(/\s+/g, '');
            if (!t || t.length > 12) continue;
            if (!/查看详情|查看商品|立即购买|去购买|马上抢/.test(t)) continue;
            if (isVisible(el)) return el;
        }
        return null;
    }

    // 用户关键词：在当前卡片的可见文本里找
    function detectKeyword(scope) {
        if (!state.keywords.length) return null;

        const parts = [];
        try {
            const desc = scope.querySelector('[data-e2e="video-desc"]');
            if (desc) parts.push(desc.textContent || '');
            const nick = scope.querySelector('[data-e2e="feed-video-nickname"]');
            if (nick) parts.push(nick.textContent || '');
        } catch (e) { /* ignore */ }

        parts.push(scope.textContent || '');

        const haystack = parts.join('\n').toLowerCase();
        for (const kw of state.keywords) {
            if (haystack.includes(kw.toLowerCase())) return kw;
        }
        return null;
    }

    // ---------- 元素屏蔽规则 ----------
    function makeRuleId() {
        return 'r' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
    }

    // 从被点中的元素提取尽量稳定的特征
    function buildElementRule(el) {
        if (!el || el.nodeType !== 1) return null;
        if (el === document.body || el === document.documentElement) return null;

        // 1) data-e2e 最稳，向上最多找 5 层
        let node = el;
        for (let i = 0; i < 5 && node && node !== document.body; i++) {
            const e2e = node.getAttribute && node.getAttribute('data-e2e');
            if (e2e) {
                return {
                    id: makeRuleId(),
                    selector: '[data-e2e="' + e2e + '"]',
                    text: '',
                    tag: node.tagName.toLowerCase(),
                    label: 'data-e2e: ' + e2e
                };
            }
            node = node.parentElement;
        }

        // 2) 稳定 class
        node = el;
        for (let i = 0; i < 5 && node && node !== document.body; i++) {
            const stable = Array.from(node.classList || []).filter(isStableClass);
            if (stable.length) {
                const tag = node.tagName.toLowerCase();
                const sel = tag + '.' + stable.join('.');
                return {
                    id: makeRuleId(),
                    selector: sel,
                    text: '',
                    tag: tag,
                    label: sel
                };
            }
            node = node.parentElement;
        }

        // 3) 文本兜底
        const text = normText(el.textContent);
        if (text && text.length <= 40) {
            return {
                id: makeRuleId(),
                selector: '',
                text: text,
                tag: el.tagName.toLowerCase(),
                label: '文本: ' + text
            };
        }

        return null;
    }

    // 从被右键的元素上取文字，加进屏蔽列表或豁免列表
    function addKeywordFromElement(el, mode) {
        if (!el || el.nodeType !== 1) return;

        const isExempt = mode === 'exempt';
        const isAdText = mode === 'adtext';

        const list = isExempt ? state.whitelist : (isAdText ? state.adTexts : state.keywords);
        const cap = isExempt ? state.whitelistLimit : (isAdText ? state.adTextLimit : state.keywordLimit);
        const label = isExempt ? '豁免' : (isAdText ? '广告文字' : '屏蔽');

        let text = normText(el.textContent);

        // 元素本身没文字就往上找一层
        if (!text) {
            let node = el.parentElement;
            for (let i = 0; i < 3 && node && node !== document.body; i++) {
                text = normText(node.textContent);
                if (text) break;
                node = node.parentElement;
            }
        }

        text = text.replace(/^[#＃]+/, '').trim();

        if (!text) {
            toast('这个元素没有可取的文字');
            return;
        }
        if (text.length > 30) {
            text = text.slice(0, 30);
        }

        const exists = list.some(k => k.toLowerCase() === text.toLowerCase());
        if (exists) {
            toast('这个标签已在' + label + '列表里了：' + text);
            return;
        }

        if (list.length >= cap) {
            toast(label + '标签已达上限 ' + cap + ' 个');
            return;
        }

        // 新词插到最前面，保证添加后立刻能看到
        const next = normalizeKeywords([text].concat(list), cap);

        if (isExempt) {
            state.whitelist = next;
            store.set(KEYS.whitelist, state.whitelist);
            renderWhitelist();
        } else if (isAdText) {
            state.adTexts = next;
            store.set(KEYS.adTexts, state.adTexts);
            renderAdTexts();
        } else {
            state.keywords = next;
            store.set(KEYS.keywords, state.keywords);
            renderTags();
        }

        let offHint = '';
        if (isExempt) {
            offHint = state.whitelistEnabled ? '' : '（豁免开关已关闭，暂时不生效）';
        } else if (isAdText) {
            offHint = (state.adsEnabled && state.adTextEnabled) ? '' : '（广告文字已关闭，暂时不生效）';
        } else {
            offHint = state.keywordEnabled ? '' : '（屏蔽开关已关闭，暂时不生效）';
        }

        const doneMsg = isExempt ? '已豁免标签：' : (isAdText ? '已添加广告文字：' : '已屏蔽标签：');
        toast(doneMsg + text + offHint);
        check();
    }

    function addElementRule(target) {
        const rule = buildElementRule(target);
        if (!rule) {
            toast('这个元素识别不了，换个更具体的试试');
            return;
        }

        const exists = state.elementRules.some(r =>
            (r.selector && r.selector === rule.selector) ||
            (!r.selector && r.text && r.text === rule.text));

        if (exists) {
            toast('这个元素已经在屏蔽列表里了');
            return;
        }

        state.elementRules = state.elementRules.concat([rule]).slice(-1000000);
        store.set(KEYS.elementRules, state.elementRules);
        renderElementRules();
        toast('已添加元素屏蔽：' + rule.label + (state.elementEnabled ? '' : '（元素屏蔽开关已关闭，暂时不生效）'));
        check();
    }

    // 元素规则的合并匹配器：selector 合成一条，文本走 Map
    let mergedSelector = '';
    let textRuleMap = new Map();

    function detectElementRule(scope) {
        if (!state.elementRules.length) return null;

        // 1) 合并选择器：一次 querySelectorAll 覆盖所有 selector 规则
        if (mergedSelector) {
            try {
                const els = scope.querySelectorAll(mergedSelector);
                for (const el of els) {
                    if (!isVisible(el)) continue;
                    return findRuleByElement(el) || { id: 'merged', label: mergedSelector };
                }
            } catch (e) {
                // 合并失败（某条选择器语法有误），退回逐条查询
                for (const rule of state.elementRules) {
                    if (!rule.selector) continue;
                    try {
                        const els = scope.querySelectorAll(rule.selector);
                        for (const el of els) {
                            if (isVisible(el)) return rule;
                        }
                    } catch (err) { /* 单条失效，跳过 */ }
                }
            }
        }

        // 2) 文本规则：精确匹配走 Map，O(1)
        if (textRuleMap.size) {
            const nodes = scope.querySelectorAll('div, span, p, a, button');
            for (const el of nodes) {
                if (el.children.length > 2) continue;
                const rule = textRuleMap.get(normText(el.textContent));
                if (rule && isVisible(el)) return rule;
            }
        }

        return null;
    }

    // 命中的元素反查属于哪条规则（只在首个可见命中时调用一次）
    function findRuleByElement(el) {
        for (const rule of state.elementRules) {
            if (!rule.selector) continue;
            try {
                if (el.matches(rule.selector)) return rule;
            } catch (e) { /* ignore */ }
        }
        return null;
    }

    // 扫描范围：默认只扫当前卡片的「视频信息区」；开了「扫描全页面」才扫整个 body
    function getScanScope() {
        if (state.scanFullPage) return document.body || document.documentElement;

        const card = getCurrentCard();
        if (!card) return document.body || document.documentElement;

        // 抖音把评论区嵌在卡片容器内部，直接扫整个卡片会把右侧评论文字
        // 当成视频内容（例如评论里的「男生」会命中屏蔽词）。
        // 这里只取视频信息区：标题、作者、话题都在里面，评论不在。
        try {
            const info = card.querySelector('[data-e2e="video-info"]')
                || card.querySelector('[data-e2e="video-desc"]');
            if (info) return info;
        } catch (e) { /* ignore */ }

        return card;
    }

    function safeRect(el) {
        try {
            return el.getBoundingClientRect();
        } catch (e) {
            return null;
        }
    }

    // 收集可见文字：对完全在视口外的容器整棵剪掉，不再靠文本节点数量截断
    function collectVisibleText(root) {
        try {
            const parts = [];
            const vw = window.innerWidth;
            const vh = window.innerHeight;
            const stack = [root];

            let visited = 0;
            const VISIT_LIMIT = 20000;   // 极端页面的最后防线，正常页面远用不到

            // 整页扫描时排除相邻视频卡片：抖音会预加载左右几条，
            // 它们的标题/昵称混进来会导致当前视频误判。
            // 只跳过「不含当前卡片的 feed-item」子树，评论区、侧栏照常扫描。
            let curCard = null;
            try {
                curCard = getCurrentCard();
            } catch (e) { /* ignore */ }

            while (stack.length && visited < VISIT_LIMIT) {
                const el = stack.pop();
                visited++;

                if (el.nodeType === 1) {
                    // 排除工具箱自身
                    if (el.closest && el.closest('#adskip-panel-wrap, #adskip-fab, #adskip-toast, #adskip-toasts, .ad-pick-menu')) continue;

                    // 相邻视频卡片：整棵子树跳过
                    if (curCard && el.getAttribute) {
                        const e2e = el.getAttribute('data-e2e');
                        if ((e2e === 'feed-item' || e2e === 'feed-live') && !el.contains(curCard)) continue;
                    }

                    // 评论区：整棵子树跳过（抖音把评论嵌在卡片容器内）
                    if (el.closest && el.closest('[data-e2e="comment-list"], [data-e2e="video-comment-more"], [class*="comment-item-"], [class*="comment-header"]')) continue;

                    // 用户手动豁免的元素：整棵子树不参与检测
                    if (el.closest && state.exemptSelectors && state.exemptSelectors.length) {
                        let hitExempt = false;
                        for (const sel of state.exemptSelectors) {
                            try {
                                if (el.closest(sel)) { hitExempt = true; break; }
                            } catch (e) { /* 无效选择器忽略 */ }
                        }
                        if (hitExempt) continue;
                    }

                    const r = safeRect(el);
                    if (!r) continue;

                    const zeroSize = (r.width === 0 && r.height === 0);

                    if (zeroSize) {
                        // 0×0 可能是 display:contents 包装层，不能整棵剪掉；
                        // 但如果连子节点都没有，就没必要继续
                        if (!el.firstElementChild) continue;
                    } else {
                        // 整体在视口之外：整棵子树跳过
                        if (r.bottom <= 0 || r.top >= vh || r.right <= 0 || r.left >= vw) continue;

                        // 右侧互动栏豁免
                        if (state.ignoreRightBar && r.left >= vw - 130) continue;
                    }
                }

                const children = el.childNodes;
                for (let i = 0; i < children.length; i++) {
                    const child = children[i];
                    if (child.nodeType === 3) {
                        const t = child.textContent;
                        if (t && t.trim()) parts.push(t);
                    } else if (child.nodeType === 1) {
                        stack.push(child);
                    }
                }
            }

            return parts.join(' ');
        } catch (e) {
            return '';
        }
    }

    // 抖音预加载的直播小窗：只按 isSmallWindow 类识别，不用尺寸判断。
    // 注意不能按 id="slider-card" 判断——真正的直播整屏卡片也用这个 id。
    function isSmallLiveWindow(el) {
        if (!el) return false;
        return !!(el.classList && el.classList.contains('isSmallWindow'));
    }

    // 直播间预览浮层：卡片内出现「点击或按 F 进入直播间」提示条，
    // 或「直播中」标签，即判定为直播间。
    // 这两个是 UI 文字特征，比 data-e2e 属性稳定，也不受小窗干扰。
    function detectLivePrompt(scope) {
        if (!scope) return false;

        try {
            // 1) 「点击或按 F 进入直播间」
            const hints = scope.querySelectorAll('.rP4zUKDk');
            for (const el of hints) {
                if (!(el.textContent || '').includes('进入直播间')) continue;
                const r = el.getBoundingClientRect();
                if (r.width < 80 || r.height < 8) continue;   // 排除隐藏/极小元素
                return true;
            }

            // 2) 「直播中」标签
            const tags = scope.querySelectorAll('.semi-tag-content');
            for (const el of tags) {
                if ((el.textContent || '').trim() !== '直播中') continue;
                const r = el.getBoundingClientRect();
                if (r.width < 10 || r.height < 8) continue;
                return true;
            }
        } catch (e) { /* ignore */ }

        return false;
    }

    // 当前卡片是不是直播间：只认字样，不看标签属性与尺寸。
    // 判据来自页面实际 UI：
    //   1) 「点击或按 F 进入直播间」提示条（.rP4zUKDk）
    //   2) 「直播中」标签（.semi-tag-content）
    function isLiveCard() {
        try {
            const card = getCurrentCard();
            if (card) return detectLivePrompt(card);
            return detectLivePrompt(document.body);
        } catch (e) {
            return false;
        }
    }

    // 诊断用：把直播判定的依据摊开
    function liveDebugInfo() {
        try {
            const card = getCurrentCard();

            let prompt = false;
            let promptText = '';
            let tag = false;
            try {
                const hintEl = card ? card.querySelector('.rP4zUKDk') : null;
                if (hintEl) {
                    promptText = (hintEl.textContent || '').replace(/\s+/g, ' ').trim();
                    prompt = promptText.includes('进入直播间');
                }
                if (card) {
                    const tags = card.querySelectorAll('.semi-tag-content');
                    for (const t of tags) {
                        if ((t.textContent || '').trim() === '直播中') { tag = true; break; }
                    }
                }
            } catch (e) { /* ignore */ }

            return {
                cardE2e: card ? card.getAttribute('data-e2e') : null,
                cardVid: card ? card.getAttribute('data-e2e-vid') : null,
                cardRect: card ? (function () {
                    const c = card.getBoundingClientRect();
                    return { w: Math.round(c.width), h: Math.round(c.height) };
                })() : null,
                hintVisible: prompt,
                hintText: promptText.slice(0, 60),
                liveTagVisible: tag,
                liveCount: document.querySelectorAll('[data-e2e="feed-live"]').length,
                blockLive: !!state.blockLive,
                isLive: isLiveCard()
            };
        } catch (e) {
            return null;
        }
    }

    // 代码内置的广告判定，每一项受独立开关控制
    // 注意：结构判定必须限定在当前卡片内。整页扫描时若用 document.body，
    // querySelector 会命中相邻预加载广告卡片的角标/商品按钮，造成误判。
    function detectBuiltinAd(scope, text) {
        const compact = String(text || '').replace(/\s+/g, '');

        const elScope = resolveCardScope(scope);

        if (state.adBadgeEnabled && detectAdBadge(elScope)) {
            return { type: 'shop', detail: '广告：官方广告角标' };
        }
        if (state.shopAnchorEnabled && detectShopAnchor(elScope)) {
            return { type: 'shop', detail: '广告：购物锚点' };
        }
        if (state.shopTextEnabled && (detectShopText(elScope) || /购物[|｜·]/.test(compact))) {
            return { type: 'shop', detail: '广告：购物文本' };
        }
        if (state.sameStyleEnabled && compact.includes('视频同款')) {
            return { type: 'shop', detail: '广告：视频同款' };
        }
        if (state.productCardEnabled && (detectProductCard(elScope) || /查看详情|查看商品|立即购买|去购买|马上抢/.test(compact))) {
            return { type: 'shop', detail: '广告：商品卡片' };
        }
        return null;
    }

    // 关键词判定（广告判定已抽到 detectBuiltinAd）
    function detectTextRules(text) {
        if (!text) return null;

        if (state.keywordEnabled) {
            const hits = collectHits(keywordRegex, text);
            if (hits.length) {
                hits.forEach(k => noteTagHit(k));
                return { type: 'keyword', detail: '标签：' + hits[0], blocks: hits };
            }
        }

        return null;
    }

    // 可见文本短时缓存：check 里立即检测 + 延迟复核会连续调用两次，80ms 内复用
    let textCacheRoot = null;
    let textCacheAt = 0;
    let textCacheValue = '';

    function getVisibleText(scope) {
        const now = Date.now();
        if (textCacheRoot === scope && now - textCacheAt < 80) {
            return textCacheValue;
        }
        const text = collectVisibleText(scope);
        textCacheRoot = scope;
        textCacheAt = now;
        textCacheValue = text;
        return text;
    }

    // 综合判定，返回 { type, detail } 或 null
    /* ---------- 评分制判定 ---------- */
    // 收集参与评分的文本
    function collectScanText() {
        const parts = [];

        // 1) 当前卡片的视频信息区（scanMode 不是 whitelist 时）
        if (state.scanMode !== "whitelist") {
            try {
                const card = getCurrentCard();
                if (card) {
                    const info = card.querySelector('[data-e2e="video-info"]')
                        || card.querySelector('[data-e2e="video-desc"]')
                        || card;
                    parts.push(getVisibleText(info));

                    const desc = card.querySelector('[data-e2e="video-desc"]');
                    if (desc) parts.push(desc.textContent || "");
                    const nick = card.querySelector('[data-e2e="feed-video-nickname"]');
                    if (nick) parts.push(nick.textContent || "");
                }
            } catch (e) { /* ignore */ }

            // 兜底：视口内重叠最大的标题
            try {
                const t = getActiveDescText();
                if (t) parts.push(t);
            } catch (e) { /* ignore */ }
        }

        // 2) 扫描元素（whitelist / append 模式）
        if (state.scanMode === "whitelist" || state.scanMode === "append") {
            for (const sel of (state.scanElements || [])) {
                try {
                    document.querySelectorAll(sel).forEach(el => {
                        parts.push(getVisibleText(el));
                    });
                } catch (e) { /* 无效选择器忽略 */ }
            }
        }

        // 3) 整页扫描（兼容旧开关）
        if (state.scanFullPage) {
            try { parts.push(getVisibleText(document.body)); } catch (e) { /* ignore */ }
        }

        return parts.join(" ");
    }

    function elIsVisible(el) {
        try {
            if (!el || !el.getBoundingClientRect) return false;
            const r = el.getBoundingClientRect();
            return r.width > 0 && r.height > 0;
        } catch (e) {
            return false;
        }
    }

    // 综合评分：返回 { score, hits }
    function evaluatePage() {
        const hits = [];
        let score = 0;

        const add = (kind, text, delta) => {
            score += delta;
            hits.push({ kind, text, delta });
        };

        const text = collectScanText();
        const scope = getScanScope() || document.body;
        const elScope = resolveCardScope(scope);

        // 1) 关键词：统一词库，每个词带自己的评分（正=放行倾向，负=跳过倾向）
        const allWords = (state.keywords || []).concat(state.whitelist || []);
        const seenWords = new Set();

        for (const w of allWords) {
            if (!w) continue;
            const low = w.toLowerCase();
            if (seenWords.has(low)) continue;
            seenWords.add(low);

            if (!text.includes(w)) continue;

            let sc;
            if (state.keywordScores && typeof state.keywordScores[w] === 'number') {
                sc = state.keywordScores[w];
            } else if (state.exemptWordWeights && typeof state.exemptWordWeights[w] === 'number') {
                sc = state.exemptWordWeights[w];
            } else if (state.blockWordWeights && typeof state.blockWordWeights[w] === 'number') {
                sc = state.blockWordWeights[w];
            } else {
                sc = (state.whitelist || []).includes(w) ? state.exemptWordWeight : state.blockWordWeight;
            }

            add(sc > 0 ? "exempt" : "block", w, sc);
        }

        // 3) 屏蔽元素
        for (const rule of state.elementRules) {
            try {
                let el = null;
                if (rule.selector) {
                    el = elScope.querySelector(rule.selector) || document.querySelector(rule.selector);
                }
                if (el && elIsVisible(el)) {
                    add("element", rule.label || rule.selector, state.blockElementWeight);
                }
            } catch (e) { /* ignore */ }
        }

        // 4) 预制广告检测
        if (state.adsEnabled) {
            if (state.adBadgeEnabled && detectAdBadge(elScope)) add("ad", "官方广告角标", state.presetAdWeight);
            if (state.shopAnchorEnabled && detectShopAnchor(elScope)) add("ad", "购物锚点", state.presetAdWeight);
            if (state.shopTextEnabled && detectShopText(elScope)) add("ad", "购物文本", state.presetAdWeight);
            if (state.productCardEnabled && detectProductCard(elScope)) add("ad", "商品卡片", state.presetAdWeight);

            if (state.adTextEnabled) {
                for (const w of state.adTexts) {
                    if (!w) continue;
                    if (text.includes(w)) add("adtext", w, state.presetAdWeight);
                }
            }
        }

        // 5) 预制直播检测
        if (state.blockLive && isLiveCard()) add("live", "直播", state.presetLiveWeight);

        return { score: Math.round(score), hits };
    }

    function detectAd() {
        const r = evaluatePage();
        if (r.score >= state.passThreshold) return null;

        const exempts = r.hits.filter(h => h.delta > 0).map(h => h.text);
        const blocks = r.hits.filter(h => h.delta < 0).map(h => h.text);

        return {
            type: "score",
            detail: "评分 " + r.score,
            exempts,
            blocks,
            score: r.score
        };
    }

    // 完整扫描当前卡片命中的所有规则（不短路），供「检测」按钮使用
    function inspectRules() {
        // 检测必须基于最新卡片：清掉 120ms 缓存，
        // 否则刚滑过直播间立刻点检测可能拿到上一张卡片
        invalidateCardCache();

        const scope = getScanScope();
        const items = [];
        const vid = getCurrentVid();

        if (!scope) return { items, vid };

        // 结构判定限定当前卡片；文本仍用整页可见文本 + 当前卡片标题
        const elScope = resolveCardScope(scope);

        let text = getVisibleText(scope);

        // 文本来源分开记录：检测结果能说明命中位置是标题还是作者名
        let descText = '';
        let nickText = '';

        try {
            const desc = elScope.querySelector('[data-e2e="video-desc"]');
            if (desc) descText = (desc.textContent || '').trim();

            const nick = elScope.querySelector('[data-e2e="feed-video-nickname"]');
            if (nick) nickText = (nick.textContent || '').trim();
        } catch (e) { /* ignore */ }

        // 兜底：视口内重叠最大的标题必定属于当前播放的视频
        try {
            const t = getActiveDescText();
            if (t) descText = (descText ? descText + ' ' + t : t).trim();
        } catch (e) { /* ignore */ }

        if (descText) text += ' ' + descText;
        if (nickText) text += ' ' + nickText;

        // 当前卡片专属文本：用来标注命中是不是来自相邻预加载卡片。
        // 整页扫描会把左右相邻卡片的文字一起算进来，导致同一条视频
        // 在切换前后检测结果不一致。
        let cardText = '';
        try {
            const cardEl = getCurrentCard();
            if (cardEl) {
                cardText = getVisibleText(cardEl);
                if (descText) cardText += ' ' + descText;
                if (nickText) cardText += ' ' + nickText;
            }
        } catch (e) { /* ignore */ }

        const fromCard = (word) => !cardText || cardText.includes(word);

        const compact = text.replace(/\s+/g, '');

        // 豁免
        if (state.whitelistEnabled) {
            const wl = matchWhitelist(text);
            if (wl) {
                let where = '';
                if (descText && descText.includes(wl)) where = '（标题）';
                else if (nickText && nickText.includes(wl)) where = '（作者名）';
                if (!fromCard(wl)) where += '（相邻卡片）';

                items.push('豁免标签：' + wl + where);
            }
        }

        // 元素规则
        if (state.elementEnabled) {
            const r = detectElementRule(elScope);
            if (r) items.push('元素规则：' + r.label);
        }

        // 屏蔽直播（广告级优先级）
        if (state.blockLive && isLiveCard()) {
            const d = liveDebugInfo();
            let note = '';
            if (d && d.hintVisible) note = '（进入直播间提示）';
            else if (d && d.liveTagVisible) note = '（直播中标签）';
            else if (d && d.cardE2e === 'feed-live') note = '（卡片本身）';
            items.push('直播' + note);
        }

        // 广告（结构判定限定当前卡片）
        if (state.adsEnabled) {
            if (state.adBadgeEnabled && detectAdBadge(elScope)) items.push('官方广告角标');
            if (state.shopAnchorEnabled && detectShopAnchor(elScope)) items.push('购物锚点');
            if (state.shopTextEnabled && (detectShopText(elScope) || /购物[|｜·]/.test(compact))) items.push('购物文本');
            if (state.sameStyleEnabled && compact.includes('视频同款')) items.push('视频同款');
            if (state.productCardEnabled && (detectProductCard(elScope) || /查看详情|查看商品|立即购买|去购买|马上抢/.test(compact))) items.push('商品卡片');
            if (state.adTextEnabled) {
                const at = matchAdText(text);
                if (at) items.push('广告文字：' + at);
            }
        }

        // 关键词
        if (state.keywordEnabled) {
            const kw = matchKeyword(text);
            if (kw) {
                let where = '';
                if (descText && descText.includes(kw)) where = '（标题）';
                else if (nickText && nickText.includes(kw)) where = '（作者名）';
                if (!fromCard(kw)) where += '（相邻卡片）';
                items.push('屏蔽标签：' + kw + where);
            }
        }

        return { items, vid };
    }

    /* ============================================================
     * 4. 跳过动作
     * ============================================================ */    let lastSkippedVid = '';
    let lastExemptVid = '';
    let lastSkippedAt = 0;
    let lastSkipAt = 0;
    let pendingTimer = null;
    let skipHistory = [];
    let totalSkipped = 0;

    // 运行状态，供面板实时展示
    const runtime = {
        checks: 0,
        lastCheckAt: 0,
        lastVid: '',
        lastResult: '等待检测',
        lastSkipResult: ''
    };

    /* ---------- 行为日志 ---------- */
    const logBuffer = [];
    const MAX_LOGS = 300;
    let currentTab = 'home';
    let logView = 'diag';
    let keywordFilter = '';
    let whitelistFilter = '';
    let adTextFilter = '';

    /* ---------- 可读日志：只记录跳过事件 ---------- */
    const readableLogs = [];

    function nowHM() {
        const d = new Date();
        return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
    }

    function addReadable(action, reason, vid, kind) {
        readableLogs.push({
            time: nowHM(),
            action: action,
            reason: reason || '',
            vid: vid || '',
            kind: kind || ''
        });
        while (readableLogs.length > 300) readableLogs.shift();

        if (panelOpen && currentTab === 'logs' && logView === 'readable') renderLogs();
    }

    function readableTabFor(kind) {
        if (kind === 'keyword') return 'tags';
        if (kind === 'exempt') return 'whitelist';
        if (kind === 'adtext') return 'ads';
        if (kind === 'element') return 'elements';
        return '';
    }

    // 超级豁免：这些词命中时连广告也放行
    function isSuperWhitelist(kw) {
        if (!kw) return false;
        const k = String(kw).trim().toLowerCase();
        if (!k) return false;
        return (state.superWhitelist || []).some(w => String(w).toLowerCase() === k);
    }

    function setSuperWhitelist(kw, on) {
        const key = String(kw || '').trim();
        if (!key) return;

        const k = key.toLowerCase();
        const list = (state.superWhitelist || []).filter(w => String(w).toLowerCase() !== k);
        if (on) list.push(key);

        state.superWhitelist = list;
        store.set(KEYS.superWhitelist, list);
    }

    function toggleSuperTag(kw) {
        if (!state.superExemptEnabled) {
            toast('超级豁免功能已关闭（设置页可开启）');
            return;
        }

        const on = !isSuperWhitelist(kw);
        setSuperWhitelist(kw, on);
        renderWhitelist();
        toast((on ? '升级为超级豁免 ★：' : '降级为普通豁免：') + kw);
    }

    // 启动时清掉已不存在的超级豁免词
    function pruneSuperWhitelist() {
        const alive = new Set(state.whitelist.map(k => String(k).toLowerCase()));
        const next = (state.superWhitelist || []).filter(w => alive.has(String(w).toLowerCase()));
        if (next.length !== (state.superWhitelist || []).length) {
            state.superWhitelist = next;
            store.set(KEYS.superWhitelist, next);
        }
    }

    // 从日志的 reason 里取出具体标签名，如「标签：原神」→「原神」
    function extractTagFromReason(reason) {
        if (!reason) return '';
        const idx = reason.indexOf('：');
        if (idx < 0) return '';
        return reason.slice(idx + 1).replace(/（[^）]*）\s*$/, '').trim();
    }

    function log(msg, level) {
        const entry = {
            t: new Date().toLocaleTimeString('zh-CN', { hour12: false }),
            level: level || 'info',
            msg: String(msg)
        };
        logBuffer.push(entry);
        while (logBuffer.length > MAX_LOGS) logBuffer.shift();

        try {
            if (level === 'warn') console.warn('[广告过滤]', msg);
            else if (level === 'error') console.error('[广告过滤]', msg);
            else console.log('[广告过滤]', msg);
        } catch (e) { /* ignore */ }

        if (panelOpen && currentTab === 'logs') renderLogs();
    }

    function rateLimitOk() {
        const now = Date.now();
        skipHistory = skipHistory.filter(t => now - t < 60000);
        return skipHistory.length < state.maxPerMinute;
    }

    // ===== 用户方向：1 = 向下（下一条），-1 = 向上（上一条） =====
    let userDir = 0;
    let userDirAt = 0;

    function noteUserDirection(dir) {
        if (dir !== 1 && dir !== -1) return;
        userDir = dir;
        userDirAt = Date.now();
    }

    function currentDirection() {
        if (userDir && Date.now() - userDirAt < CFG.directionTtl) return userDir;
        return 1;   // 没记录就默认向下
    }

    // 只记录用户真实输入，脚本自己派发的事件 isTrusted 为 false，会被排除
    function bindDirectionWatch() {
        try {
            window.addEventListener('wheel', (e) => {
                if (!e.isTrusted) return;
                if (Math.abs(e.deltaY) < 2) return;
                noteUserDirection(e.deltaY > 0 ? 1 : -1);
            }, { passive: true, capture: true });
        } catch (e) { /* ignore */ }

        try {
            window.addEventListener('keydown', (e) => {
                if (!e.isTrusted) return;
                if (e.key === 'ArrowDown' || e.key === 'PageDown') noteUserDirection(1);
                else if (e.key === 'ArrowUp' || e.key === 'PageUp') noteUserDirection(-1);
            }, true);
        } catch (e) { /* ignore */ }

        // 触摸：手指上滑 = 下一条
        let touchY = null;
        window.addEventListener('touchstart', (e) => {
            if (!e.isTrusted || !e.touches || e.touches.length !== 1) return;
            touchY = e.touches[0].clientY;
        }, { passive: true, capture: true });

        window.addEventListener('touchmove', (e) => {
            if (!e.isTrusted || touchY == null || !e.touches || e.touches.length !== 1) return;
            const dy = e.touches[0].clientY - touchY;
            if (Math.abs(dy) > 12) noteUserDirection(dy < 0 ? 1 : -1);
        }, { passive: true, capture: true });

        window.addEventListener('touchend', () => { touchY = null; }, { passive: true });
    }

    // 完整鼠标事件序列，比 el.click() 更容易被播放器组件接受
    function realClick(el) {
        try {
            const r = el.getBoundingClientRect();
            const x = r.left + r.width / 2;
            const y = r.top + r.height / 2;
            const base = {
                bubbles: true,
                cancelable: true,
                composed: true,
                clientX: x,
                clientY: y,
                view: window,
                button: 0
            };
            el.dispatchEvent(new PointerEvent('pointerdown', Object.assign({}, base, { buttons: 1 })));
            el.dispatchEvent(new MouseEvent('mousedown', Object.assign({}, base, { buttons: 1 })));
            el.dispatchEvent(new PointerEvent('pointerup', base));
            el.dispatchEvent(new MouseEvent('mouseup', base));
            el.dispatchEvent(new MouseEvent('click', base));
            return true;
        } catch (e) {
            return false;
        }
    }

    // 滚轮一步，方向跟随用户
    function wheelStep(dir) {
        const scope = getActiveScope();
        const target = (scope && scope.nodeType === 1) ? scope : document.body;
        if (!target) return false;
        try {
            target.dispatchEvent(new WheelEvent('wheel', {
                deltaY: dir * 120,
                deltaMode: 0,
                bubbles: true,
                cancelable: true,
                composed: true
            }));
            return true;
        } catch (e) {
            return false;
        }
    }

    // 键盘一步，方向跟随用户
    function keyStep(dir) {
        const key = dir > 0 ? 'ArrowDown' : 'ArrowUp';
        const code = dir > 0 ? 40 : 38;
        const opts = {
            key: key,
            code: key,
            keyCode: code,
            which: code,
            bubbles: true,
            cancelable: true,
            composed: true
        };
        try { document.body.dispatchEvent(new KeyboardEvent('keydown', opts)); } catch (e) { /* ignore */ }
        try { document.dispatchEvent(new KeyboardEvent('keydown', opts)); } catch (e) { /* ignore */ }
        try { window.dispatchEvent(new KeyboardEvent('keydown', opts)); } catch (e) { /* ignore */ }
        return true;
    }

    // 官方翻页按钮：用原生 click（实测有效），并按校准结果挑方向
    let lastButtonUsed = '';

    function clickSwitchButton(dir) {
        let wantNext;

        if (state.nextArrowDir === 0) {
            wantNext = true;                                   // 未校准时先试 next
        } else {
            wantNext = (dir === state.nextArrowDir);           // next 对应的方向与目标一致才用 next
        }

        const sel = wantNext
            ? '[data-e2e="video-switch-next-arrow"]'
            : '[data-e2e="video-switch-prev-arrow"]';

        const btn = document.querySelector(sel);
        if (!btn) return false;

        lastButtonUsed = wantNext ? 'next' : 'prev';

        try {
            btn.click();
            return true;
        } catch (e) {
            return false;
        }
    }

    // 当前卡片在 feed 列表里的序号，用来判断是往上还是往下跳了
    function getActiveIndex() {
        const card = getCurrentCard();
        if (!card) return -1;
        try {
            const items = document.querySelectorAll('[data-e2e="feed-item"]');
            for (let i = 0; i < items.length; i++) {
                if (items[i].contains(card)) return i;
            }
        } catch (e) { /* ignore */ }
        return -1;
    }

    // ---------- 尝试跳过：一次只发一个动作，切走立刻停 ----------
    const skipAttempts = new Map();   // vid -> 已尝试轮数
    let skipping = false;

    /* ---------- 跳过时临时静音 ---------- */
    let muteBackup = null;        // { wasMuted: bool }
    let muteRestoreTimer = null;

    function muteForSkip() {
        if (muteRestoreTimer) {
            clearTimeout(muteRestoreTimer);
            muteRestoreTimer = null;
        }

        if (!muteBackup) {
            // 记录静音前是否有声，跳转完成后据此恢复
            const vids = document.querySelectorAll('video');
            const anyPlaying = Array.from(vids).some(v => !v.muted);
            muteBackup = { wasMuted: !anyPlaying };
        }

        document.querySelectorAll('video').forEach(v => {
            try { v.muted = true; } catch (e) { /* ignore */ }
        });
    }

    function restoreVideoSound(delay) {
        if (!muteBackup) return;
        if (muteRestoreTimer) clearTimeout(muteRestoreTimer);

        muteRestoreTimer = setTimeout(() => {
            muteRestoreTimer = null;
            const wasMuted = muteBackup ? muteBackup.wasMuted : false;
            muteBackup = null;

            document.querySelectorAll('video').forEach(v => {
                try { v.muted = wasMuted; } catch (e) { /* ignore */ }
            });
        }, delay || 650);
    }

    // 等待切换完成：同时盯作品号和卡片序号，且每次采样前作废卡片缓存。
    // 缓存 (120ms) 会在滑动画期间一直返回旧卡片，导致误判未生效并补发动作。
    function waitForChange(vid, indexBefore, timeout) {
        return new Promise((resolve) => {
            const start = Date.now();

            const tick = () => {
                invalidateCardCache();

                if (getCurrentVid() !== vid) return resolve(true);

                const idx = getActiveIndex();
                if (indexBefore >= 0 && idx >= 0 && idx !== indexBefore) return resolve(true);

                if (Date.now() - start >= timeout) return resolve(false);
                setTimeout(tick, 80);
            };

            tick();
        });
    }

    async function trySkip(info, vid) {
        if (skipping) return;
        if (!info || info.type === 'exempt') return;   // 豁免永不跳过（双保险）

        const tried = skipAttempts.get(vid) || 0;
        if (state.giveUpOnFail && tried >= CFG.maxAttempts) return;

        skipping = true;
        skipAttempts.set(vid, tried + 1);
        lastSkipAt = Date.now();
        skipHistory.push(lastSkipAt);

        if (state.muteOnSkip) muteForSkip();

        let dir = currentDirection();
        if (state.flipDirection) dir = -dir;   // 手动或自动纠偏后的方向
        const dirText = dir > 0 ? '向下' : '向上';

        log('尝试跳过 ' + vid + ' | ' + info.detail + ' | 方向: ' + dirText + ' | 第 ' + (tried + 1) + ' 轮');
        runtime.lastSkipResult = '尝试中';

        // 按钮方向是确定的，优先用它；滚轮/键盘作为兜底
        const steps = [
            { name: '翻页按钮 ' + dirText, run: () => clickSwitchButton(dir), isButton: true },
            { name: '翻页按钮重试', run: () => clickSwitchButton(dir), isButton: true },
            { name: '滚轮 ' + dirText, run: () => wheelStep(dir) },
            { name: '键盘 ' + (dir > 0 ? '↓' : '↑'), run: () => keyStep(dir) }
        ];

        invalidateCardCache();
        const beforeIndex = getActiveIndex();

        try {
            for (const step of steps) {
                invalidateCardCache();

                if (getCurrentVid() !== vid) break;

                // 上一次动作其实已经生效（序号已变），只是判定滞后：不要再补发
                const idxCheck = getActiveIndex();
                if (beforeIndex >= 0 && idxCheck >= 0 && idxCheck !== beforeIndex) {
                    log('检测到已切换，停止补发');
                    break;
                }

                const indexBeforeClick = idxCheck;

                let ok = false;
                try { ok = step.run() !== false; } catch (e) { ok = false; }
                if (!ok) {
                    log('方式不可用: ' + step.name);
                    continue;
                }

                const moved = await waitForChange(vid, indexBeforeClick, state.stepWait);

                // 首次用 next 按钮成功后，顺手校准它对应的真实方向
                if (moved && step.isButton && state.nextArrowDir === 0 && lastButtonUsed === 'next') {
                    invalidateCardCache();
                    const idxAfter = getActiveIndex();
                    if (idxAfter >= 0 && indexBeforeClick >= 0 && idxAfter !== indexBeforeClick) {
                        state.nextArrowDir = idxAfter > indexBeforeClick ? 1 : -1;
                        store.set(KEYS.nextArrowDir, state.nextArrowDir);
                        log('校准 next-arrow 方向: ' + (state.nextArrowDir > 0 ? '向下' : '向上'));
                        toast('已校准翻页方向');
                    }
                }

                if (moved) break;

                // 超时但序号已经变了：说明动画正在进行，不要再补发下一个动作
                // （采样前作废缓存，否则读到的还是旧卡片，会误判没动）
                invalidateCardCache();
                const idxNow = getActiveIndex();
                if (indexBeforeClick >= 0 && idxNow >= 0 && idxNow !== indexBeforeClick) {
                    log('检测到正在切换，停止补发');
                    break;
                }

                log('方式未生效: ' + step.name);
            }
        } finally {
            skipping = false;
            if (state.muteOnSkip) restoreVideoSound(state.muteDuration);
        }

        invalidateCardCache();
        const afterIndex = getActiveIndex();
        const vidChanged = getCurrentVid() !== vid;
        const indexMoved = beforeIndex >= 0 && afterIndex >= 0 && afterIndex !== beforeIndex;
        const directionOk = indexMoved
            ? ((dir > 0 && afterIndex > beforeIndex) || (dir < 0 && afterIndex < beforeIndex))
            : true;
        // 作品号更新可能滞后，卡片序号变化同样说明已经跳走
        const movedAway = vidChanged || indexMoved;

        if (movedAway && directionOk) {
            lastSkippedVid = vid;
            lastSkippedAt = Date.now();
            totalSkipped++;
            runtime.lastSkipResult = '成功';
            updateStat();
            log('跳过成功 | 累计: ' + totalSkipped + ' | index: ' + beforeIndex + '→' + afterIndex + ' | 方向: ' + dirText);
            addReadable('跳过', info.detail, vid, info.type);
            if (state.showSkipToast) showSkipToastCard(info);
        } else if (movedAway && !directionOk) {
            // 跳过去了但方向反了：只记录，不锁死
            runtime.lastSkipResult = '方向跳反（' + beforeIndex + '→' + afterIndex + '）';
            log('方向跳反: ' + beforeIndex + ' -> ' + afterIndex + ' 期望: ' + dirText, 'warn');
            addReadable('跳反', info.detail, vid, info.type);
        } else {
            runtime.lastSkipResult = '全部方式未生效';
            log('本轮未跳过: ' + vid, 'warn');
            addReadable('未跳过', info.detail, vid, info.type);
        }
    }

    function pruneAttempts() {
        if (skipAttempts.size > 200) skipAttempts.clear();
    }

    /* ============================================================
     * 5. 检测循环
     * ============================================================ */
    function check() {
        if (!state.enabled) {
            runtime.lastResult = '已暂停，未扫描';
            return;
        }

        // 空格暂停：仍扫描但不跳过
        if (skipPaused) {
            runtime.lastResult = '已暂停跳过（空格恢复）';
            return;
        }

        runtime.checks++;
        runtime.lastCheckAt = Date.now();

        const vid = getCurrentVid();
        runtime.lastVid = vid;

        if (!vid) {
            runtime.lastResult = '等待视频加载';
            return;
        }

        const info = detectAd();

        if (!info) {
            runtime.lastResult = '未检测到广告';
            // 已经离开上次跳过的那条，解除锁定
            if (vid === lastSkippedVid) lastSkippedVid = '';
            return;
        }

        // 评分制下 detectAd 返回 null 表示「不跳过」，返回对象表示「要跳过」，
        // 不再有 exempt 类型；豁免词只是加分项。
        runtime.lastResult = info.detail;

        // 仍停在这条广告上，说明上次并没有真正跳走（跳反、被回退等），解除锁定重试
        if (vid === lastSkippedVid) {
            lastSkippedVid = '';
            skipAttempts.delete(vid);
            log('仍停留在上次跳过的视频，重新尝试: ' + vid);
        }

        if (state.giveUpOnFail && (skipAttempts.get(vid) || 0) >= CFG.maxAttempts) {
            runtime.lastResult = '这条已放弃（尝试 ' + CFG.maxAttempts + ' 轮）';
            return;
        }

        const cool = state.cooldown;
        if (Date.now() - lastSkipAt < cool) {
            runtime.lastResult = cool > 0 ? '冷却中（' + cool + 'ms）' : '冷却中';
            return;
        }

        if (!rateLimitOk()) {
            runtime.lastResult = '触发限流，暂停中';
            return;
        }

        // 确定要跳到这一步了：提前静音，缩短广告声音漏出的窗口
        if (state.muteOnSkip) muteForSkip();

        clearTimeout(pendingTimer);
        pendingTimer = setTimeout(() => {
            if (!state.enabled) return;
            if (getCurrentVid() !== vid) return;
            if (vid === lastSkippedVid) return;
            const info2 = detectAd();
            if (!info2) return;
            if (info2.type === 'exempt') {          // 延迟期间命中豁免：放弃这次跳过
                runtime.lastResult = info2.detail;
                lastExemptVid = vid;
                return;
            }
            trySkip(info2, vid);
        }, state.detectDelay);
    }

    function loop() {
        check();
        pruneAttempts();
        setTimeout(loop, state.pollMs);
    }

    /* ============================================================
     * 6. 样式
     * ============================================================ */
    const CSS = `
        #adskip-fab {
            position: fixed;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 12px;
            border: 1px solid rgba(255,255,255,.1);
            background: linear-gradient(150deg, #2c2c33 0%, #1a1a1f 100%);
            color: #fff;
            cursor: pointer;
            user-select: none;
            -webkit-user-select: none;
            touch-action: none;
            z-index: 2147483647;
            box-shadow: 0 6px 22px rgba(0,0,0,.45), inset 0 1px 0 rgba(255,255,255,.06);
            transition: transform .16s ease, box-shadow .16s ease, border-color .16s ease;
            padding: 0;
        }
        #adskip-fab:hover {
            transform: scale(1.06);
            border-color: rgba(255,255,255,.22);
        }
        #adskip-fab.dragging { cursor: grabbing; transform: scale(1.03); }
        #adskip-fab.open {
            border-color: rgba(96,165,250,.6);
            box-shadow: 0 0 0 2px rgba(96,165,250,.25), 0 8px 26px rgba(0,0,0,.5);
        }
        #adskip-fab.paused { filter: grayscale(1); opacity: .55; }

        /* 过滤开启时：绿色内发光 */
        #adskip-fab::after {
            content: '';
            position: absolute;
            inset: 0;
            border-radius: inherit;
            box-shadow: inset 0 0 0 1.5px rgba(74,222,128,.65),
                        inset 0 0 14px rgba(74,222,128,.28);
            opacity: 0;
            transition: opacity .25s ease;
            pointer-events: none;
        }
        #adskip-fab.on::after { opacity: 1; }

        #adskip-panel-wrap {
            position: fixed;
            z-index: 2147483646;
            visibility: hidden;
            pointer-events: none;
            width: 288px;
        }
        #adskip-panel-wrap.open { visibility: visible; pointer-events: auto; }

        #adskip-panel {
            width: 288px;
            box-sizing: border-box;
            position: relative;
            display: flex;
            flex-direction: column;
            background: rgba(22,22,26,.97);
            -webkit-backdrop-filter: blur(16px);
            backdrop-filter: blur(16px);
            border: 1px solid rgba(255,255,255,.09);
            border-radius: 15px;
            box-shadow: 0 18px 50px rgba(0,0,0,.6);
            color: #e7e7ea;
            font: 13px/1.5 system-ui, -apple-system, "Microsoft YaHei", sans-serif;
            overflow: hidden;
            transform: scale(.96) translateY(6px);
            opacity: 0;
            transition: opacity .16s ease, transform .16s ease;
        }
        #adskip-panel-wrap.open #adskip-panel { opacity: 1; transform: none; }

        .ad-head {
            display: flex;
            align-items: center;
            gap: 8px;
            padding: 12px 14px;
            border-bottom: 1px solid rgba(255,255,255,.06);
        }
        .ad-head b { font-size: 13px; font-weight: 600; }
        .ad-head .ad-stat { flex: 1; text-align: right; font-size: 11px; color: #7f7f89; }
        .ad-head .ad-close {
            background: none; border: 0; color: #8a8a94; font-size: 18px;
            cursor: pointer; line-height: 1; padding: 0 2px; border-radius: 4px;
        }
        .ad-head .ad-close:hover { color: #fff; }

        .ad-head .ad-inspect {
            flex: none;
            padding: 3px 8px;
            border-radius: 5px;
            border: 1px solid rgba(96,165,250,.35);
            background: rgba(37,99,235,.16);
            color: #93c5fd;
            font: 10px system-ui, sans-serif;
            cursor: pointer;
        }
        .ad-head .ad-inspect:hover { background: rgba(37,99,235,.32); }
        .ad-head .ad-inspect:active { transform: scale(.96); }

        .ad-head .ad-mini-switch {
            flex: none;
            width: 34px;
            height: 20px;
            border-radius: 10px;
        }
        .ad-head .ad-mini-switch i {
            width: 16px;
            height: 16px;
        }
        .ad-head .ad-mini-switch.on i { transform: translateX(14px); }

        .ad-status {
            display: flex;
            align-items: center;
            gap: 7px;
            padding: 7px 14px;
            background: rgba(255,255,255,.025);
            border-bottom: 1px solid rgba(255,255,255,.05);
            font-size: 11px;
            color: #8b8b95;
            white-space: nowrap;
            overflow: hidden;
        }
        .ad-dot {
            flex: none;
            width: 7px;
            height: 7px;
            border-radius: 50%;
            background: #6b6b75;
        }
        .ad-dot.on {
            background: #4ade80;
            box-shadow: 0 0 7px #4ade80;
        }
        .ad-s-state { flex: none; color: #c9c9d0; }
        .ad-s-dir {
            flex: none;
            color: #60a5fa;
            font-weight: 600;
            font-size: 12px;
            line-height: 1;
        }
        .ad-s-vid {
            flex: none;
            font-family: ui-monospace, Consolas, monospace;
            color: #7f7f89;
            font-size: 10px;
        }
        .ad-s-result {
            flex: 1;
            overflow: hidden;
            text-overflow: ellipsis;
            color: #9a9aa4;
        }
        .ad-tabs {
            display: flex;
            gap: 4px;
            padding: 8px 10px 0;
        }
        .ad-tab {
            flex: 1;
            padding: 6px 0;
            border: 0;
            background: none;
            color: #87878f;
            font: 10px system-ui, sans-serif;
            cursor: pointer;
            border-bottom: 2px solid transparent;
            transition: color .15s ease, border-color .15s ease;
            white-space: nowrap;
        }
        .ad-tab:hover { color: #c9c9d0; }
        .ad-tab.active {
            color: #f0f0f2;
            border-bottom-color: #3b82f6;
        }

        /* 二级层：功能入口列表 */
        .ad-entry {
            display: flex;
            align-items: center;
            gap: 9px;
            padding: 9px 11px;
            border-radius: 9px;
            background: rgba(255,255,255,.04);
            border: 1px solid rgba(255,255,255,.06);
            cursor: pointer;
            transition: background .15s ease, border-color .15s ease;
        }
        .ad-entry:hover { background: rgba(255,255,255,.08); border-color: rgba(255,255,255,.11); }
        .ad-entry.no-nav { cursor: default; }
        .ad-entry.no-nav:hover { background: rgba(255,255,255,.04); border-color: rgba(255,255,255,.06); }
        .ad-entry-name { flex: none; font-size: 12px; color: #e2e2e8; }
        .ad-entry-count {
            flex: none;
            min-width: 16px;
            font-size: 10px;
            color: #7f7f89;
            font-family: ui-monospace, Consolas, monospace;
        }
        .ad-entry-desc { flex: 1; font-size: 10px; color: #6f6f78; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .ad-entry-arrow { flex: none; color: #6f6f78; font-size: 15px; line-height: 1; }

        /* 广告屏蔽页：内置判定分条 */
        .ad-sec-title {
            font-size: 10px;
            color: #6f6f78;
        }
        .ad-feat {
            display: flex;
            align-items: center;
            gap: 8px;
            padding: 7px 10px;
            border-radius: 8px;
            background: rgba(255,255,255,.03);
            border: 1px solid rgba(255,255,255,.05);
        }
        .ad-feat-name { flex: none; font-size: 12px; color: #d8d8de; }
        .ad-feat-desc { flex: 1; font-size: 10px; color: #6f6f78; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .ad-feat .ad-mini-switch { flex: none; }

        .ad-tag.adtext {
            background: rgba(245,158,11,.14);
            border-color: rgba(251,191,36,.3);
            color: #fcd34d;
        }
        .ad-tag.adtext i { color: #fbbf24; }
        .ad-tag.adtext i:hover { color: #fff; background: rgba(245,158,11,.55); }

        /* 三级层：独立子窗口 */
        #adskip-subwrap {
            position: fixed;
            z-index: 2147483647;
            visibility: hidden;
            pointer-events: none;
            width: 340px;
        }
        #adskip-subwrap.open { visibility: visible; pointer-events: auto; }

        #adskip-subpanel {
            width: 100%;
            max-height: 78vh;
            box-sizing: border-box;
            position: relative;
            display: flex;
            flex-direction: column;
            background: rgba(26,26,31,.98);
            -webkit-backdrop-filter: blur(16px);
            backdrop-filter: blur(16px);
            border: 1px solid rgba(255,255,255,.1);
            border-radius: 14px;
            box-shadow: 0 18px 50px rgba(0,0,0,.65);
            color: #e7e7ea;
            font: 13px/1.5 system-ui, -apple-system, "Microsoft YaHei", sans-serif;
            overflow: hidden;
            opacity: 0;
            transform: scale(.96) translateY(6px);
            transition: opacity .16s ease, transform .16s ease;
        }
        #adskip-subwrap.open #adskip-subpanel { opacity: 1; transform: none; }

        .ad-sub-drag {
            flex: none;
            background: none;
            border: 0;
            color: #6f6f78;
            font-size: 13px;
            line-height: 1;
            cursor: grab;
            padding: 2px 5px;
            border-radius: 4px;
            touch-action: none;
        }
        .ad-sub-drag:hover { color: #c9c9d0; background: rgba(255,255,255,.08); }
        .ad-sub-drag.dragging { cursor: grabbing; }

        .ad-sub-resize {
            position: absolute;
            right: 0;
            bottom: 0;
            width: 16px;
            height: 16px;
            cursor: nwse-resize;
            touch-action: none;
            z-index: 3;
        }
        .ad-sub-resize::after {
            content: '';
            position: absolute;
            right: 3px;
            bottom: 3px;
            width: 7px;
            height: 7px;
            border-right: 2px solid rgba(255,255,255,.2);
            border-bottom: 2px solid rgba(255,255,255,.2);
        }
        .ad-sub-resize:hover::after { border-color: rgba(96,165,250,.7); }

        .ad-sub-head {
            display: flex;
            align-items: center;
            gap: 6px;
            padding: 11px 13px;
            border-bottom: 1px solid rgba(255,255,255,.07);
            flex: none;
        }
        .ad-sub-head b { flex: 1; font-size: 12px; color: #d8d8de; font-weight: 600; }
        .ad-sub-close {
            flex: none;
            background: none;
            border: 0;
            color: #8a8a94;
            font-size: 16px;
            line-height: 1;
            cursor: pointer;
            padding: 0 3px;
            border-radius: 4px;
        }
        .ad-sub-close:hover { color: #fff; background: rgba(255,255,255,.08); }

        .ad-page { padding: 12px 14px 14px; display: flex; flex-direction: column; gap: 10px; flex: 1; overflow-y: auto; min-height: 0; }
        .ad-page[hidden] { display: none !important; }
        .ad-page[data-page="tags"],
        .ad-page[data-page="whitelist"],
        .ad-page[data-page="elements"],
        .ad-page[data-page="logs"] { overflow: hidden; }

        /* 对应开关关闭时，页面内容调暗，提示暂时不参与判定 */
        .ad-page.off .ad-input-row,
        .ad-page.off .ad-search,
        .ad-page.off .ad-tags-head,
        .ad-page.off .ad-tags,
        .ad-page.off .ad-elements,
        .ad-page.off .ad-feat,
        .ad-page.off .ad-sec-title,
        .ad-page.off .ad-tip { opacity: .45; }

        .ad-resize-handle {
            position: absolute;
            right: 0;
            bottom: 0;
            width: 18px;
            height: 18px;
            cursor: nwse-resize;
            z-index: 3;
            touch-action: none;
        }
        .ad-resize-handle::after {
            content: '';
            position: absolute;
            right: 3px;
            bottom: 3px;
            width: 8px;
            height: 8px;
            border-right: 2px solid rgba(255,255,255,.22);
            border-bottom: 2px solid rgba(255,255,255,.22);
            border-radius: 0 0 3px 0;
            transition: border-color .15s ease;
        }
        .ad-resize-handle:hover::after { border-color: rgba(96,165,250,.7); }

        .ad-input-row { display: flex; gap: 8px; }
        .ad-input {
            flex: 1;
            min-width: 0;
            padding: 7px 10px;
            border-radius: 8px;
            border: 1px solid rgba(255,255,255,.1);
            background: rgba(255,255,255,.05);
            color: #e8e8ec;
            font: 12px system-ui, sans-serif;
            outline: none;
        }
        .ad-input::placeholder { color: #6f6f78; }
        .ad-input:focus { border-color: rgba(96,165,250,.55); }
        .ad-add {
            flex: none;
            padding: 7px 14px;
            border-radius: 8px;
            border: 1px solid rgba(96,165,250,.4);
            background: rgba(37,99,235,.2);
            color: #93c5fd;
            font: 12px system-ui, sans-serif;
            cursor: pointer;
        }
        .ad-add:hover { background: rgba(37,99,235,.32); }

        .ad-search {
            width: 100%;
            box-sizing: border-box;
            padding: 5px 10px;
            border-radius: 7px;
            border: 1px solid rgba(255,255,255,.08);
            background: rgba(255,255,255,.04);
            color: #d8d8de;
            font: 11px system-ui, sans-serif;
            outline: none;
        }
        .ad-search::placeholder { color: #606069; }
        .ad-search:focus { border-color: rgba(96,165,250,.45); }

        .ad-search-row { display: flex; align-items: center; gap: 6px; }
        .ad-search-wrap { position: relative; flex: 1; min-width: 0; }
        .ad-search-wrap .ad-search { width: 100%; padding-right: 22px; }
        .ad-search-clear {
            position: absolute;
            right: 3px;
            top: 50%;
            transform: translateY(-50%);
            background: none;
            border: 0;
            color: #6f6f78;
            font-size: 13px;
            line-height: 1;
            cursor: pointer;
            padding: 2px 5px;
            border-radius: 4px;
            display: none;
        }
        .ad-search-clear.show { display: block; }
        .ad-search-clear:hover { color: #fff; background: rgba(255,255,255,.1); }
        .ad-batch-btn {
            flex: none;
            padding: 5px 10px;
            border-radius: 7px;
            border: 1px solid rgba(255,255,255,.1);
            background: rgba(255,255,255,.05);
            color: #b9b9c2;
            font: 11px system-ui, sans-serif;
            cursor: pointer;
        }
        .ad-batch-btn:hover { background: rgba(255,255,255,.1); color: #fff; }
        .ad-batch-btn.active {
            border-color: rgba(248,113,113,.5);
            background: rgba(239,68,68,.18);
            color: #fca5a5;
        }
        .ad-batch-bar {
            display: flex;
            flex-direction: column;
            gap: 6px;
            font-size: 10px;
            color: #9a9aa4;
        }
        .ad-filter-row {
            display: flex;
            align-items: center;
            gap: 4px;
            flex-wrap: wrap;
        }
        .ad-filter-row .ad-num { width: 46px; }
        .ad-batch-actions {
            display: flex;
            align-items: center;
            gap: 6px;
        }
        .ad-batch-actions .ad-batch-count { flex: 1; }
        .ad-batch-bar button {
            padding: 4px 9px;
            border-radius: 6px;
            border: 1px solid rgba(255,255,255,.1);
            background: rgba(255,255,255,.05);
            color: #c7c7cf;
            font: 10px system-ui, sans-serif;
            cursor: pointer;
        }
        .ad-batch-bar button:hover { background: rgba(255,255,255,.12); color: #fff; }
        .ad-batch-bar .ad-batch-del {
            border-color: rgba(248,113,113,.4);
            background: rgba(239,68,68,.16);
            color: #fca5a5;
        }
        .ad-tag.selected {
            background: rgba(96,165,250,.3);
            border-color: rgba(96,165,250,.65);
            color: #fff;
        }
        .ad-tag.selected i { color: #fff; }

        .ad-tag-hit {
            font-style: normal;
            font-size: 9px;
            font-weight: 600;
            line-height: 1;
            padding: 1px 4px;
            border-radius: 4px;
            background: rgba(255,255,255,.08);
            margin-left: 1px;
        }

        .ad-tag.super {
            border-width: 2px;
            border-color: rgba(250,204,21,.65);
            background: rgba(250,204,21,.16);
            color: #fde68a;
            padding: 2px 7px 2px 6px;
        }
        .ad-tag-pro {
            font-style: normal;
            font-size: 9px;
            font-weight: 700;
            letter-spacing: .3px;
            line-height: 1;
            padding: 1px 4px;
            border-radius: 4px;
            background: rgba(250,204,21,.22);
            color: #fbbf24;
            margin-left: 2px;
        }
        .ad-tag-wgt {
            font-style: normal;
            font-size: 9px;
            font-weight: 700;
            line-height: 1;
            padding: 1px 4px;
            border-radius: 4px;
            background: rgba(255,255,255,.1);
            color: #cbd5e1;
            margin-left: 2px;
            cursor: pointer;
        }
        .ad-tag-wgt:hover { background: rgba(255,255,255,.22); color: #fff; }
        .ad-tag-wgt.pos { color: #4ade80; background: rgba(74,222,128,.16); }
        .ad-tag-wgt.pos:hover { background: rgba(74,222,128,.28); }

        .ad-score-filter {
            display: flex;
            gap: 6px;
            padding: 4px 10px 0;
        }
        .ad-sf-btn {
            flex: 1;
            padding: 4px 8px;
            border-radius: 6px;
            border: 1px solid rgba(255,255,255,.1);
            background: rgba(255,255,255,.04);
            color: #9a9aa4;
            font: 11px system-ui, sans-serif;
            cursor: pointer;
        }
        .ad-sf-btn:hover { background: rgba(255,255,255,.1); color: #fff; }
        .ad-sf-btn.active {
            background: rgba(96,165,250,.18);
            border-color: rgba(96,165,250,.45);
            color: #93c5fd;
        }

        .ad-tags {
            display: flex;
            flex-direction: column;
            gap: 10px;
            min-height: 52px;
            flex: 1;
            overflow-y: auto;
        }
        .ad-tags-group {
            display: flex;
            flex-direction: column;
            gap: 6px;
        }
        .ad-tags-group-label {
            font-size: 10px;
            color: #6f6f78;
            padding: 1px 0;
            position: sticky;
            top: 0;
            z-index: 1;
            background: rgba(22,22,26,.96);
        }
        .ad-tags-inner {
            display: flex;
            flex-wrap: wrap;
            gap: 7px;
            align-content: flex-start;
        }
        .ad-tags-head {
            font-size: 10px;
            color: #6f6f78;
        }
        .ad-tags-head b {
            color: #b9b9c2;
            font-weight: 500;
        }
        .ad-tag {
            display: inline-flex;
            align-items: center;
            gap: 5px;
            padding: 4px 8px 4px 10px;
            border-radius: 999px;
            background: rgba(239,68,68,.14);
            border: 1px solid rgba(248,113,113,.3);
            color: #fca5a5;
            font-size: 12px;
            max-width: 100%;
        }
        .ad-tag span {
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
            max-width: 180px;
        }
        .ad-tag i {
            font-style: normal;
            cursor: pointer;
            color: #f87171;
            font-size: 13px;
            line-height: 1;
            padding: 0 2px;
            border-radius: 50%;
        }
        .ad-tag i:hover { color: #fff; background: rgba(239,68,68,.55); }
        .ad-tag.flash {
            animation: adTagFlash 1.4s ease;
        }
        @keyframes adTagFlash {
            0%, 100% { box-shadow: none; }
            20% { box-shadow: 0 0 0 2px rgba(96,165,250,.9), 0 0 12px rgba(96,165,250,.6); }
            60% { box-shadow: 0 0 0 2px rgba(96,165,250,.6), 0 0 8px rgba(96,165,250,.35); }
        }
        .ad-tag.exempt {
            background: rgba(22,163,74,.14);
            border-color: rgba(74,222,128,.3);
            color: #86efac;
        }
        .ad-tag.exempt i { color: #4ade80; }
        .ad-tag.exempt i:hover { color: #fff; background: rgba(22,163,74,.55); }
        .ad-divider {
            height: 1px;
            background: rgba(255,255,255,.07);
            margin: 2px 0;
        }
        .ad-wl-tags { min-height: 52px; }
        .ad-empty { color: #6f6f78; font-size: 12px; padding: 8px 2px; }

        .ad-tip { font-size: 11px; color: #7a7a84; line-height: 1.7; }

        .ad-set-row { display: flex; align-items: center; gap: 7px; font-size: 12px; color: #9a9aa4; }
        .ad-set-row > span:first-child { width: 56px; flex: none; }
        .ad-num {
            width: 44px;
            padding: 4px 6px;
            border-radius: 6px;
            border: 1px solid rgba(255,255,255,.1);
            background: rgba(255,255,255,.05);
            color: #e8e8ec;
            font: 12px system-ui, sans-serif;
            text-align: right;
            outline: none;
            -moz-appearance: textfield;
            appearance: textfield;
        }
        .ad-num::-webkit-outer-spin-button,
        .ad-num::-webkit-inner-spin-button { -webkit-appearance: none; margin: 0; }
        .ad-range { flex: 1; min-width: 60px; }

        .ad-select {
            flex: 0 1 auto;
            min-width: 0;
            max-width: 150px;
            padding: 4px 6px;
            border-radius: 6px;
            border: 1px solid rgba(255,255,255,.1);
            background: rgba(255,255,255,.05);
            color: #e8e8ec;
            font: 12px system-ui, sans-serif;
            outline: none;
            cursor: pointer;
        }
        .ad-select:hover { background: rgba(255,255,255,.1); }

        .ad-set-actions {
            display: flex;
            gap: 8px;
            padding: 12px 10px 6px;
        }
        .ad-set-actions button {
            flex: 1;
            padding: 7px 10px;
            border-radius: 8px;
            border: 1px solid rgba(255,255,255,.12);
            background: rgba(255,255,255,.06);
            color: #d8d8e0;
            font: 11px system-ui, sans-serif;
            cursor: pointer;
        }
        .ad-set-actions button:hover { background: rgba(255,255,255,.13); color: #fff; }
        .ad-set-actions .ad-export { border-color: rgba(96,165,250,.4); color: #93c5fd; }
        .ad-set-actions .ad-import { border-color: rgba(74,222,128,.4); color: #86efac; }
        .ad-reset {
            margin-top: 2px;
            padding: 7px 0;
            border-radius: 8px;
            border: 1px solid rgba(255,255,255,.08);
            background: rgba(255,255,255,.05);
            color: #b9b9c2;
            font: 12px system-ui, sans-serif;
            cursor: pointer;
        }
        .ad-reset:hover { background: rgba(255,255,255,.1); color: #fff; }

        .ad-toggle-row {
            display: flex;
            align-items: center;
            gap: 8px;
            font-size: 12px;
            color: #9a9aa4;
            padding-top: 2px;
        }
        .ad-toggle-label {
            flex: 1;
            display: flex;
            flex-direction: column;
            line-height: 1.35;
        }
        .ad-toggle-label span {
            font-size: 10px;
            color: #6f6f78;
        }
        .ad-mini-switch {
            flex: none;
            width: 38px;
            height: 22px;
            border-radius: 11px;
            border: 0;
            background: #3a3a43;
            cursor: pointer;
            position: relative;
            transition: background .2s ease;
            padding: 0;
        }
        .ad-mini-switch i {
            position: absolute;
            top: 2px;
            left: 2px;
            width: 18px;
            height: 18px;
            border-radius: 50%;
            background: #fff;
            transition: transform .2s ease;
            box-shadow: 0 1px 3px rgba(0,0,0,.3);
        }
        .ad-mini-switch.on { background: #16a34a; }
        .ad-mini-switch.on i { transform: translateX(16px); }

        .ad-hint {
            font-style: normal;
            font-size: 9px;
            color: #5f5f68;
            white-space: nowrap;
        }

        .ad-elements {
            display: flex;
            flex-direction: column;
            gap: 6px;
            flex: 1;
            min-height: 60px;
            overflow-y: auto;
        }
        .ad-elem-item {
            display: flex;
            align-items: center;
            gap: 8px;
            padding: 6px 9px;
            border-radius: 7px;
            background: rgba(255,255,255,.04);
            border: 1px solid rgba(255,255,255,.06);
            font-size: 11px;
            color: #c7c7cf;
        }
        .ad-elem-label {
            flex: 1;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
            font-family: ui-monospace, Consolas, monospace;
            font-size: 10px;
        }
        .ad-elem-item i {
            font-style: normal;
            cursor: pointer;
            color: #f87171;
            padding: 0 3px;
            border-radius: 50%;
        }
        .ad-elem-item i:hover { color: #fff; background: rgba(239,68,68,.5); }
        .ad-elem-item.flash { animation: adTagFlash 1.4s ease; }

        .ad-pick-menu {
            position: fixed;
            background: #1e1e23;
            border: 1px solid rgba(255,255,255,.12);
            border-radius: 9px;
            padding: 5px 0;
            box-shadow: 0 10px 30px rgba(0,0,0,.6);
            z-index: 2147483647;
            min-width: 168px;
            font: 12px system-ui, -apple-system, "Microsoft YaHei", sans-serif;
            color: #d8d8de;
        }
        .ad-pick-title {
            padding: 5px 12px 7px;
            font-size: 10px;
            color: #6f6f78;
            border-bottom: 1px solid rgba(255,255,255,.06);
            margin-bottom: 3px;
        }
        .ad-pick-item {
            padding: 7px 12px;
            cursor: pointer;
        }
        .ad-pick-item:hover { background: rgba(96,165,250,.18); }

        .ad-log-actions {
            display: flex;
            gap: 8px;
        }
        .ad-log-tabs {
            display: flex;
            gap: 6px;
        }
        .ad-log-tab {
            flex: 1;
            padding: 5px 0;
            border-radius: 6px;
            border: 1px solid rgba(255,255,255,.07);
            background: rgba(255,255,255,.03);
            color: #87878f;
            font: 11px system-ui, sans-serif;
            cursor: pointer;
        }
        .ad-log-tab.active {
            background: rgba(37,99,235,.18);
            border-color: rgba(96,165,250,.4);
            color: #93c5fd;
        }
        .ad-log-line.readable { color: #c7c7cf; }
        .ad-log-line.readable .ad-log-t { color: #6f8fb8; }
        .ad-log-actions button {
            flex: 1;
            padding: 6px 0;
            border-radius: 7px;
            border: 1px solid rgba(255,255,255,.09);
            background: rgba(255,255,255,.05);
            color: #c7c7cf;
            font: 11px system-ui, sans-serif;
            cursor: pointer;
        }
        .ad-log-actions button:hover { background: rgba(255,255,255,.11); color: #fff; }
        .ad-log-actions .ad-log-copy {
            border-color: rgba(96,165,250,.35);
            background: rgba(37,99,235,.16);
            color: #93c5fd;
        }
        .ad-logs {
            flex: 1;
            min-height: 80px;
            overflow-y: auto;
            font: 10px/1.55 ui-monospace, Consolas, monospace;
            background: rgba(0,0,0,.28);
            border-radius: 8px;
            padding: 8px;
            color: #9a9aa4;
        }
        .ad-log-line.nav { cursor: pointer; border-radius: 4px; }
        .ad-log-line.nav:hover { background: rgba(96,165,250,.14); }
        .ad-log-line {
            white-space: pre-wrap;
            word-break: break-all;
        }
        .ad-log-line .ad-log-t {
            color: #565660;
            margin-right: 6px;
        }
        .ad-log-line.warn { color: #fbbf24; }

        .ad-info {
            flex: none;
            width: 14px;
            height: 14px;
            border-radius: 50%;
            background: rgba(96,165,250,.18);
            border: 1px solid rgba(96,165,250,.4);
            color: #93c5fd;
            font: 600 9px/12px system-ui, sans-serif;
            text-align: center;
            cursor: help;
            user-select: none;
        }

        .ad-io-row {
            display: flex;
            gap: 8px;
            padding-top: 2px;
        }
        .ad-io-row button {
            flex: 1;
            padding: 7px 0;
            border-radius: 8px;
            border: 1px solid rgba(255,255,255,.08);
            background: rgba(255,255,255,.05);
            color: #b9b9c2;
            font: 11px system-ui, sans-serif;
            cursor: pointer;
        }
        .ad-io-row button:hover { background: rgba(255,255,255,.11); color: #fff; }

        #ad-import-mask {
            position: fixed;
            inset: 0;
            background: rgba(0,0,0,.6);
            z-index: 2147483647;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        .ad-import-box {
            width: 360px;
            max-width: 90vw;
            background: #1c1c21;
            border: 1px solid rgba(255,255,255,.1);
            border-radius: 12px;
            padding: 14px;
            display: flex;
            flex-direction: column;
            gap: 10px;
            font: 12px system-ui, -apple-system, "Microsoft YaHei", sans-serif;
            color: #e0e0e5;
            box-shadow: 0 18px 50px rgba(0,0,0,.6);
        }
        .ad-import-head { font-size: 13px; font-weight: 600; }
        .ad-import-text {
            width: 100%;
            height: 140px;
            resize: vertical;
            box-sizing: border-box;
            background: rgba(0,0,0,.3);
            border: 1px solid rgba(255,255,255,.1);
            border-radius: 8px;
            padding: 8px;
            color: #d0d0d8;
            font: 10px/1.5 ui-monospace, Consolas, monospace;
            outline: none;
        }
        .ad-import-actions { display: flex; gap: 8px; justify-content: flex-end; }
        .ad-import-actions button {
            padding: 6px 16px;
            border-radius: 7px;
            border: 1px solid rgba(255,255,255,.1);
            background: rgba(255,255,255,.06);
            color: #c7c7cf;
            font: 12px system-ui, sans-serif;
            cursor: pointer;
        }
        .ad-import-actions .ad-import-ok {
            background: #2563eb;
            border-color: #2563eb;
            color: #fff;
        }

        .ad-foot {
            padding: 0 14px 13px;
        }
        .ad-foot button {
            width: 100%;
            padding: 8px 0;
            border-radius: 9px;
            border: 1px solid rgba(255,255,255,.09);
            background: rgba(255,255,255,.05);
            color: #cfcfd6;
            font: 12px system-ui, sans-serif;
            cursor: pointer;
            transition: background .15s ease;
        }
        .ad-foot button:hover { background: rgba(255,255,255,.1); }
        .ad-foot button.paused {
            border-color: rgba(248,113,113,.35);
            background: rgba(239,68,68,.14);
            color: #fca5a5;
        }

        #adskip-card-debug {
            position: fixed;
            inset: 0;
            z-index: 2147483645;
            pointer-events: none;
        }
        .ad-cd-box {
            position: fixed;
            border: 2px dashed rgba(250,204,21,.75);
            border-radius: 6px;
            padding: 4px 6px;
            font: 10px/1.35 system-ui, -apple-system, "Microsoft YaHei", sans-serif;
            color: #fde68a;
            background: rgba(250,204,21,.08);
            overflow: hidden;
            pointer-events: none;
        }
        .ad-cd-box.best {
            border: 2px solid #f87171;
            color: #fecaca;
            background: rgba(248,113,113,.12);
        }
        .ad-cd-box b { font-size: 11px; }

        #adskip-toasts {
            position: fixed;
            left: 50%;
            bottom: 92px;
            transform: translateX(-50%);
            z-index: 2147483647;
            display: flex;
            flex-direction: column-reverse;
            align-items: center;
            gap: 6px;
            pointer-events: none;
        }
        .ad-toast-card {
            pointer-events: auto;
            display: flex;
            align-items: center;
            flex-wrap: wrap;
            gap: 5px;
            max-width: min(72vw, 620px);
            padding: 7px 12px;
            border-radius: 10px;
            background: rgba(18,18,20,.94);
            border: 1px solid rgba(255,255,255,.12);
            box-shadow: 0 6px 22px rgba(0,0,0,.5);
            font: 11px/1.5 system-ui, -apple-system, "Microsoft YaHei", sans-serif;
            color: #e9e9ee;
            animation: adToastIn .18s ease;
            transition: opacity .22s ease, transform .22s ease;
        }
        .ad-toast-card.out { opacity: 0; transform: translateY(-6px); }
        .ad-toast-ex { color: #4ade80; cursor: pointer; }
        .ad-toast-ex:hover { text-decoration: underline; }
        .ad-toast-bl { color: #f87171; cursor: pointer; }
        .ad-toast-bl:hover { text-decoration: underline; }
        .ad-toast-sep { color: #55555f; }
        .ad-toast-div { color: #8b8b96; margin: 0 1px; }
        .ad-toast-score {
            font-size: 12px;
            font-weight: 700;
            line-height: 1;
            color: #f87171;
            margin-right: 6px;
            padding-right: 7px;
            border-right: 1px solid rgba(255,255,255,.16);
        }
        .ad-toast-score.positive { color: #4ade80; }
        .ad-toast-ad {
            font-style: normal;
            font-size: 9px;
            font-weight: 700;
            letter-spacing: .3px;
            margin-left: 2px;
            color: #fbbf24;
        }

        /* 检测时页面上闪烁的命中词色块 */
        #adskip-highlights {
            position: fixed;
            inset: 0;
            z-index: 2147483646;
            pointer-events: none;
        }
        .ad-hl {
            position: fixed;
            pointer-events: none;
            border-radius: 3px;
            animation: adHlBlink .42s ease-in-out infinite alternate;
        }
        @keyframes adHlBlink {
            from { opacity: .3; }
            to { opacity: .95; }
        }
        @keyframes adToastIn { from { opacity: 0; transform: translateY(8px); } }

        #adskip-toast {
            position: fixed;
            left: 50%;
            bottom: 96px;
            transform: translateX(-50%) translateY(6px);
            background: rgba(18,18,22,.94);
            color: #f2f2f4;
            border: 1px solid rgba(255,255,255,.08);
            padding: 8px 16px;
            border-radius: 9px;
            font: 12px/1.4 system-ui, sans-serif;
            z-index: 2147483647;
            pointer-events: none;
            opacity: 0;
            transition: opacity .18s ease, transform .18s ease;
            white-space: nowrap;
        }
        #adskip-toast.show { opacity: 1; transform: translateX(-50%) translateY(0); }
        #adskip-toast.action {
            pointer-events: auto;
            cursor: pointer;
            border-color: rgba(96,165,250,.5);
        }
        #adskip-toast.action::after {
            content: '  ·  点击查看日志';
            color: #93c5fd;
        }
    `;

    function injectStyle() {
        let style = document.getElementById('adskip-style');
        if (!style) {
            style = document.createElement('style');
            style.id = 'adskip-style';
            document.head.appendChild(style);
        }
        style.textContent = CSS;
    }

    /* ============================================================
     * 7. 一级层：浮窗
     * ============================================================ */
    let fab = null;
    let panelWrap = null;
    let subWrap = null;
    let panelOpen = false;
    let statEl = null;

    function buildFab() {
        const old = document.getElementById('adskip-fab');
        if (old) old.remove();

        fab = document.createElement('button');
        fab.id = 'adskip-fab';
        fab.type = 'button';
        fab.innerHTML = '<span style="font-size:1em;line-height:1">🛒</span>';
        fab.title = '广告过滤（拖动移动，点击打开设置）';
        document.body.appendChild(fab);

        applySize(state.size);
        applyOpacity(state.opacity);
        applyPosition();
        bindFabDrag();
        syncEnabledUI();
    }

    function applySize(size) {
        state.size = clampNum(size, LIMIT.sizeMin, LIMIT.sizeMax, DEFAULTS.size);
        if (!fab) return;
        fab.style.width = state.size + 'px';
        fab.style.height = state.size + 'px';
        fab.style.borderRadius = Math.round(state.size * 0.27) + 'px';
        fab.style.fontSize = Math.round(state.size * 0.42) + 'px';
        if (panelOpen) positionPanel();
    }

    function applyOpacity(op) {
        state.opacity = clampNum(op, LIMIT.opacityMin, LIMIT.opacityMax, DEFAULTS.opacity);
        const v = String(state.opacity / 100);
        // 只作用于一级层浮窗，二级层面板始终保持不透明，方便操作
        if (fab) fab.style.setProperty('opacity', v, 'important');
    }

    function applyPosition() {
        if (!fab) return;
        if (state.pos && typeof state.pos.left === 'number' && typeof state.pos.top === 'number') {
            fab.style.left = state.pos.left + 'px';
            fab.style.top = state.pos.top + 'px';
            fab.style.right = 'auto';
            fab.style.bottom = 'auto';
            clampFab();
        } else {
            fab.style.left = 'auto';
            fab.style.top = 'auto';
            fab.style.right = DEFAULTS.pos.right + 'px';
            fab.style.bottom = DEFAULTS.pos.bottom + 'px';
        }
    }

    function clampFab() {
        if (!fab) return;
        const r = fab.getBoundingClientRect();
        if (!r.width) return;
        let left = r.left;
        let top = r.top;
        let changed = false;
        const maxLeft = window.innerWidth - r.width - 4;
        const maxTop = window.innerHeight - r.height - 4;
        if (left > maxLeft) { left = maxLeft; changed = true; }
        if (top > maxTop) { top = maxTop; changed = true; }
        if (left < 4) { left = 4; changed = true; }
        if (top < 4) { top = 4; changed = true; }
        if (changed) {
            fab.style.left = left + 'px';
            fab.style.top = top + 'px';
            fab.style.right = 'auto';
            fab.style.bottom = 'auto';
        }
    }

    function savePos() {
        if (!fab) return;
        const r = fab.getBoundingClientRect();
        state.pos = { left: Math.round(r.left), top: Math.round(r.top) };
        store.set(KEYS.pos, state.pos);
    }

    // 位置兜底：保存前先确保在屏幕内，避免存下非法坐标
    function savePosSafe() {
        clampFab();
        savePos();
    }

    // 启动自检：位置记忆异常（浮窗被存到屏幕外）时重置到默认位置，
    // 避免用户"找不到浮窗"。布局没完成时会重试。
    function ensureFabVisible(retry) {
        if (!fab) return;

        const r = fab.getBoundingClientRect();
        if (!r.width || !r.height) {
            if ((retry || 0) < 5) {
                setTimeout(() => ensureFabVisible((retry || 0) + 1), 120);
            }
            return;
        }

        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const outside = r.right <= 0 || r.bottom <= 0 || r.left >= vw || r.top >= vh;

        if (outside) {
            state.pos = null;
            store.del(KEYS.pos);
            applyPosition();
            log('浮窗在屏幕外，已重置到默认位置');
        }
    }

    function bindFabDrag() {
        let down = null;
        let moved = false;
        let clickTimer = null;
        let lastTap = 0;

        fab.addEventListener('pointerdown', (e) => {
            if (e.pointerType === 'mouse' && e.button !== 0) return;
            const r = fab.getBoundingClientRect();
            down = { x: e.clientX, y: e.clientY, left: r.left, top: r.top };
            moved = false;
            e.preventDefault();
        });

        document.addEventListener('pointermove', (e) => {
            if (!down) return;
            const dx = e.clientX - down.x;
            const dy = e.clientY - down.y;
            if (!moved && Math.hypot(dx, dy) < 6) return;

            moved = true;
            fab.classList.add('dragging');

            const maxLeft = window.innerWidth - fab.offsetWidth - 4;
            const maxTop = window.innerHeight - fab.offsetHeight - 4;
            const left = Math.max(4, Math.min(down.left + dx, maxLeft));
            const top = Math.max(4, Math.min(down.top + dy, maxTop));

            fab.style.left = left + 'px';
            fab.style.top = top + 'px';
            fab.style.right = 'auto';
            fab.style.bottom = 'auto';

            if (panelOpen) positionPanel();
        }, { passive: true });

        document.addEventListener('pointerup', () => {
            if (!down) return;
            const wasMoved = moved;
            down = null;
            moved = false;
            fab.classList.remove('dragging');

            if (wasMoved) {
                savePosSafe();
                return;
            }

            // 双击 = 暂停/恢复过滤；单击 = 打开/关闭面板（延迟 260ms 以便区分双击）
            const now = Date.now();

            if (now - lastTap < 320) {
                lastTap = 0;
                if (clickTimer) { clearTimeout(clickTimer); clickTimer = null; }
                toggleEnabled();
                return;
            }

            lastTap = now;
            if (clickTimer) clearTimeout(clickTimer);
            clickTimer = setTimeout(() => {
                clickTimer = null;
                togglePanel();
            }, 260);
        });

        document.addEventListener('pointercancel', () => {
            down = null;
            moved = false;
            if (fab) fab.classList.remove('dragging');
        });

        // 点空白关闭面板
        document.addEventListener('pointerdown', (e) => {
            if (!panelOpen) return;
            if (panelWrap && panelWrap.contains(e.target)) return;
            if (fab && fab.contains(e.target)) return;
            // 导入/确认弹窗挂在 body 上，点它内部不算点空白
            if (e.target.closest && e.target.closest('#ad-import-mask')) return;
            closePanel();
        }, true);

        window.addEventListener('resize', () => {
            clampFab();
            if (panelOpen) positionPanel();
            if (subWrap && subWrap.classList.contains('open')) positionSub();
        });
    }

    /* ============================================================
     * 8. 二级层：面板（两个标签页）
     * ============================================================ */
    function buildPanel() {
        const old = document.getElementById('adskip-panel-wrap');
        if (old) old.remove();

        panelWrap = document.createElement('div');
        panelWrap.id = 'adskip-panel-wrap';
        panelWrap.innerHTML = `
            <div id="adskip-panel">
                <div class="ad-head">
                    <b>广告过滤</b>
                    <button class="ad-mini-switch ad-head-switch" type="button" role="switch" title="过滤开关"><i></i></button>
                    <span class="ad-stat">已跳过 0</span>
                    <button class="ad-inspect" type="button" title="检查当前页触发了哪些规则">检测</button>
                    <button class="ad-close" type="button" title="关闭">×</button>
                </div>

                <div class="ad-status">
                    <span class="ad-dot"></span>
                    <span class="ad-s-state">运行中</span>
                    <span class="ad-s-dir" title="跳过方向">↓</span>
                    <span class="ad-s-vid"></span>
                    <span class="ad-s-result">等待检测</span>
                </div>

                <div class="ad-page" data-page="home">
                    <div class="ad-entry" data-target="tags">
                        <span class="ad-entry-name">关键词</span>
                        <span class="ad-entry-count" data-count="kw">0</span>
                        <button class="ad-mini-switch ad-kw-on" type="button" role="switch"><i></i></button>
                        <span class="ad-entry-arrow">›</span>
                    </div>
                    <div class="ad-entry" data-target="elements">
                        <span class="ad-entry-name">元素管理</span>
                        <span class="ad-entry-count" data-count="elem">0</span>
                        <button class="ad-mini-switch ad-elem-on" type="button" role="switch"><i></i></button>
                        <span class="ad-entry-arrow">›</span>
                    </div>
                    <div class="ad-entry" data-target="ads">
                        <span class="ad-entry-name">预制检测</span>
                        <span class="ad-entry-count" data-count="adtext">0</span>
                        <button class="ad-mini-switch ad-ads-on" type="button" role="switch"><i></i></button>
                        <span class="ad-entry-arrow">›</span>
                    </div>
                    <div class="ad-entry no-nav">
                        <span class="ad-entry-name">右键菜单</span>
                        <span class="ad-entry-desc">右键元素时弹出屏蔽菜单</span>
                        <button class="ad-mini-switch ad-pick" type="button" role="switch"><i></i></button>
                    </div>
                    <div class="ad-entry" data-target="logs">
                        <span class="ad-entry-name">日志</span>
                        <span class="ad-entry-desc">跳过记录与诊断</span>
                        <span class="ad-entry-arrow">›</span>
                    </div>
                    <div class="ad-entry" data-target="settings">
                        <span class="ad-entry-name">设置</span>
                        <span class="ad-entry-desc">节奏参数 / 外观 / 导入导出</span>
                        <span class="ad-entry-arrow">›</span>
                    </div>
                </div>

                <div class="ad-resize-handle" title="拖动调整面板大小"></div>
            </div>

            <div id="adskip-subwrap">
                <div id="adskip-subpanel">
                    <div class="ad-sub-head">
                        <button class="ad-sub-drag" type="button" title="按住拖动（双击恢复自动吸附）">⠿</button>
                        <b class="ad-sub-title">功能</b>
                        <button class="ad-sub-close" type="button" title="关闭">×</button>
                    </div>

                <div class="ad-page ad-sub" data-page="tags" hidden>
                    <div class="ad-input-row">
                        <input class="ad-input ad-kw-input" type="text" maxlength="40" placeholder="输入关键词，回车按「屏蔽」分添加">
                        <button class="ad-add ad-kw-add-block" type="button">屏蔽</button>
                        <input class="ad-num ad-kw-block-score" type="number" step="1" value="${state.blockScoreMemory}" title="屏蔽分（记住上次输入）">
                    </div>
                    <div class="ad-input-row">
                        <button class="ad-add ad-kw-add-exempt" type="button">豁免</button>
                        <input class="ad-num ad-kw-exempt-score" type="number" step="1" value="${state.exemptScoreMemory}" title="豁免分（记住上次输入）">
                        <span style="font-size:10px;color:#6f6f78">正分倾向放行</span>
                    </div>
                    <div class="ad-score-filter">
                        <button class="ad-sf-btn active" data-f="all" type="button">全部</button>
                        <button class="ad-sf-btn" data-f="negative" type="button">负分</button>
                        <button class="ad-sf-btn" data-f="positive" type="button">正分</button>
                    </div>
                    <div class="ad-search-row">
                        <div class="ad-search-wrap">
                            <input class="ad-search ad-kw-search" type="text" placeholder="搜索已添加的屏蔽词…">
                            <button class="ad-search-clear" type="button" title="清空搜索">×</button>
                        </div>
                        <button class="ad-batch-btn" type="button" data-list="tags">批量</button>
                    </div>
                    <div class="ad-batch-bar" data-list="tags" hidden>
                        <div class="ad-filter-row">
                            <input class="ad-num ad-filter-count" type="number" min="0" placeholder="次数" title="0=从未触发；N=触发过 1~N 次">
                            <span>次以下</span>
                            <input class="ad-num ad-filter-days" type="number" min="0" placeholder="天数">
                            <span>天未触发</span>
                        </div>
                        <div class="ad-batch-actions">
                            <span class="ad-batch-count">已选 0</span>
                            <button class="ad-batch-invert" type="button">反选</button>
                            <button class="ad-batch-all" type="button">全选</button>
                            <button class="ad-batch-del" type="button">删除选中</button>
                        </div>
                    </div>
                    <div class="ad-tags-head">已添加 <b class="ad-tag-count">0 / 60</b>（新词在最前）</div>
                    <div class="ad-tags"></div>
                    <div class="ad-tip">当前视频的标题、作者或画面文案中出现任一关键词时，自动跳过。</div>
                </div>

                <div class="ad-page ad-sub" data-page="whitelist" hidden>
                    <div class="ad-input-row">
                        <input class="ad-input ad-wl-input" type="text" maxlength="40" placeholder="豁免关键词，回车添加">
                        <button class="ad-add ad-wl-add" type="button">添加</button>
                    </div>
                    <div class="ad-search-row">
                        <div class="ad-search-wrap">
                            <input class="ad-search ad-wl-search" type="text" placeholder="搜索已添加的豁免词…">
                            <button class="ad-search-clear" type="button" title="清空搜索">×</button>
                        </div>
                        <button class="ad-batch-btn" type="button" data-list="whitelist">批量</button>
                    </div>
                    <div class="ad-batch-bar" data-list="whitelist" hidden>
                        <div class="ad-filter-row">
                            <input class="ad-num ad-filter-count" type="number" min="0" placeholder="次数" title="0=从未触发；N=触发过 1~N 次">
                            <span>次以下</span>
                            <input class="ad-num ad-filter-days" type="number" min="0" placeholder="天数">
                            <span>天未触发</span>
                        </div>
                        <div class="ad-batch-actions">
                            <span class="ad-batch-count">已选 0</span>
                            <button class="ad-batch-invert" type="button">反选</button>
                            <button class="ad-batch-all" type="button">全选</button>
                            <button class="ad-batch-del" type="button">删除选中</button>
                        </div>
                    </div>
                    <div class="ad-tags-head">已豁免 <b class="ad-wl-count">0 / 60</b></div>
                    <div class="ad-tags ad-wl-tags"></div>
                    <div class="ad-tip">命中任一豁免词时，这条视频不做任何跳过（优先级高于屏蔽词与元素规则）。</div>
                </div>

                <div class="ad-page ad-sub" data-page="elements" hidden>
                    <div class="ad-tip">右键任意元素：加入屏蔽词 / 豁免词 / 屏蔽元素 / 豁免元素 / 扫描元素。</div>
                    <div class="ad-tags-head">扫描元素 <b class="ad-scan-count">0</b> 个（其内文字参与检测）</div>
                    <div class="ad-scan-els"></div>
                    <div class="ad-tags-head" style="margin-top:10px">豁免元素 <b class="ad-exempt-count">0</b> 个（不参与检测）</div>
                    <div class="ad-exempt-els"></div>
                    <div class="ad-tags-head" style="margin-top:10px">屏蔽元素 <b class="ad-elem-count">0</b> 条规则</div>
                    <div class="ad-elements"></div>
                </div>

                <div class="ad-page ad-sub" data-page="ads" hidden>
                    <div class="ad-sec-title">预制广告检测（每命中一项 ${state.presetAdWeight}）</div>
                    <div class="ad-feat">
                        <span class="ad-feat-name">官方广告角标</span>
                        <span class="ad-feat-desc">作者行 30×16 SVG</span>
                        <button class="ad-mini-switch ad-f-badge" type="button" role="switch"><i></i></button>
                    </div>
                    <div class="ad-feat">
                        <span class="ad-feat-name">购物锚点</span>
                        <span class="ad-feat-desc">播放器购物链接</span>
                        <button class="ad-mini-switch ad-f-anchor" type="button" role="switch"><i></i></button>
                    </div>
                    <div class="ad-feat">
                        <span class="ad-feat-name">购物文本</span>
                        <span class="ad-feat-desc">「购物 | …」样式</span>
                        <button class="ad-mini-switch ad-f-shoptext" type="button" role="switch"><i></i></button>
                    </div>
                    <div class="ad-feat">
                        <span class="ad-feat-name">视频同款</span>
                        <span class="ad-feat-desc">含「视频同款」字样</span>
                        <button class="ad-mini-switch ad-f-samestyle" type="button" role="switch"><i></i></button>
                    </div>
                    <div class="ad-feat">
                        <span class="ad-feat-name">商品卡片</span>
                        <span class="ad-feat-desc">查看详情 / 立即购买</span>
                        <button class="ad-mini-switch ad-f-card" type="button" role="switch"><i></i></button>
                    </div>

                    <div class="ad-sec-title" style="margin-top:10px">预制直播检测（命中 ${state.presetLiveWeight}）</div>
                    <div class="ad-feat">
                        <span class="ad-feat-name">屏蔽直播</span>
                        <span class="ad-feat-desc">「进入直播间」提示 / 「直播中」标签</span>
                        <button class="ad-mini-switch ad-blocklive" type="button" role="switch"><i></i></button>
                    </div>

                    <div class="ad-sec-title" style="margin-top:8px">广告文字</div>
                    <div class="ad-toggle-row" style="padding-left:2px">
                        <span class="ad-toggle-label">启用广告文字<span>关闭后此列表不参与判定</span></span>
                        <button class="ad-mini-switch ad-f-adtext" type="button" role="switch"><i></i></button>
                    </div>
                    <div class="ad-input-row">
                        <input class="ad-input ad-adtext-input" type="text" maxlength="40" placeholder="输入广告文字，回车添加">
                        <button class="ad-add ad-adtext-add" type="button">添加</button>
                    </div>
                    <div class="ad-search-row">
                        <div class="ad-search-wrap">
                            <input class="ad-search ad-adtext-search" type="text" placeholder="搜索已添加的广告文字…">
                            <button class="ad-search-clear" type="button" title="清空搜索">×</button>
                        </div>
                        <button class="ad-batch-btn" type="button" data-list="adtext">批量</button>
                    </div>
                    <div class="ad-batch-bar" data-list="adtext" hidden>
                        <div class="ad-filter-row">
                            <input class="ad-num ad-filter-count" type="number" min="0" placeholder="次数" title="0=从未触发；N=触发过 1~N 次">
                            <span>次以下</span>
                            <input class="ad-num ad-filter-days" type="number" min="0" placeholder="天数">
                            <span>天未触发</span>
                        </div>
                        <div class="ad-batch-actions">
                            <span class="ad-batch-count">已选 0</span>
                            <button class="ad-batch-invert" type="button">反选</button>
                            <button class="ad-batch-all" type="button">全选</button>
                            <button class="ad-batch-del" type="button">删除选中</button>
                        </div>
                    </div>
                    <div class="ad-tags-head">已添加 <b class="ad-text-count">0 / 60</b>（新词在最前）</div>
                    <div class="ad-tags ad-adtext-tags"></div>
                    <div class="ad-tip">命中后按广告处理，优先级等同于内置判定：开启「豁免不覆盖广告」时，可以压过豁免词。</div>
                </div>

                <div class="ad-page ad-sub" data-page="logs" hidden>
                    <div class="ad-log-tabs">
                        <button class="ad-log-tab active" data-logview="diag" type="button">诊断日志</button>
                        <button class="ad-log-tab" data-logview="readable" type="button">可读日志</button>
                    </div>
                    <div class="ad-log-actions">
                        <button class="ad-log-copy" type="button">复制当前视图</button>
                        <button class="ad-log-debugcard" type="button">标记卡片</button>
                        <button class="ad-log-clear" type="button">清空</button>
                    </div>
                    <div class="ad-logs"></div>
                </div>

                <div class="ad-page ad-sub" data-page="settings" hidden>
                    <div class="ad-sec-title">快捷键标注</div>
                    <div class="ad-toggle-row">
                        <span class="ad-toggle-label">启用快捷键<span>Z 喜欢 / R 讨厌 / Alt 暂停跳过</span></span>
                        <button class="ad-mini-switch ad-hotkey-enable" type="button" role="switch"><i></i></button>
                    </div>
                    <div class="ad-set-row">
                        <span>喜欢加</span>
                        <input class="ad-num ad-like-delta" type="number" min="1" max="1000" step="1" value="${state.likeDelta}">
                        <span>分</span>
                        <em class="ad-hint">命中词评分 +该值</em>
                    </div>
                    <div class="ad-set-row">
                        <span>讨厌减</span>
                        <input class="ad-num ad-dislike-delta" type="number" min="1" max="1000" step="1" value="${state.dislikeDelta}">
                        <span>分</span>
                        <em class="ad-hint">命中词评分 -该值</em>
                    </div>
                    <div class="ad-toggle-row">
                        <span class="ad-toggle-label">自动收录话题<span>按 Z/R 时把视频话题标签加进词库</span></span>
                        <button class="ad-mini-switch ad-autocapture" type="button" role="switch"><i></i></button>
                    </div>
                    <div class="ad-set-row">
                        <span>收录分</span>
                        <input class="ad-num ad-cap-exempt" type="number" step="1" value="${state.captureExemptScore}" title="喜欢时收录的分数">
                        <input class="ad-num ad-cap-block" type="number" step="1" value="${state.captureBlockScore}" title="讨厌时收录的分数">
                        <em class="ad-hint">豁免 / 屏蔽</em>
                    </div>

                    <div class="ad-sec-title">评分权重</div>
                    <div class="ad-set-row">
                        <span>屏蔽词</span>
                        <input class="ad-num ad-w-blockword" type="number" step="1" value="${state.blockWordWeight}">
                        <em class="ad-hint">默认 -10，词库重复添加即累加</em>
                    </div>
                    <div class="ad-set-row">
                        <span>豁免词</span>
                        <input class="ad-num ad-w-exemptword" type="number" step="1" value="${state.exemptWordWeight}">
                        <em class="ad-hint">默认 +100</em>
                    </div>
                    <div class="ad-set-row">
                        <span>屏蔽元素</span>
                        <input class="ad-num ad-w-blockel" type="number" step="1" value="${state.blockElementWeight}">
                        <em class="ad-hint">默认 -100</em>
                    </div>
                    <div class="ad-set-row">
                        <span>豁免元素</span>
                        <input class="ad-num ad-w-exemptel" type="number" step="1" value="${state.exemptElementWeight}">
                        <em class="ad-hint">默认 +100</em>
                    </div>
                    <div class="ad-set-row">
                        <span>预制广告</span>
                        <input class="ad-num ad-w-ad" type="number" step="1" value="${state.presetAdWeight}">
                        <em class="ad-hint">默认 -60，每命中一项扣一次</em>
                    </div>
                    <div class="ad-set-row">
                        <span>预制直播</span>
                        <input class="ad-num ad-w-live" type="number" step="1" value="${state.presetLiveWeight}">
                        <em class="ad-hint">默认 -100</em>
                    </div>
                    <div class="ad-tip" style="font-size:10px">页面总分低于「跳过阈值」时才跳过。命中越多次，权重叠加越多。</div>
                    <div class="ad-set-row">
                        <span>跳过阈值</span>
                        <input class="ad-num ad-w-threshold" type="number" step="1" value="${state.passThreshold}">
                        <em class="ad-hint">总分 &lt; 该值时跳过（默认 0）</em>
                    </div>
                    <div class="ad-set-row">
                        <span>扫描模式</span>
                        <select class="ad-select ad-scanmode">
                            <option value="card"${state.scanMode === 'card' ? ' selected' : ''}>只扫当前卡片</option>
                            <option value="whitelist"${state.scanMode === 'whitelist' ? ' selected' : ''}>只扫扫描元素</option>
                            <option value="append"${state.scanMode === 'append' ? ' selected' : ''}>卡片 + 扫描元素</option>
                        </select>
                    </div>
                    <div class="ad-sec-title">扫描与范围</div>
                    <div class="ad-toggle-row">
                        <span class="ad-toggle-label">扫描全页面<span>整页扫描会算上相邻预加载卡片</span></span>
                        <button class="ad-mini-switch ad-scanfull" type="button" role="switch"><i></i></button>
                    </div>
                    <div class="ad-toggle-row" style="padding-left:12px">
                        <span class="ad-toggle-label">右侧互动栏豁免<span>全页扫描时跳过右侧按钮区</span></span>
                        <button class="ad-mini-switch ad-ignorebar" type="button" role="switch"><i></i></button>
                    </div>
                    <div class="ad-sec-title">跳过行为</div>
                    <div class="ad-toggle-row">
                        <span class="ad-toggle-label">方向反转<span>跳反了就打开</span></span>
                        <button class="ad-mini-switch ad-flip" type="button" role="switch"><i></i></button>
                    </div>
                    <div class="ad-toggle-row">
                        <span class="ad-toggle-label">失败后放弃<span>关掉则一直重试</span></span>
                        <button class="ad-mini-switch ad-giveup" type="button" role="switch"><i></i></button>
                    </div>
                    <div class="ad-set-row">
                        <span>跳过延迟</span>
                        <input class="ad-num ad-delay-num" type="number"
                               min="0" max="600000" step="10" value="${state.detectDelay}">
                        <span>ms</span>
                        <em class="ad-hint">建议 100–300（0–60万）</em>
                    </div>
                    <div class="ad-set-row">
                        <span>冷却时长</span>
                        <input class="ad-num ad-cool-num" type="number"
                               min="0" max="600000" step="50" value="${state.cooldown}">
                        <span>ms</span>
                        <em class="ad-hint">建议 200–800（0–60万）</em>
                    </div>
                    <div class="ad-set-row">
                        <span>单步等待</span>
                        <input class="ad-num ad-step-num" type="number"
                               min="50" max="600000" step="50" value="${state.stepWait}">
                        <span>ms</span>
                        <em class="ad-hint">建议 400–1000（50–60万）</em>
                    </div>
                    <div class="ad-set-row">
                        <span>扫描间隔</span>
                        <input class="ad-num ad-poll-num" type="number"
                               min="50" max="600000" step="50" value="${state.pollMs}">
                        <span>ms</span>
                        <em class="ad-hint">建议 250–800（50–60万）</em>
                    </div>
                    <div class="ad-set-row">
                        <span>每分钟上限</span>
                        <input class="ad-num ad-maxper-num" type="number"
                               min="1" max="10000" step="5" value="${state.maxPerMinute}">
                        <span>次</span>
                        <em class="ad-hint">建议 20–60（1–1万）</em>
                    </div>
                    <div class="ad-tip" style="font-size:10px">检测到广告后等待「跳过延迟」再跳；两次跳过之间至少间隔「冷却时长」；每次动作后最多等「单步等待」；「扫描间隔」是检测循环的频率。单步等待低于 400、扫描间隔低于 250 容易误判。</div>
                    <div class="ad-sec-title">浮窗与提示</div>
                    <div class="ad-toggle-row">
                        <span class="ad-toggle-label">跳过提示<span>跳过时弹出具体原因</span></span>
                        <button class="ad-mini-switch ad-skiptoast" type="button" role="switch"><i></i></button>
                    </div>
                    <div class="ad-toggle-row">
                        <span class="ad-toggle-label">跳过时静音<span>跳转瞬间临时静音，避免广告声音漏出</span></span>
                        <button class="ad-mini-switch ad-muteskip" type="button" role="switch"><i></i></button>
                    </div>
                    <div class="ad-set-row">
                        <span>静音时长</span>
                        <input class="ad-num ad-mutedur-num" type="number"
                               min="0" max="5000" step="100" value="${state.muteDuration}">
                        <span>ms</span>
                        <em class="ad-hint">建议 500–1500（0–5s）</em>
                    </div>
                    <div class="ad-set-row">
                        <span>浮窗时长</span>
                        <input class="ad-num ad-toastdur-num" type="number"
                               min="1000" max="20000" step="500" value="${state.toastDuration}">
                        <span>ms</span>
                        <em class="ad-hint">1000–20000</em>
                    </div>
                    <div class="ad-set-row">
                        <span>浮窗数量</span>
                        <input class="ad-num ad-toastmax-num" type="number"
                               min="1" max="8" step="1" value="${state.toastMax}">
                        <span>个</span>
                        <em class="ad-hint">1–8，超出时最旧的先消失</em>
                    </div>
                    <div class="ad-toggle-row">
                        <span class="ad-toggle-label">检测闪烁<span>点检测时在页面上高亮命中的关键词</span></span>
                        <button class="ad-mini-switch ad-hl-enable" type="button" role="switch"><i></i></button>
                    </div>
                    <div class="ad-set-row">
                        <span>闪烁时长</span>
                        <input class="ad-num ad-hl-duration" type="number"
                               min="300" max="5000" step="100" value="${state.highlightDuration}">
                        <span>ms</span>
                        <em class="ad-hint">300–5000（默认 1300）</em>
                    </div>
                    <div class="ad-sec-title">面板外观</div>
                    <div class="ad-set-row">
                        <span>浮窗大小</span>
                        <input class="ad-num ad-size-num" type="number"
                               min="${LIMIT.sizeMin}" max="${LIMIT.sizeMax}" step="1" value="${state.size}">
                        <span>px</span>
                        <em class="ad-hint">建议 36–64（8–200）</em>
                    </div>
                    <div class="ad-set-row">
                        <span>透明度</span>
                        <input class="ad-num ad-op-num" type="number"
                               min="${LIMIT.opacityMin}" max="${LIMIT.opacityMax}" step="1" value="${state.opacity}">
                        <span>%</span>
                        <input class="ad-range ad-op-range" type="range"
                               min="${LIMIT.opacityMin}" max="${LIMIT.opacityMax}" step="1" value="${state.opacity}">
                    </div>
                    <div class="ad-tip" style="font-size:10px">透明度建议 20–100（1–100，设为 1 几乎看不见）。所有数值可自由填写，括号内为技术边界。</div>
                    <button class="ad-reset" type="button">恢复默认（位置 / 大小 / 透明度）</button>
                    <div class="ad-toggle-row">
                        <span class="ad-toggle-label">无操作自动隐藏<span>面板和子窗口闲置一段时间后自动收起</span></span>
                        <button class="ad-mini-switch ad-autohide" type="button" role="switch"><i></i></button>
                    </div>
                    <div class="ad-set-row">
                        <span>隐藏延迟</span>
                        <input class="ad-num ad-autohide-delay" type="number"
                               min="2000" max="600000" step="1000" value="${state.autoHideDelay}">
                        <span>ms</span>
                        <em class="ad-hint">建议 5000–30000（2s–10min）</em>
                    </div>
                    <div class="ad-sec-title">词库</div>
                    <div class="ad-set-row">
                        <span>屏蔽词上限</span>
                        <input class="ad-num ad-kwlimit-num" type="number"
                               min="1" max="1000000" step="10" value="${state.keywordLimit}">
                        <span>个</span>
                        <span class="ad-info" title="关键词越多，每轮扫描要比较的文本越多，且误判概率会叠加（每个词都会独立命中页面文字）。建议 30–80 个；结构性特征请优先用「元素屏蔽」。">i</span>
                        <em class="ad-hint">建议 30–80（1–100万）</em>
                    </div>
                    <div class="ad-set-row">
                        <span>豁免词上限</span>
                        <input class="ad-num ad-wllimit-num" type="number"
                               min="1" max="1000000" step="10" value="${state.whitelistLimit}">
                        <span>个</span>
                        <em class="ad-hint">建议 20–60（1–100万）</em>
                    </div>

                    <div class="ad-set-actions">
                        <button class="ad-export" type="button">导出配置</button>
                        <button class="ad-import" type="button">导入配置</button>
                    </div>
                </div>

                    <div class="ad-sub-resize" title="拖动调整大小"></div>
                </div>
            </div>
        `;
        document.body.appendChild(panelWrap);

        statEl = panelWrap.querySelector('.ad-stat');
        subWrap = panelWrap.querySelector('#adskip-subwrap');

        panelWrap.querySelector('.ad-close').addEventListener('click', closePanel);

        const inspectBtn = panelWrap.querySelector('.ad-inspect');
        if (inspectBtn) inspectBtn.addEventListener('click', runInspect);

        // 二级层：功能入口 → 打开独立的三级层窗口
        panelWrap.querySelectorAll('.ad-entry[data-target]').forEach(entry => {
            entry.addEventListener('click', (e) => {
                if (e.target.closest('.ad-mini-switch')) return;   // 点开关不打开窗口
                openSub(entry.getAttribute('data-target'));
            });
        });

        // 三级层窗口：关闭
        const subCloseBtn = panelWrap.querySelector('.ad-sub-close');
        if (subCloseBtn) subCloseBtn.addEventListener('click', closeSub);

        // 关键词：统一评分，用「屏蔽 / 豁免」两个按钮决定正负
        const input = panelWrap.querySelector('.ad-kw-input');
        const addBlockBtn = panelWrap.querySelector('.ad-kw-add-block');
        const addExemptBtn = panelWrap.querySelector('.ad-kw-add-exempt');
        const blockScoreInput = panelWrap.querySelector('.ad-kw-block-score');
        const exemptScoreInput = panelWrap.querySelector('.ad-kw-exempt-score');

        const readScore = (el, def, isBlock) => {
            let v = el ? parseInt(el.value, 10) : def;
            if (!isFinite(v)) v = def;
            return isBlock ? Math.min(0, v) : Math.max(0, v);
        };

        const submitKeyword = (isBlock) => {
            const raw = (input.value || '').trim();
            if (!raw) return;

            const def = isBlock ? state.blockScoreMemory : state.exemptScoreMemory;
            const scoreEl = isBlock ? blockScoreInput : exemptScoreInput;
            const sc = readScore(scoreEl, def, isBlock);

            // 记住上次分数
            if (isBlock) {
                state.blockScoreMemory = sc;
                store.set(KEYS.blockScoreMemory, sc);
            } else {
                state.exemptScoreMemory = sc;
                store.set(KEYS.exemptScoreMemory, sc);
            }

            // 已存在（无论在哪一侧）：评分叠加
            const all = (state.keywords || []).concat(state.whitelist || []);
            const existed = all.find(k => k.toLowerCase() === raw.toLowerCase());

            if (existed) {
                let cur = (typeof state.keywordScores[existed] === 'number')
                    ? state.keywordScores[existed]
                    : (state.whitelist.includes(existed) ? state.exemptWordWeight : state.blockWordWeight);

                state.keywordScores[existed] = Math.max(-10000, Math.min(10000, cur + sc));
                store.set(KEYS.keywordScores, state.keywordScores);

                renderTags();
                locateTag('ad-tags', existed);
                toast('评分叠加：' + existed + ' → ' + state.keywordScores[existed]);
                return;
            }

            // 新词：插到对应侧
            if (isBlock) {
                if (state.keywords.length >= state.keywordLimit) {
                    toast('关键词已达上限 ' + state.keywordLimit + ' 个（可在设置中调高）');
                    return;
                }
                state.keywords = normalizeKeywords([raw].concat(state.keywords), state.keywordLimit);
                store.set(KEYS.keywords, state.keywords);
            } else {
                if (state.whitelist.length >= state.whitelistLimit) {
                    toast('关键词已达上限 ' + state.whitelistLimit + ' 个（可在设置中调高）');
                    return;
                }
                state.whitelist = normalizeKeywords([raw].concat(state.whitelist), state.whitelistLimit);
                store.set(KEYS.whitelist, state.whitelist);
            }

            state.keywordScores[raw] = sc;
            store.set(KEYS.keywordScores, state.keywordScores);

            input.value = '';
            renderTags();
            const kwBox = getListBox('tags');
            if (kwBox) kwBox.scrollTop = 0;
            toast('已添加：' + raw + '（' + sc + '）');
        };

        if (addBlockBtn) addBlockBtn.addEventListener('click', () => submitKeyword(true));
        if (addExemptBtn) addExemptBtn.addEventListener('click', () => submitKeyword(false));

        if (input) {
            input.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    e.stopPropagation();
                    submitKeyword(true);
                }
            });
        }

        // 分数框变更时立即记忆，下次添加直接生效
        if (blockScoreInput) {
            blockScoreInput.addEventListener('change', () => {
                const v = readScore(blockScoreInput, state.blockScoreMemory, true);
                blockScoreInput.value = v;
                state.blockScoreMemory = v;
                store.set(KEYS.blockScoreMemory, v);
            });
        }
        if (exemptScoreInput) {
            exemptScoreInput.addEventListener('change', () => {
                const v = readScore(exemptScoreInput, state.exemptScoreMemory, false);
                exemptScoreInput.value = v;
                state.exemptScoreMemory = v;
                store.set(KEYS.exemptScoreMemory, v);
            });
        }

        // 豁免关键词
        const wlInput = panelWrap.querySelector('.ad-wl-input');
        const wlAdd = panelWrap.querySelector('.ad-wl-add');

        const submitWhitelist = () => {
            const raw = wlInput.value.trim();
            if (!raw) return;

            // 已存在：再添加一次 = 权重累加（+100 → +200）
            const existed = state.whitelist.find(k => k.toLowerCase() === raw.toLowerCase());
            if (existed) {
                const cur = (typeof state.exemptWordWeights[existed] === 'number')
                    ? state.exemptWordWeights[existed]
                    : state.exemptWordWeight;
                state.exemptWordWeights[existed] = cur + state.exemptWordWeight;
                store.set(KEYS.exemptWordWeights, state.exemptWordWeights);
                renderWhitelist();
                locateTag('ad-wl-tags', existed);
                toast('权重累加：' + existed + ' → ' + state.exemptWordWeights[existed]);
                return;
            }

            if (state.whitelist.length >= state.whitelistLimit) {
                toast('豁免标签已达上限 ' + state.whitelistLimit + ' 个（可在设置中调高）');
                return;
            }

            state.whitelist = normalizeKeywords([raw].concat(state.whitelist), state.whitelistLimit);
            store.set(KEYS.whitelist, state.whitelist);
            state.exemptWordWeights[raw] = state.exemptWordWeight;
            store.set(KEYS.exemptWordWeights, state.exemptWordWeights);
            wlInput.value = '';
            renderWhitelist();
            const wlBox = getListBox('whitelist');
            if (wlBox) wlBox.scrollTop = 0;
            toast('已豁免：' + raw + '（+' + state.exemptWordWeight + '）');
        };

        if (wlAdd) wlAdd.addEventListener('click', submitWhitelist);
        if (wlInput) {
            wlInput.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    e.stopPropagation();
                    submitWhitelist();
                }
            });
        }

        // 黑白名单搜索
        const kwSearch = panelWrap.querySelector('.ad-kw-search');
        if (kwSearch) {
            kwSearch.addEventListener('input', () => {
                keywordFilter = kwSearch.value;
                syncSearchClear(kwSearch);
                renderTags();
            });
        }

        const wlSearch = panelWrap.querySelector('.ad-wl-search');
        if (wlSearch) {
            wlSearch.addEventListener('input', () => {
                whitelistFilter = wlSearch.value;
                syncSearchClear(wlSearch);
                renderWhitelist();
            });
        }

        // 搜索框清空按钮
        panelWrap.querySelectorAll('.ad-search-clear').forEach(btn => {
            btn.addEventListener('click', () => {
                const wrap = btn.closest('.ad-search-wrap');
                const input = wrap && wrap.querySelector('.ad-search');
                if (!input) return;
                input.value = '';
                input.dispatchEvent(new Event('input', { bubbles: true }));
                input.focus();
            });
        });

        // 设置：大小
        const sizeNum = panelWrap.querySelector('.ad-size-num');
        const sizeRange = panelWrap.querySelector('.ad-size-range');

        const applySizeFrom = (raw) => {
            const v = clampNum(raw, LIMIT.sizeMin, LIMIT.sizeMax, state.size);
            applySize(v);
            if (sizeNum) sizeNum.value = v;
            if (sizeRange) sizeRange.value = v;
        };

        if (sizeRange) {
            sizeRange.addEventListener('input', () => applySizeFrom(sizeRange.value));
            sizeRange.addEventListener('change', () => store.set(KEYS.size, state.size));
        }

        if (sizeNum) {
            sizeNum.addEventListener('input', () => {
                if (sizeNum.value !== '') applySizeFrom(sizeNum.value);
            });
            sizeNum.addEventListener('change', () => {
                applySizeFrom(sizeNum.value);
                store.set(KEYS.size, state.size);
            });
        }

        // 设置：透明度
        const opNum = panelWrap.querySelector('.ad-op-num');
        const opRange = panelWrap.querySelector('.ad-op-range');

        const applyOpFrom = (raw, fromRange) => {
            const v = clampNum(raw, LIMIT.opacityMin, LIMIT.opacityMax, state.opacity);
            applyOpacity(v);
            if (fromRange) opNum.value = v;
            else opRange.value = v;
        };
        opRange.addEventListener('input', () => applyOpFrom(opRange.value, true));
        opRange.addEventListener('change', () => store.set(KEYS.opacity, state.opacity));
        opNum.addEventListener('input', () => {
            if (opNum.value !== '') applyOpFrom(opNum.value, false);
        });
        opNum.addEventListener('change', () => {
            const v = clampNum(opNum.value, LIMIT.opacityMin, LIMIT.opacityMax, state.opacity);
            opNum.value = v;
            opRange.value = v;
            applyOpFrom(v, true);
            store.set(KEYS.opacity, state.opacity);
        });

        // 恢复默认
        panelWrap.querySelector('.ad-reset').addEventListener('click', () => {
            store.del(KEYS.pos);
            store.del(KEYS.size);
            store.del(KEYS.opacity);
            store.del(KEYS.detectDelay);
            store.del(KEYS.cooldown);
            store.del(KEYS.stepWait);
            store.del(KEYS.pollMs);
            store.del(KEYS.panelW);
            store.del(KEYS.panelH);
            store.del(KEYS.maxPerMinute);
            store.del(KEYS.exemptNotOverrideAds);
            store.del(KEYS.exemptBloggerAds);
            store.del(KEYS.superExemptEnabled);
            store.del(KEYS.superWhitelist);
            store.del(KEYS.autoHideEnabled);
            store.del(KEYS.autoHideDelay);
            store.del(KEYS.keywordEnabled);
            store.del(KEYS.whitelistEnabled);
            store.del(KEYS.elementEnabled);
            store.del(KEYS.adsEnabled);
            store.del(KEYS.blockLive);
            store.del(KEYS.muteOnSkip);
            store.del(KEYS.muteDuration);
            store.del(KEYS.toastDuration);
            store.del(KEYS.toastMax);
            store.del(KEYS.highlightEnabled);
            store.del(KEYS.highlightDuration);
            store.del(KEYS.exemptSelectors);
            store.del(KEYS.blockWordWeight);
            store.del(KEYS.exemptWordWeight);
            store.del(KEYS.blockElementWeight);
            store.del(KEYS.exemptElementWeight);
            store.del(KEYS.presetAdWeight);
            store.del(KEYS.presetLiveWeight);
            store.del(KEYS.passThreshold);
            store.del(KEYS.scanElements);
            store.del(KEYS.scanMode);
            store.del(KEYS.adBadgeEnabled);
            store.del(KEYS.shopAnchorEnabled);
            store.del(KEYS.shopTextEnabled);
            store.del(KEYS.sameStyleEnabled);
            store.del(KEYS.productCardEnabled);
            store.del(KEYS.adTexts);
            store.del(KEYS.adTextLimit);
            store.del(KEYS.adTextEnabled);
            store.del(KEYS.subPos);
            store.del(KEYS.subW);
            store.del(KEYS.subH);
            state.pos = null;
            state.size = DEFAULTS.size;
            state.opacity = DEFAULTS.opacity;
            state.detectDelay = 200;
            state.cooldown = 500;
            state.stepWait = 700;
            state.pollMs = 500;
            state.panelW = 288;
            state.panelH = 0;
            state.subPos = null;
            state.subW = 340;
            state.subH = 0;
            state.maxPerMinute = 40;
            state.exemptNotOverrideAds = false;
            state.exemptBloggerAds = false;
            state.superExemptEnabled = true;
            state.superWhitelist = [];
            state.autoHideEnabled = true;
            state.autoHideDelay = 10000;
            state.keywordEnabled = true;
            state.whitelistEnabled = true;
            state.elementEnabled = true;
            state.exemptSelectors = [];
            state.blockWordWeight = -10;
            state.exemptWordWeight = 100;
            state.blockElementWeight = -100;
            state.exemptElementWeight = 100;
            state.presetAdWeight = -60;
            state.presetLiveWeight = -100;
            state.passThreshold = 0;
            state.scanElements = [];
            state.scanMode = 'card';
            state.adsEnabled = true;
            state.blockLive = false;
            state.muteOnSkip = true;
            state.muteDuration = 650;
            state.toastDuration = 5000;
            state.toastMax = 3;
            state.highlightEnabled = true;
            state.highlightDuration = 1300;
            state.adBadgeEnabled = true;
            state.shopAnchorEnabled = true;
            state.shopTextEnabled = true;
            state.sameStyleEnabled = true;
            state.productCardEnabled = true;
            state.adTexts = [];
            state.adTextEnabled = true;
            state.adTextLimit = 60;
            syncToggleUI();
            applyPanelSize();
            applySize(state.size);
            applyOpacity(state.opacity);
            applyPosition();
            sizeNum.value = state.size;
            sizeRange.value = state.size;
            opNum.value = state.opacity;
            opRange.value = state.opacity;
            const dn = panelWrap.querySelector('.ad-delay-num');
            const cn = panelWrap.querySelector('.ad-cool-num');
            const sn = panelWrap.querySelector('.ad-step-num');
            const pn = panelWrap.querySelector('.ad-poll-num');
            if (dn) dn.value = state.detectDelay;
            if (cn) cn.value = state.cooldown;
            if (sn) sn.value = state.stepWait;
            if (pn) pn.value = state.pollMs;
            toast('已恢复默认');
        });

        // 方向反转 / 失败放弃
        const flipBtn = panelWrap.querySelector('.ad-flip');
        if (flipBtn) {
            flipBtn.addEventListener('click', () => {
                state.flipDirection = !state.flipDirection;
                store.set(KEYS.flipDirection, state.flipDirection);
                syncToggleUI();
                toast(state.flipDirection ? '方向已反转' : '方向已恢复');
            });
        }

        const giveupBtn = panelWrap.querySelector('.ad-giveup');
        if (giveupBtn) {
            giveupBtn.addEventListener('click', () => {
                state.giveUpOnFail = !state.giveUpOnFail;
                store.set(KEYS.giveUpOnFail, state.giveUpOnFail);
                syncToggleUI();
                toast(state.giveUpOnFail ? '失败后放弃' : '失败后一直重试');
            });
        }

        const pickBtn = panelWrap.querySelector('.ad-pick');
        if (pickBtn) {
            pickBtn.addEventListener('click', () => {
                state.pickEnabled = !state.pickEnabled;
                store.set(KEYS.pickEnabled, state.pickEnabled);
                syncToggleUI();
                toast(state.pickEnabled ? '右键选取已开启' : '右键选取已关闭');
            });
        }

        const scanBtn = panelWrap.querySelector('.ad-scanfull');
        if (scanBtn) {
            scanBtn.addEventListener('click', () => {
                state.scanFullPage = !state.scanFullPage;
                store.set(KEYS.scanFullPage, state.scanFullPage);
                syncToggleUI();
                toast(state.scanFullPage ? '扫描范围：整个可见页面' : '扫描范围：当前视频卡片');
            });
        }

        const ignoreBarBtn = panelWrap.querySelector('.ad-ignorebar');
        if (ignoreBarBtn) {
            ignoreBarBtn.addEventListener('click', () => {
                state.ignoreRightBar = !state.ignoreRightBar;
                store.set(KEYS.ignoreRightBar, state.ignoreRightBar);
                syncToggleUI();
                toast(state.ignoreRightBar ? '右侧互动栏已豁免' : '右侧互动栏参与判定');
            });
        }

        // 跳过延迟 / 冷却时长
        const delayNum = panelWrap.querySelector('.ad-delay-num');
        if (delayNum) {
            delayNum.addEventListener('change', () => {
                const v = clampNum(delayNum.value, 0, 600000, state.detectDelay);
                delayNum.value = v;
                state.detectDelay = v;
                store.set(KEYS.detectDelay, v);
            });
        }

        const coolNum = panelWrap.querySelector('.ad-cool-num');
        if (coolNum) {
            coolNum.addEventListener('change', () => {
                const v = clampNum(coolNum.value, 0, 600000, state.cooldown);
                coolNum.value = v;
                state.cooldown = v;
                store.set(KEYS.cooldown, v);
            });
        }

        const stepNum = panelWrap.querySelector('.ad-step-num');
        if (stepNum) {
            stepNum.addEventListener('change', () => {
                const v = clampNum(stepNum.value, 50, 600000, state.stepWait);
                stepNum.value = v;
                state.stepWait = v;
                store.set(KEYS.stepWait, v);
            });
        }

        const pollNum = panelWrap.querySelector('.ad-poll-num');
        if (pollNum) {
            pollNum.addEventListener('change', () => {
                const v = clampNum(pollNum.value, 50, 600000, state.pollMs);
                pollNum.value = v;
                state.pollMs = v;
                store.set(KEYS.pollMs, v);
            });
        }

        // 屏蔽词上限
        const kwLimitNum = panelWrap.querySelector('.ad-kwlimit-num');
        if (kwLimitNum) {
            kwLimitNum.addEventListener('change', () => {
                const v = clampNum(kwLimitNum.value, 1, 1000000, state.keywordLimit);
                kwLimitNum.value = v;
                state.keywordLimit = v;
                store.set(KEYS.keywordLimit, v);

                if (state.keywords.length > v) {
                    state.keywords = state.keywords.slice(0, v);
                    store.set(KEYS.keywords, state.keywords);
                    toast('关键词已截断到 ' + v + ' 个');
                }
                renderTags();
            });
        }

        // 豁免词上限
        const wlLimitNum = panelWrap.querySelector('.ad-wllimit-num');
        if (wlLimitNum) {
            wlLimitNum.addEventListener('change', () => {
                const v = clampNum(wlLimitNum.value, 1, 1000000, state.whitelistLimit);
                wlLimitNum.value = v;
                state.whitelistLimit = v;
                store.set(KEYS.whitelistLimit, v);

                if (state.whitelist.length > v) {
                    state.whitelist = state.whitelist.slice(0, v);
                    store.set(KEYS.whitelist, state.whitelist);
                    toast('豁免词已截断到 ' + v + ' 个');
                }
                renderWhitelist();
            });
        }

        // 三个独立开关：屏蔽标签 / 豁免标签 / 元素屏蔽
        const kwOnBtn = panelWrap.querySelector('.ad-kw-on');
        if (kwOnBtn) {
            kwOnBtn.addEventListener('click', () => {
                state.keywordEnabled = !state.keywordEnabled;
                store.set(KEYS.keywordEnabled, state.keywordEnabled);
                syncToggleUI();
                toast(state.keywordEnabled ? '屏蔽标签已开启' : '屏蔽标签已关闭');
                check();
            });
        }

        const wlOnBtn = panelWrap.querySelector('.ad-wl-on');
        if (wlOnBtn) {
            wlOnBtn.addEventListener('click', () => {
                state.whitelistEnabled = !state.whitelistEnabled;
                store.set(KEYS.whitelistEnabled, state.whitelistEnabled);
                syncToggleUI();
                toast(state.whitelistEnabled ? '豁免标签已开启' : '豁免标签已关闭');
                check();
            });
        }

        const elemOnBtn = panelWrap.querySelector('.ad-elem-on');
        if (elemOnBtn) {
            elemOnBtn.addEventListener('click', () => {
                state.elementEnabled = !state.elementEnabled;
                store.set(KEYS.elementEnabled, state.elementEnabled);
                syncToggleUI();
                toast(state.elementEnabled ? '元素屏蔽已开启' : '元素屏蔽已关闭');
                check();
            });
        }

        const adsOnBtn = panelWrap.querySelector('.ad-ads-on');
        if (adsOnBtn) {
            adsOnBtn.addEventListener('click', () => {
                state.adsEnabled = !state.adsEnabled;
                store.set(KEYS.adsEnabled, state.adsEnabled);
                syncToggleUI();
                toast(state.adsEnabled ? '广告屏蔽已开启' : '广告屏蔽已关闭');
                check();
            });
        }

        // 广告屏蔽页：内置判定逐项开关
        const bindAdFeat = (sel, key, label) => {
            const btn = panelWrap.querySelector(sel);
            if (!btn) return;
            btn.addEventListener('click', () => {
                state[key] = !state[key];
                store.set(KEYS[key], state[key]);
                syncToggleUI();
                toast(label + (state[key] ? ' 已开启' : ' 已关闭'));
                check();
            });
        };
        bindAdFeat('.ad-f-badge', 'adBadgeEnabled', '官方广告角标');
        bindAdFeat('.ad-f-anchor', 'shopAnchorEnabled', '购物锚点');
        bindAdFeat('.ad-f-shoptext', 'shopTextEnabled', '购物文本');
        bindAdFeat('.ad-f-samestyle', 'sameStyleEnabled', '视频同款');
        bindAdFeat('.ad-f-card', 'productCardEnabled', '商品卡片');
        bindAdFeat('.ad-f-adtext', 'adTextEnabled', '广告文字');

        // 广告文字：添加 / 搜索
        const adTextInput = panelWrap.querySelector('.ad-adtext-input');
        const adTextAdd = panelWrap.querySelector('.ad-adtext-add');

        const submitAdText = () => {
            if (!adTextInput) return;
            const raw = adTextInput.value.trim();
            if (!raw) return;

            const exists = state.adTexts.some(k => k.toLowerCase() === raw.toLowerCase());
            if (exists) {
                toast('广告文字已存在：' + raw);
                return;
            }
            if (state.adTexts.length >= state.adTextLimit) {
                toast('广告文字已达上限 ' + state.adTextLimit + ' 个');
                return;
            }

            state.adTexts = normalizeKeywords([raw].concat(state.adTexts), state.adTextLimit);
            store.set(KEYS.adTexts, state.adTexts);
            adTextInput.value = '';
            renderAdTexts();
            const atBox = getListBox('adtext');
            if (atBox) atBox.scrollTop = 0;
            toast('已添加广告文字：' + raw);
            check();
        };

        if (adTextAdd) adTextAdd.addEventListener('click', submitAdText);
        if (adTextInput) {
            adTextInput.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    e.stopPropagation();
                    submitAdText();
                }
            });
        }

        const adTextSearch = panelWrap.querySelector('.ad-adtext-search');
        if (adTextSearch) {
            adTextSearch.addEventListener('input', () => {
                adTextFilter = adTextSearch.value;
                syncSearchClear(adTextSearch);
                renderAdTexts();
            });
        }

        // 批量删除
        panelWrap.querySelectorAll('.ad-batch-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const key = btn.getAttribute('data-list');
                const st = batchState[key];
                st.active = !st.active;
                if (!st.active) st.selected.clear();
                syncBatchUI(key);
                rerenderList(key);
            });
        });

        panelWrap.querySelectorAll('.ad-batch-all').forEach(btn => {
            btn.addEventListener('click', () => {
                const bar = btn.closest('.ad-batch-bar');
                if (!bar) return;
                const key = bar.getAttribute('data-list');
                const st = batchState[key];
                getVisibleList(key).forEach(k => st.selected.add(k));

                // 直接给已渲染的标签打选中态，避免整表重渲染
                const box = getListBox(key);
                if (box) {
                    box.querySelectorAll('.ad-tag').forEach(tag => {
                        const label = tag.querySelector('span');
                        if (label && st.selected.has(label.textContent)) {
                            tag.classList.add('selected');
                        }
                    });
                }
                syncBatchUI(key);
            });
        });

        panelWrap.querySelectorAll('.ad-batch-del').forEach(btn => {
            btn.addEventListener('click', () => {
                const bar = btn.closest('.ad-batch-bar');
                if (!bar) return;
                deleteSelected(bar.getAttribute('data-list'));
            });
        });

        // 筛选：N 天未触发 / 次数 N 以下
        panelWrap.querySelectorAll('.ad-batch-bar').forEach(bar => {
            const key = bar.getAttribute('data-list');
            const dayInput = bar.querySelector('.ad-filter-days');
            const countInput = bar.querySelector('.ad-filter-count');

            const apply = () => {
                const f = listFilters[key];
                const prevDays = f.days;
                const prevCount = f.count;

                f.days = dayInput ? Math.max(0, parseInt(dayInput.value, 10) || 0) : 0;
                f.count = (countInput && countInput.value !== '')
                    ? Math.max(0, parseInt(countInput.value, 10) || 0)
                    : -1;

                // 筛选条件变化时清空已选：
                // 否则之前全选/勾选的标签会留在集合里，删除时连同筛选外的内容一起删掉
                if (prevDays !== f.days || prevCount !== f.count) {
                    batchState[key].selected.clear();
                }

                syncBatchUI(key);
                rerenderList(key, true);
            };

            // 用 input 而不是 change：输入时立即生效，不依赖失焦
            if (dayInput) {
                dayInput.addEventListener('input', apply);
                dayInput.addEventListener('change', apply);
            }
            if (countInput) {
                countInput.addEventListener('input', apply);
                countInput.addEventListener('change', apply);
            }
        });

        // 反选（日期与次数筛选共用）
        panelWrap.querySelectorAll('.ad-batch-invert').forEach(btn => {
            btn.addEventListener('click', () => {
                const bar = btn.closest('.ad-batch-bar');
                if (bar) invertSelection(bar.getAttribute('data-list'));
            });
        });

        // 跳过提示开关
        const skipToastBtn = panelWrap.querySelector('.ad-skiptoast');
        if (skipToastBtn) {
            skipToastBtn.addEventListener('click', () => {
                state.showSkipToast = !state.showSkipToast;
                store.set(KEYS.showSkipToast, state.showSkipToast);
                syncToggleUI();
                toast(state.showSkipToast ? '跳过时显示原因' : '跳过时不再提示');
            });
        }

        // 跳过时静音
        const muteSkipBtn = panelWrap.querySelector('.ad-muteskip');
        if (muteSkipBtn) {
            muteSkipBtn.addEventListener('click', () => {
                state.muteOnSkip = !state.muteOnSkip;
                store.set(KEYS.muteOnSkip, state.muteOnSkip);
                syncToggleUI();
                toast(state.muteOnSkip ? '跳过时静音已开启' : '跳过时静音已关闭');
            });
        }

        const muteDurNum = panelWrap.querySelector('.ad-mutedur-num');
        if (muteDurNum) {
            muteDurNum.addEventListener('change', () => {
                const v = clampNum(muteDurNum.value, 0, 5000, state.muteDuration);
                muteDurNum.value = v;
                state.muteDuration = v;
                store.set(KEYS.muteDuration, v);
                toast('静音时长已设为 ' + v + 'ms');
            });
        }

        // 跳过原因浮窗：时长与数量
        const toastDurNum = panelWrap.querySelector('.ad-toastdur-num');
        if (toastDurNum) {
            toastDurNum.addEventListener('change', () => {
                const v = clampNum(toastDurNum.value, 1000, 20000, state.toastDuration);
                toastDurNum.value = v;
                state.toastDuration = v;
                store.set(KEYS.toastDuration, v);
                toast('浮窗时长已设为 ' + v + 'ms');
            });
        }

        const toastMaxNum = panelWrap.querySelector('.ad-toastmax-num');
        if (toastMaxNum) {
            toastMaxNum.addEventListener('change', () => {
                const v = clampNum(toastMaxNum.value, 1, 8, state.toastMax);
                toastMaxNum.value = v;
                state.toastMax = v;
                store.set(KEYS.toastMax, v);
                toast('浮窗数量已设为 ' + v + ' 个');
            });
        }

        // 检测闪烁
        const hlEnableBtn = panelWrap.querySelector('.ad-hl-enable');
        if (hlEnableBtn) {
            hlEnableBtn.addEventListener('click', () => {
                state.highlightEnabled = !state.highlightEnabled;
                store.set(KEYS.highlightEnabled, state.highlightEnabled);
                syncToggleUI();
                toast(state.highlightEnabled ? '检测闪烁已开启' : '检测闪烁已关闭');
            });
        }

        const hlDurNum = panelWrap.querySelector('.ad-hl-duration');
        if (hlDurNum) {
            hlDurNum.addEventListener('change', () => {
                const v = clampNum(hlDurNum.value, 300, 5000, state.highlightDuration);
                hlDurNum.value = v;
                state.highlightDuration = v;
                store.set(KEYS.highlightDuration, v);
                toast('闪烁时长已设为 ' + v + 'ms');
            });
        }

        // 评分权重
        const weightFields = [
            ['.ad-w-blockword', 'blockWordWeight', -10000, 0],
            ['.ad-w-exemptword', 'exemptWordWeight', 0, 10000],
            ['.ad-w-blockel', 'blockElementWeight', -10000, 0],
            ['.ad-w-exemptel', 'exemptElementWeight', 0, 10000],
            ['.ad-w-ad', 'presetAdWeight', -10000, 0],
            ['.ad-w-live', 'presetLiveWeight', -10000, 0],
            ['.ad-w-threshold', 'passThreshold', -10000, 10000]
        ];

        weightFields.forEach(([sel, key, min, max]) => {
            const input = panelWrap.querySelector(sel);
            if (!input) return;

            input.addEventListener('change', () => {
                const v = clampNum(input.value, min, max, state[key]);
                input.value = v;
                state[key] = v;
                store.set(KEYS[key], v);
                toast('已更新权重：' + key + ' = ' + v);
                check();
            });
        });

        // 评分筛选按钮
        panelWrap.querySelectorAll('.ad-sf-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                scoreFilter = btn.getAttribute('data-f') || 'all';
                panelWrap.querySelectorAll('.ad-sf-btn').forEach(b => {
                    b.classList.toggle('active', b === btn);
                });
                renderTags();
            });
        });

        // 扫描模式
        const scanModeSel = panelWrap.querySelector('.ad-scanmode');
        if (scanModeSel) {
            scanModeSel.addEventListener('change', () => {
                const v = scanModeSel.value;
                state.scanMode = (v === 'whitelist' || v === 'append') ? v : 'card';
                store.set(KEYS.scanMode, state.scanMode);
                const label = scanModeSel.options[scanModeSel.selectedIndex].text;
                toast('扫描模式：' + label);
                check();
            });
        }

        // 快捷键标注设置
        const hotkeyEnableBtn = panelWrap.querySelector('.ad-hotkey-enable');
        if (hotkeyEnableBtn) {
            hotkeyEnableBtn.addEventListener('click', () => {
                state.hotkeyEnabled = !state.hotkeyEnabled;
                store.set(KEYS.hotkeyEnabled, state.hotkeyEnabled);
                syncToggleUI();
                toast(state.hotkeyEnabled ? '快捷键已开启' : '快捷键已关闭');
            });
        }

        const autoCaptureBtn = panelWrap.querySelector('.ad-autocapture');
        if (autoCaptureBtn) {
            autoCaptureBtn.addEventListener('click', () => {
                state.autoCapture = !state.autoCapture;
                store.set(KEYS.autoCapture, state.autoCapture);
                syncToggleUI();
                toast(state.autoCapture ? '自动收录话题已开启' : '自动收录话题已关闭');
            });
        }

        [
            ['.ad-like-delta', 'likeDelta', 1, 1000],
            ['.ad-dislike-delta', 'dislikeDelta', 1, 1000],
            ['.ad-cap-exempt', 'captureExemptScore', 0, 10000],
            ['.ad-cap-block', 'captureBlockScore', -10000, 0]
        ].forEach(([sel, key2, min, max]) => {
            const el = panelWrap.querySelector(sel);
            if (!el) return;

            el.addEventListener('change', () => {
                const v = clampNum(el.value, min, max, state[key2]);
                el.value = v;
                state[key2] = v;
                store.set(KEYS[key2], v);
                toast('已更新：' + key2 + ' = ' + v);
            });
        });

        // 屏蔽直播
        const blockLiveBtn = panelWrap.querySelector('.ad-blocklive');
        if (blockLiveBtn) {
            blockLiveBtn.addEventListener('click', () => {
                state.blockLive = !state.blockLive;
                store.set(KEYS.blockLive, state.blockLive);
                syncToggleUI();
                toast(state.blockLive ? '屏蔽直播已开启' : '屏蔽直播已关闭');
                check();
            });
        }

        // 无操作自动隐藏
        const autoHideBtn = panelWrap.querySelector('.ad-autohide');
        if (autoHideBtn) {
            autoHideBtn.addEventListener('click', () => {
                state.autoHideEnabled = !state.autoHideEnabled;
                store.set(KEYS.autoHideEnabled, state.autoHideEnabled);
                syncToggleUI();
                if (state.autoHideEnabled) resetAutoHide();
                else stopAutoHide();
                toast(state.autoHideEnabled ? '无操作自动隐藏已开启' : '无操作自动隐藏已关闭');
            });
        }

        const autoHideDelayNum = panelWrap.querySelector('.ad-autohide-delay');
        if (autoHideDelayNum) {
            autoHideDelayNum.addEventListener('change', () => {
                const v = clampNum(autoHideDelayNum.value, 2000, 600000, state.autoHideDelay);
                autoHideDelayNum.value = v;
                state.autoHideDelay = v;
                store.set(KEYS.autoHideDelay, v);
                resetAutoHide();
                toast('隐藏延迟已设为 ' + (v / 1000) + ' 秒');
            });
        }

        // 每分钟尝试上限
        const maxPerNum = panelWrap.querySelector('.ad-maxper-num');
        if (maxPerNum) {
            maxPerNum.addEventListener('change', () => {
                const v = clampNum(maxPerNum.value, 1, 10000, state.maxPerMinute);
                maxPerNum.value = v;
                state.maxPerMinute = v;
                store.set(KEYS.maxPerMinute, v);
            });
        }

        // 配置导出 / 导入
        const exportBtn = panelWrap.querySelector('.ad-export');
        if (exportBtn) exportBtn.addEventListener('click', exportConfig);

        const importBtn = panelWrap.querySelector('.ad-import');
        if (importBtn) importBtn.addEventListener('click', openImportDialog);

        // 日志视图切换：诊断 / 可读
        const logTabs = panelWrap.querySelectorAll('.ad-log-tab');
        logTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                logView = tab.getAttribute('data-logview') || 'diag';
                logTabs.forEach(t => t.classList.toggle('active', t === tab));
                renderLogs();
            });
        });

        // 日志：复制时一并附上诊断信息
        const logCopy = panelWrap.querySelector('.ad-log-copy');
        if (logCopy) {
            logCopy.addEventListener('click', () => {
                let text = '';
                try {
                    text = buildLogText();
                } catch (e) { /* ignore */ }

                try {
                    const diag = collectDiag();
                    text += '\n\n===== 诊断信息 =====\n' + JSON.stringify(diag, null, 2);
                } catch (e) { /* ignore */ }

                if (navigator.clipboard && navigator.clipboard.writeText) {
                    navigator.clipboard.writeText(text)
                        .then(() => toast('日志 + 诊断已复制'))
                        .catch(() => {
                            console.log(text);
                            toast('复制失败，已打印到控制台');
                        });
                } else {
                    console.log(text);
                    toast('已打印到控制台');
                }
            });
        }

        // 标记卡片：把候选卡片画在页面上，便于核对识别是否准确
        const debugCardBtn = panelWrap.querySelector('.ad-log-debugcard');
        if (debugCardBtn) {
            debugCardBtn.addEventListener('click', () => {
                if (panelOpen) closePanel();
                setTimeout(debugCards, 120);
            });
        }

        const logClear = panelWrap.querySelector('.ad-log-clear');
        if (logClear) {
            logClear.addEventListener('click', () => {
                if (logView === 'readable') readableLogs.length = 0;
                else logBuffer.length = 0;
                renderLogs();
                toast('已清空当前视图');
            });
        }

        // 总开关（面板标题右侧的胶囊开关）
        const headSwitch = panelWrap.querySelector('.ad-head-switch');
        if (headSwitch) {
            headSwitch.addEventListener('click', () => toggleEnabled());
        }

        // 面板创建后再套一次透明度（避免创建早于设置）
        applyOpacity(state.opacity);

        renderTags();
        renderWhitelist();
        renderElementRules();
        renderExemptElements();
        renderScanElements();
        renderAdTexts();
        renderLogs();
        updateStat();
        syncEnabledUI();
        syncToggleUI();

        applyPanelSize();
        bindPanelResize();
        applySubSize();
        bindSubDrag();
        bindSubResize();
    }

    function syncToggleUI() {
        const flip = panelWrap && panelWrap.querySelector('.ad-flip');
        const giveup = panelWrap && panelWrap.querySelector('.ad-giveup');
        const pick = panelWrap && panelWrap.querySelector('.ad-pick');
        const scan = panelWrap && panelWrap.querySelector('.ad-scanfull');
        const bar = panelWrap && panelWrap.querySelector('.ad-ignorebar');
        const skiptoast = panelWrap && panelWrap.querySelector('.ad-skiptoast');
        const muteSkip = panelWrap && panelWrap.querySelector('.ad-muteskip');
        const autoHide = panelWrap && panelWrap.querySelector('.ad-autohide');
        const blockLive = panelWrap && panelWrap.querySelector('.ad-blocklive');
        const hlEnable = panelWrap && panelWrap.querySelector('.ad-hl-enable');
        const hotkeyEnable = panelWrap && panelWrap.querySelector('.ad-hotkey-enable');
        const autoCapture = panelWrap && panelWrap.querySelector('.ad-autocapture');
        const kwOn = panelWrap && panelWrap.querySelector('.ad-kw-on');
        const wlOn = panelWrap && panelWrap.querySelector('.ad-wl-on');
        const elemOn = panelWrap && panelWrap.querySelector('.ad-elem-on');
        const adsOn = panelWrap && panelWrap.querySelector('.ad-ads-on');
        const adBadge = panelWrap && panelWrap.querySelector('.ad-f-badge');
        const adAnchor = panelWrap && panelWrap.querySelector('.ad-f-anchor');
        const adShopText = panelWrap && panelWrap.querySelector('.ad-f-shoptext');
        const adSameStyle = panelWrap && panelWrap.querySelector('.ad-f-samestyle');
        const adCard = panelWrap && panelWrap.querySelector('.ad-f-card');
        const adTextOn = panelWrap && panelWrap.querySelector('.ad-f-adtext');
        if (flip) flip.classList.toggle('on', !!state.flipDirection);
        if (giveup) giveup.classList.toggle('on', !!state.giveUpOnFail);
        if (pick) pick.classList.toggle('on', !!state.pickEnabled);
        if (scan) scan.classList.toggle('on', !!state.scanFullPage);
        if (bar) bar.classList.toggle('on', !!state.ignoreRightBar);
        if (skiptoast) skiptoast.classList.toggle('on', !!state.showSkipToast);
        if (muteSkip) muteSkip.classList.toggle('on', !!state.muteOnSkip);
        if (autoHide) autoHide.classList.toggle('on', !!state.autoHideEnabled);
        if (blockLive) blockLive.classList.toggle('on', !!state.blockLive);
        if (hlEnable) hlEnable.classList.toggle('on', !!state.highlightEnabled);
        if (hotkeyEnable) hotkeyEnable.classList.toggle('on', !!state.hotkeyEnabled);
        if (autoCapture) autoCapture.classList.toggle('on', !!state.autoCapture);
        if (kwOn) kwOn.classList.toggle('on', !!state.keywordEnabled);
        if (wlOn) wlOn.classList.toggle('on', !!state.whitelistEnabled);
        if (elemOn) elemOn.classList.toggle('on', !!state.elementEnabled);
        if (adsOn) adsOn.classList.toggle('on', !!state.adsEnabled);
        if (adBadge) adBadge.classList.toggle('on', !!state.adBadgeEnabled);
        if (adAnchor) adAnchor.classList.toggle('on', !!state.shopAnchorEnabled);
        if (adShopText) adShopText.classList.toggle('on', !!state.shopTextEnabled);
        if (adSameStyle) adSameStyle.classList.toggle('on', !!state.sameStyleEnabled);
        if (adCard) adCard.classList.toggle('on', !!state.productCardEnabled);
        if (adTextOn) adTextOn.classList.toggle('on', !!state.adTextEnabled);

        syncPageDim();
        updateEntryCounts();
    }

    // 刷新二级层入口上的数量
    function updateEntryCounts() {
        if (!panelWrap) return;
        const set = (key, val) => {
            const el = panelWrap.querySelector('.ad-entry-count[data-count="' + key + '"]');
            if (el) el.textContent = val;
        };
        set('kw', state.keywords.length);
        set('wl', state.whitelist.length);
        set('elem', state.elementRules.length);
        set('adtext', state.adTexts.length);
    }

    // 开关关闭时把对应页面调暗，提示当前不参与判定
    function syncPageDim() {
        if (!panelWrap) return;
        [
            ['tags', state.keywordEnabled],
            ['whitelist', state.whitelistEnabled],
            ['elements', state.elementEnabled],
            ['ads', state.adsEnabled]
        ].forEach(([name, on]) => {
            const el = panelWrap.querySelector('.ad-page[data-page="' + name + '"]');
            if (el) el.classList.toggle('off', !on);
        });
    }

    // 元素规则的合并匹配器：selector 合成一条，文本走 Map
    function rebuildElementMatchers() {
        const sels = [];
        const seen = new Set();
        textRuleMap = new Map();

        for (const rule of state.elementRules) {
            if (rule.selector && !seen.has(rule.selector)) {
                seen.add(rule.selector);
                sels.push(rule.selector);
            }
            if (rule.text) {
                textRuleMap.set(normText(rule.text), rule);
            }
        }

        mergedSelector = sels.join(',');
    }

    function renderElementRules() {
        const box = panelWrap && panelWrap.querySelector('.ad-elements');
        if (!box) return;

        const countEl = panelWrap.querySelector('.ad-elem-count');
        if (countEl) countEl.textContent = state.elementRules.length;

        rebuildElementMatchers();

        box.innerHTML = '';

        if (!state.elementRules.length) {
            const empty = document.createElement('div');
            empty.className = 'ad-empty';
            empty.textContent = '暂无元素规则';
            box.appendChild(empty);
            return;
        }

        state.elementRules.forEach(rule => {
            const row = document.createElement('div');
            row.className = 'ad-elem-item';

            const label = document.createElement('span');
            label.className = 'ad-elem-label';
            label.textContent = rule.label || rule.selector || rule.text || '';
            label.title = label.textContent;

            const del = document.createElement('i');
            del.textContent = '×';
            del.title = '删除';
            del.addEventListener('click', () => {
                state.elementRules = state.elementRules.filter(r => r.id !== rule.id);
                store.set(KEYS.elementRules, state.elementRules);
                renderElementRules();
                toast('已移除元素规则');
            });

            row.appendChild(label);
            row.appendChild(del);
            box.appendChild(row);
        });

        updateEntryCounts();
    }

    // ---------- 右键选取元素 ----------
    let pickMenuEl = null;

    function onPickOutside(ev) {
        if (pickMenuEl && pickMenuEl.contains(ev.target)) return;
        closePickMenu();
    }

    function closePickMenu() {
        document.removeEventListener('pointerdown', onPickOutside, true);
        if (pickMenuEl) {
            pickMenuEl.remove();
            pickMenuEl = null;
        }
    }

    // 扫描元素：其内部文字参与检测
    function addScanElement(el) {
        const rule = buildElementRule(el);
        if (!rule || !rule.selector) {
            toast('无法识别该元素');
            return;
        }

        const sel = rule.selector;
        if ((state.scanElements || []).includes(sel)) {
            toast('该元素已在扫描列表');
            return;
        }

        state.scanElements = (state.scanElements || []).concat([sel]).slice(-200);
        store.set(KEYS.scanElements, state.scanElements);

        // 自动切到「卡片 + 扫描元素」，否则新增的扫描元素不生效
        if (state.scanMode === 'card') {
            state.scanMode = 'append';
            store.set(KEYS.scanMode, 'append');
        }

        renderScanElements();
        syncSettingInputs();
        toast('已加入扫描：' + rule.label + '（扫描模式已切为 卡片+扫描元素）');
    }

    function renderScanElements() {
        const box = panelWrap && panelWrap.querySelector('.ad-scan-els');
        if (!box) return;

        const countEl = panelWrap.querySelector('.ad-scan-count');
        if (countEl) countEl.textContent = (state.scanElements || []).length;

        box.innerHTML = '';
        const list = state.scanElements || [];

        if (!list.length) {
            const empty = document.createElement('div');
            empty.className = 'ad-empty';
            empty.textContent = '暂无扫描元素（右键元素 → 扫描此元素）';
            box.appendChild(empty);
            return;
        }

        list.forEach(sel => {
            const item = document.createElement('div');
            item.className = 'ad-elem-item';

            const label = document.createElement('span');
            label.className = 'ad-elem-label';
            label.textContent = sel;
            label.title = sel;

            const del = document.createElement('i');
            del.textContent = '×';
            del.title = '删除';
            del.addEventListener('click', () => {
                state.scanElements = (state.scanElements || []).filter(s => s !== sel);
                store.set(KEYS.scanElements, state.scanElements);
                renderScanElements();
                toast('已移除扫描元素');
            });

            item.appendChild(label);
            item.appendChild(del);
            box.appendChild(item);
        });
    }

    function addExemptElement(el) {        const rule = buildElementRule(el);
        if (!rule || !rule.selector) {
            toast('无法识别该元素');
            return;
        }

        const sel = rule.selector;
        if ((state.exemptSelectors || []).includes(sel)) {
            toast('该元素已在豁免列表');
            return;
        }

        state.exemptSelectors = (state.exemptSelectors || []).concat([sel]).slice(-500);
        store.set(KEYS.exemptSelectors, state.exemptSelectors);
        renderExemptElements();
        toast('已豁免该元素（不参与检测）：' + rule.label);
    }

    function renderExemptElements() {
        const box = panelWrap && panelWrap.querySelector('.ad-exempt-els');
        if (!box) return;

        const countEl = panelWrap.querySelector('.ad-exempt-count');
        if (countEl) countEl.textContent = (state.exemptSelectors || []).length;

        box.innerHTML = '';
        const list = state.exemptSelectors || [];

        if (!list.length) {
            const empty = document.createElement('div');
            empty.className = 'ad-empty';
            empty.textContent = '暂无豁免元素（在页面上右键 → 豁免此元素）';
            box.appendChild(empty);
            return;
        }

        list.forEach(sel => {
            const item = document.createElement('div');
            item.className = 'ad-elem-item';

            const label = document.createElement('span');
            label.className = 'ad-elem-label';
            label.textContent = sel;
            label.title = sel;

            const del = document.createElement('i');
            del.textContent = '×';
            del.title = '删除';
            del.addEventListener('click', () => {
                state.exemptSelectors = (state.exemptSelectors || []).filter(s => s !== sel);
                store.set(KEYS.exemptSelectors, state.exemptSelectors);
                renderExemptElements();
                toast('已移除豁免元素');
            });

            item.appendChild(label);
            item.appendChild(del);
            box.appendChild(item);
        });
    }

    function showPickMenu(e) {
        closePickMenu();

        pickMenuEl = document.createElement('div');
        pickMenuEl.className = 'ad-pick-menu';
        pickMenuEl.innerHTML = `
            <div class="ad-pick-title">屏蔽 / 豁免</div>
            <div class="ad-pick-item" data-act="keyword">屏蔽此标签文字</div>
            <div class="ad-pick-item" data-act="exempt">豁免此标签文字</div>
            <div class="ad-pick-item" data-act="adtext">广告标签屏蔽</div>
            <div class="ad-pick-item" data-act="block">屏蔽此元素</div>
            <div class="ad-pick-item" data-act="exemptEl">豁免此元素（不参与检测）</div>
            <div class="ad-pick-item" data-act="scanEl">扫描此元素（文字参与检测）</div>
            <div class="ad-pick-item" data-act="cancel">取消</div>
        `;
        pickMenuEl.style.left = Math.min(e.clientX, window.innerWidth - 176) + 'px';
        pickMenuEl.style.top = Math.min(e.clientY, window.innerHeight - 210) + 'px';
        document.body.appendChild(pickMenuEl);

        const target = e.target;

        pickMenuEl.querySelectorAll('.ad-pick-item').forEach(item => {
            item.addEventListener('click', (ev) => {
                ev.stopPropagation();
                ev.preventDefault();
                const act = item.getAttribute('data-act');
                if (act === 'keyword') addKeywordFromElement(target, 'block');
                else if (act === 'exempt') addKeywordFromElement(target, 'exempt');
                else if (act === 'adtext') addKeywordFromElement(target, 'adtext');
                else if (act === 'block') addElementRule(target);
                else if (act === 'exemptEl') addExemptElement(target);
                else if (act === 'scanEl') addScanElement(target);
                closePickMenu();
            });
        });

        setTimeout(() => {
            document.addEventListener('pointerdown', onPickOutside, true);
        }, 80);
    }

    function bindPickMenu() {
        document.addEventListener('contextmenu', (e) => {
            if (!state.pickEnabled) return;
            if (panelWrap && panelWrap.contains(e.target)) return;
            if (pickMenuEl && pickMenuEl.contains(e.target)) return;
            e.preventDefault();
            showPickMenu(e);
        }, true);
    }

    // 从可读日志跳到对应页面，并定位到那条记录对应的标签
    function openLogTarget(tab, record) {
        if (!panelWrap) return;

        switchTab(tab);

        const kw = extractTagFromReason(record.reason);
        if (!kw) return;

        // 等子窗口渲染完成后再定位
        setTimeout(() => {
            if (!panelWrap) return;
            if (tab === 'tags') locateTag('ad-tags', kw);
            else if (tab === 'whitelist') locateTag('ad-wl-tags', kw);
            else if (tab === 'ads') locateTag('ad-adtext-tags', kw);
            else if (tab === 'elements') locateElementRule(kw);
        }, 180);
    }

    // 定位元素规则并高亮
    function locateElementRule(kw) {
        const box = panelWrap && panelWrap.querySelector('.ad-elements');
        if (!box) return;

        const target = kw.toLowerCase();
        const items = box.querySelectorAll('.ad-elem-item');
        for (const item of items) {
            const label = item.querySelector('.ad-elem-label');
            if (!label) continue;
            if (!label.textContent.toLowerCase().includes(target)) continue;

            const top = item.offsetTop - box.offsetTop;
            box.scrollTop = Math.max(0, top - 20);

            item.classList.add('flash');
            setTimeout(() => item.classList.remove('flash'), 1400);
            return;
        }
    }

    function renderLogs() {
        const box = panelWrap && panelWrap.querySelector('.ad-logs');
        if (!box) return;

        box.innerHTML = '';

        // 可读视图：只显示 时间 + 动作 + 原因 + 作品
        if (logView === 'readable') {
            if (!readableLogs.length) {
                box.innerHTML = '<div class="ad-empty">暂无跳过记录</div>';
                return;
            }

            const frag = document.createDocumentFragment();
            readableLogs.slice(-120).slice().reverse().forEach(r => {
                const line = document.createElement('div');
                line.className = 'ad-log-line readable';

                const t = document.createElement('span');
                t.className = 'ad-log-t';
                t.textContent = r.time;

                line.appendChild(t);
                line.appendChild(document.createTextNode(
                    r.action + '  ' + r.reason + (r.vid ? '  →  ' + r.vid : '')
                ));

                // 可点击跳到对应的标签 / 元素页，并定位到具体标签
                const tab = readableTabFor(r.kind);
                if (tab) {
                    const tabName = SUB_TITLES[tab] || tab;
                    line.classList.add('nav');
                    line.title = '点击跳转到「' + tabName + '」并定位该标签';
                    line.addEventListener('click', () => openLogTarget(tab, r));
                }

                frag.appendChild(line);
            });
            box.appendChild(frag);
            return;
        }

        // 诊断视图
        if (!logBuffer.length) {
            box.innerHTML = '<div class="ad-empty">暂无诊断日志</div>';
            return;
        }

        const frag = document.createDocumentFragment();
        logBuffer.slice(-120).slice().reverse().forEach(l => {
            const line = document.createElement('div');
            line.className = 'ad-log-line' + (l.level === 'warn' ? ' warn' : '');

            const t = document.createElement('span');
            t.className = 'ad-log-t';
            t.textContent = l.t;

            line.appendChild(t);
            line.appendChild(document.createTextNode(l.msg));
            frag.appendChild(line);
        });

        box.innerHTML = '';
        box.appendChild(frag);
    }

    function buildLogText() {
        if (logView === 'readable') return buildReadableLogText();

        const ver = (function () {
            try {
                if (typeof GM_info === 'object' && GM_info && GM_info.script) return GM_info.script.version;
            } catch (e) { /* ignore */ }
            return '3.6.0';
        })();

        const head = [
            '抖音广告过滤 ' + ver,
            'URL: ' + location.href,
            '时间: ' + new Date().toLocaleString('zh-CN'),
            '状态: ' + (state.enabled ? '运行中' : '已暂停'),
            '方向: ' + (currentDirection() > 0 ? '向下' : '向上')
                + ' | 反转: ' + (state.flipDirection ? '开' : '关')
                + ' | nextArrowDir: ' + state.nextArrowDir,
            '设置: 延迟 ' + state.detectDelay + ' / 冷却 ' + state.cooldown
                + ' / 单步 ' + state.stepWait + ' / 扫描 ' + state.pollMs
                + ' / 每分钟上限 ' + state.maxPerMinute,
            '关键词: ' + (state.keywords.join('、') || '无'),
            '豁免词: ' + (state.whitelist.join('、') || '无'),
            '元素规则: ' + state.elementRules.length + ' 条',
            '扫描范围: ' + (state.scanFullPage ? '整页（含相邻卡片）' : '当前卡片（占视口最大）')
                + ' | 右侧互动栏: ' + (state.ignoreRightBar ? '豁免' : '参与'),
            '已跳过: ' + totalSkipped,
            '--- 日志 ---'
        ];

        return head.concat(logBuffer.map(l => l.t + '  ' + l.msg)).join('\n');
    }

    function buildReadableLogText() {
        const head = [
            '跳过记录（可读）',
            '时间: ' + new Date().toLocaleString('zh-CN'),
            '共 ' + readableLogs.length + ' 条',
            '---'
        ];
        const body = readableLogs.map(r =>
            r.time + '  ' + r.action + '  ' + r.reason + (r.vid ? '  →  ' + r.vid : ''));
        return head.concat(body).join('\n');
    }

    /* ---------- 配置导入导出 ---------- */
    function buildExportData() {
        return {
            app: 'douyin-ad-filter',
            version: (function () {
                try {
                    if (typeof GM_info === 'object' && GM_info && GM_info.script) return GM_info.script.version;
                } catch (e) { /* ignore */ }
                return '6.0.0';
            })(),
            exportedAt: new Date().toISOString(),
            data: {
                keywords: state.keywords.slice(),
                keywordLimit: state.keywordLimit,
                whitelist: state.whitelist.slice(),
                elementRules: state.elementRules.slice(),
                exemptSelectors: (state.exemptSelectors || []).slice(),
                scanElements: (state.scanElements || []).slice(),
                scoreWeights: {
                    blockWord: state.blockWordWeight,
                    exemptWord: state.exemptWordWeight,
                    blockElement: state.blockElementWeight,
                    exemptElement: state.exemptElementWeight,
                    presetAd: state.presetAdWeight,
                    presetLive: state.presetLiveWeight,
                    threshold: state.passThreshold
                },
                scanMode: state.scanMode,
                adTexts: state.adTexts.slice(),
                adTextLimit: state.adTextLimit,
                whitelistLimit: state.whitelistLimit,
                maxPerMinute: state.maxPerMinute,
                panelWidth: state.panelW,
                panelHeight: state.panelH,
                settings: {
                    detectDelay: state.detectDelay,
                    cooldown: state.cooldown,
                    stepWait: state.stepWait,
                    pollMs: state.pollMs,
                    size: state.size,
                    opacity: state.opacity
                },
                options: {
                    flipDirection: !!state.flipDirection,
                    giveUpOnFail: !!state.giveUpOnFail,
                    pickEnabled: !!state.pickEnabled,
                    scanFullPage: !!state.scanFullPage,
                    ignoreRightBar: !!state.ignoreRightBar,
                    nextArrowDir: state.nextArrowDir,
                    showSkipToast: !!state.showSkipToast,
                    muteOnSkip: !!state.muteOnSkip,
                    muteDuration: state.muteDuration,
                    toastDuration: state.toastDuration,
                    toastMax: state.toastMax,
                    highlightEnabled: !!state.highlightEnabled,
                    highlightDuration: state.highlightDuration,
                    exemptNotOverrideAds: !!state.exemptNotOverrideAds,
                    exemptBloggerAds: !!state.exemptBloggerAds,
                    superExemptEnabled: !!state.superExemptEnabled,
                    autoHideEnabled: !!state.autoHideEnabled,
                    autoHideDelay: state.autoHideDelay,
                    keywordEnabled: !!state.keywordEnabled,
                    whitelistEnabled: !!state.whitelistEnabled,
                    elementEnabled: !!state.elementEnabled,
                    adsEnabled: !!state.adsEnabled,
                    blockLive: !!state.blockLive,
                    adBadgeEnabled: !!state.adBadgeEnabled,
                    shopAnchorEnabled: !!state.shopAnchorEnabled,
                    shopTextEnabled: !!state.shopTextEnabled,
                    sameStyleEnabled: !!state.sameStyleEnabled,
                    productCardEnabled: !!state.productCardEnabled,
                    adTextEnabled: !!state.adTextEnabled
                }
            }
        };
    }

    function exportConfig() {
        const text = JSON.stringify(buildExportData(), null, 2);

        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).catch(() => { /* ignore */ });
        }

        try {
            const blob = new Blob([text], { type: 'application/json' });
            const a = document.createElement('a');
            a.href = URL.createObjectURL(blob);
            a.download = 'douyin-ad-filter-config.json';
            document.body.appendChild(a);
            a.click();
            a.remove();
            setTimeout(() => URL.revokeObjectURL(a.href), 10000);
        } catch (e) { /* ignore */ }

        toast('配置已导出（已复制并下载 json）');
    }

    function applyImportData(obj) {
        if (!obj || obj.app !== 'douyin-ad-filter' || !obj.data) return '不是有效的配置文件';

        const d = obj.data;

        if (typeof d.keywordLimit === 'number') {
            state.keywordLimit = clampNum(d.keywordLimit, 1, 1000000, state.keywordLimit);
            store.set(KEYS.keywordLimit, state.keywordLimit);
        }
        if (typeof d.whitelistLimit === 'number') {
            state.whitelistLimit = clampNum(d.whitelistLimit, 1, 1000000, state.whitelistLimit);
            store.set(KEYS.whitelistLimit, state.whitelistLimit);
        }
        if (typeof d.maxPerMinute === 'number') {
            state.maxPerMinute = clampNum(d.maxPerMinute, 1, 10000, state.maxPerMinute);
            store.set(KEYS.maxPerMinute, state.maxPerMinute);
        }
        if (Array.isArray(d.keywords)) {
            state.keywords = normalizeKeywords(d.keywords, state.keywordLimit);
            store.set(KEYS.keywords, state.keywords);
        }
        if (Array.isArray(d.whitelist)) {
            state.whitelist = normalizeKeywords(d.whitelist, state.whitelistLimit);
            store.set(KEYS.whitelist, state.whitelist);
        }
        if (Array.isArray(d.elementRules)) {
            state.elementRules = normalizeRules(d.elementRules);
            store.set(KEYS.elementRules, state.elementRules);
        }
        if (Array.isArray(d.exemptSelectors)) {
            state.exemptSelectors = d.exemptSelectors
                .filter(v => typeof v === 'string' && v.trim())
                .map(v => v.trim())
                .slice(-500);
            store.set(KEYS.exemptSelectors, state.exemptSelectors);
        }
        if (Array.isArray(d.scanElements)) {
            state.scanElements = d.scanElements
                .filter(v => typeof v === 'string' && v.trim())
                .map(v => v.trim())
                .slice(-200);
            store.set(KEYS.scanElements, state.scanElements);
        }
        if (d.scanMode === 'card' || d.scanMode === 'whitelist' || d.scanMode === 'append') {
            state.scanMode = d.scanMode;
            store.set(KEYS.scanMode, state.scanMode);
        }
        if (d.scoreWeights && typeof d.scoreWeights === 'object') {            const w = d.scoreWeights;
            const apply = (key, storeKey, min, max) => {
                if (typeof w[key] === 'number') {
                    state[storeKey] = clampNum(w[key], min, max, state[storeKey]);
                    store.set(KEYS[storeKey], state[storeKey]);
                }
            };
            apply('blockWord', 'blockWordWeight', -10000, 0);
            apply('exemptWord', 'exemptWordWeight', 0, 10000);
            apply('blockElement', 'blockElementWeight', -10000, 0);
            apply('exemptElement', 'exemptElementWeight', 0, 10000);
            apply('presetAd', 'presetAdWeight', -10000, 0);
            apply('presetLive', 'presetLiveWeight', -10000, 0);
            apply('threshold', 'passThreshold', -10000, 10000);
        }
        // 单词级权重（可选）：{ "老师": -30 }
        if (d.blockWordWeights && typeof d.blockWordWeights === 'object' && !Array.isArray(d.blockWordWeights)) {
            const m = {};
            Object.keys(d.blockWordWeights).forEach(k => {
                const v = d.blockWordWeights[k];
                if (typeof v === 'number' && isFinite(v)) m[k] = Math.min(0, v);
            });
            state.blockWordWeights = m;
            store.set(KEYS.blockWordWeights, m);
        }
        if (d.exemptWordWeights && typeof d.exemptWordWeights === 'object' && !Array.isArray(d.exemptWordWeights)) {
            const m = {};
            Object.keys(d.exemptWordWeights).forEach(k => {
                const v = d.exemptWordWeights[k];
                if (typeof v === 'number' && isFinite(v)) m[k] = Math.max(0, v);
            });
            state.exemptWordWeights = m;
            store.set(KEYS.exemptWordWeights, m);
        }
        if (typeof d.adTextLimit === 'number') {
            state.adTextLimit = clampNum(d.adTextLimit, 1, 1000000, state.adTextLimit);
            store.set(KEYS.adTextLimit, state.adTextLimit);
        }
        if (Array.isArray(d.adTexts)) {
            state.adTexts = normalizeKeywords(d.adTexts, state.adTextLimit);
            store.set(KEYS.adTexts, state.adTexts);
        }
        if (typeof d.panelWidth === 'number') {
            state.panelW = clampNum(d.panelWidth, 200, 1200, state.panelW);
            store.set(KEYS.panelW, state.panelW);
        }
        if (typeof d.panelHeight === 'number') {
            state.panelH = clampNum(d.panelHeight, 0, 4000, state.panelH);
            store.set(KEYS.panelH, state.panelH);
        }

        const s = d.settings || {};
        if (typeof s.detectDelay === 'number') { state.detectDelay = clampNum(s.detectDelay, 0, 600000, state.detectDelay); store.set(KEYS.detectDelay, state.detectDelay); }
        if (typeof s.cooldown === 'number') { state.cooldown = clampNum(s.cooldown, 0, 600000, state.cooldown); store.set(KEYS.cooldown, state.cooldown); }
        if (typeof s.stepWait === 'number') { state.stepWait = clampNum(s.stepWait, 50, 600000, state.stepWait); store.set(KEYS.stepWait, state.stepWait); }
        if (typeof s.pollMs === 'number') { state.pollMs = clampNum(s.pollMs, 50, 600000, state.pollMs); store.set(KEYS.pollMs, state.pollMs); }
        if (typeof s.size === 'number') { state.size = clampNum(s.size, LIMIT.sizeMin, LIMIT.sizeMax, state.size); store.set(KEYS.size, state.size); }
        if (typeof s.opacity === 'number') { state.opacity = clampNum(s.opacity, LIMIT.opacityMin, LIMIT.opacityMax, state.opacity); store.set(KEYS.opacity, state.opacity); }

        const o = d.options || {};
        if (typeof o.flipDirection === 'boolean') { state.flipDirection = o.flipDirection; store.set(KEYS.flipDirection, state.flipDirection); }
        if (typeof o.giveUpOnFail === 'boolean') { state.giveUpOnFail = o.giveUpOnFail; store.set(KEYS.giveUpOnFail, state.giveUpOnFail); }
        if (typeof o.pickEnabled === 'boolean') { state.pickEnabled = o.pickEnabled; store.set(KEYS.pickEnabled, state.pickEnabled); }
        if (typeof o.scanFullPage === 'boolean') { state.scanFullPage = o.scanFullPage; store.set(KEYS.scanFullPage, state.scanFullPage); }
        if (typeof o.ignoreRightBar === 'boolean') { state.ignoreRightBar = o.ignoreRightBar; store.set(KEYS.ignoreRightBar, state.ignoreRightBar); }
        if (typeof o.showSkipToast === 'boolean') { state.showSkipToast = o.showSkipToast; store.set(KEYS.showSkipToast, state.showSkipToast); }
        if (typeof o.muteOnSkip === 'boolean') { state.muteOnSkip = o.muteOnSkip; store.set(KEYS.muteOnSkip, state.muteOnSkip); }
        if (typeof o.muteDuration === 'number') { state.muteDuration = clampNum(o.muteDuration, 0, 5000, state.muteDuration); store.set(KEYS.muteDuration, state.muteDuration); }
        if (typeof o.toastDuration === 'number') { state.toastDuration = clampNum(o.toastDuration, 1000, 20000, state.toastDuration); store.set(KEYS.toastDuration, state.toastDuration); }
        if (typeof o.toastMax === 'number') { state.toastMax = clampNum(o.toastMax, 1, 8, state.toastMax); store.set(KEYS.toastMax, state.toastMax); }
        if (typeof o.highlightEnabled === 'boolean') { state.highlightEnabled = o.highlightEnabled; store.set(KEYS.highlightEnabled, state.highlightEnabled); }
        if (typeof o.highlightDuration === 'number') { state.highlightDuration = clampNum(o.highlightDuration, 300, 5000, state.highlightDuration); store.set(KEYS.highlightDuration, state.highlightDuration); }
        if (typeof o.exemptNotOverrideAds === 'boolean') { state.exemptNotOverrideAds = o.exemptNotOverrideAds; store.set(KEYS.exemptNotOverrideAds, state.exemptNotOverrideAds); }
        if (typeof o.exemptBloggerAds === 'boolean') { state.exemptBloggerAds = o.exemptBloggerAds; store.set(KEYS.exemptBloggerAds, state.exemptBloggerAds); }
        if (typeof o.superExemptEnabled === 'boolean') { state.superExemptEnabled = o.superExemptEnabled; store.set(KEYS.superExemptEnabled, state.superExemptEnabled); }
        if (Array.isArray(o.superWhitelist)) {
            state.superWhitelist = o.superWhitelist.filter(v => typeof v === 'string' && v.trim()).map(v => v.trim());
            store.set(KEYS.superWhitelist, state.superWhitelist);
        }
        if (typeof o.keywordEnabled === 'boolean') { state.keywordEnabled = o.keywordEnabled; store.set(KEYS.keywordEnabled, state.keywordEnabled); }
        if (typeof o.whitelistEnabled === 'boolean') { state.whitelistEnabled = o.whitelistEnabled; store.set(KEYS.whitelistEnabled, state.whitelistEnabled); }
        if (typeof o.elementEnabled === 'boolean') { state.elementEnabled = o.elementEnabled; store.set(KEYS.elementEnabled, state.elementEnabled); }
        if (typeof o.adsEnabled === 'boolean') { state.adsEnabled = o.adsEnabled; store.set(KEYS.adsEnabled, state.adsEnabled); }
        if (typeof o.blockLive === 'boolean') { state.blockLive = o.blockLive; store.set(KEYS.blockLive, state.blockLive); }
        if (typeof o.adBadgeEnabled === 'boolean') { state.adBadgeEnabled = o.adBadgeEnabled; store.set(KEYS.adBadgeEnabled, state.adBadgeEnabled); }
        if (typeof o.shopAnchorEnabled === 'boolean') { state.shopAnchorEnabled = o.shopAnchorEnabled; store.set(KEYS.shopAnchorEnabled, state.shopAnchorEnabled); }
        if (typeof o.shopTextEnabled === 'boolean') { state.shopTextEnabled = o.shopTextEnabled; store.set(KEYS.shopTextEnabled, state.shopTextEnabled); }
        if (typeof o.sameStyleEnabled === 'boolean') { state.sameStyleEnabled = o.sameStyleEnabled; store.set(KEYS.sameStyleEnabled, state.sameStyleEnabled); }
        if (typeof o.productCardEnabled === 'boolean') { state.productCardEnabled = o.productCardEnabled; store.set(KEYS.productCardEnabled, state.productCardEnabled); }
        if (typeof o.adTextEnabled === 'boolean') { state.adTextEnabled = o.adTextEnabled; store.set(KEYS.adTextEnabled, state.adTextEnabled); }
        if (o.nextArrowDir === 1 || o.nextArrowDir === -1 || o.nextArrowDir === 0) {
            state.nextArrowDir = o.nextArrowDir;
            store.set(KEYS.nextArrowDir, state.nextArrowDir);
        }

        applySize(state.size);
        applyOpacity(state.opacity);
        applyPanelSize();
        renderTags();
        renderWhitelist();
        renderElementRules();
        syncToggleUI();
        syncSettingInputs();
        return '';
    }

    function syncSettingInputs() {
        if (!panelWrap) return;
        const set = (sel, val) => {
            const el = panelWrap.querySelector(sel);
            if (el) el.value = val;
        };
        set('.ad-size-num', state.size);
        set('.ad-size-range', state.size);
        set('.ad-op-num', state.opacity);
        set('.ad-op-range', state.opacity);
        set('.ad-delay-num', state.detectDelay);
        set('.ad-cool-num', state.cooldown);
        set('.ad-step-num', state.stepWait);
        set('.ad-poll-num', state.pollMs);
        set('.ad-kwlimit-num', state.keywordLimit);
        set('.ad-wllimit-num', state.whitelistLimit);
        set('.ad-maxper-num', state.maxPerMinute);
        set('.ad-autohide-delay', state.autoHideDelay);
        set('.ad-mutedur-num', state.muteDuration);

        // 评分权重与扫描模式
        set('.ad-w-blockword', state.blockWordWeight);
        set('.ad-w-exemptword', state.exemptWordWeight);
        set('.ad-like-delta', state.likeDelta);
        set('.ad-dislike-delta', state.dislikeDelta);
        set('.ad-cap-exempt', state.captureExemptScore);
        set('.ad-cap-block', state.captureBlockScore);
        set('.ad-kw-block-score', state.blockScoreMemory);
        set('.ad-kw-exempt-score', state.exemptScoreMemory);
        set('.ad-w-blockel', state.blockElementWeight);
        set('.ad-w-exemptel', state.exemptElementWeight);
        set('.ad-w-ad', state.presetAdWeight);
        set('.ad-w-live', state.presetLiveWeight);
        set('.ad-w-threshold', state.passThreshold);
        set('.ad-scanmode', state.scanMode);
        set('.ad-toastdur-num', state.toastDuration);
        set('.ad-toastmax-num', state.toastMax);
        set('.ad-hl-duration', state.highlightDuration);
    }

    function closeImportDialog() {
        const el = document.getElementById('ad-import-mask');
        if (el) el.remove();
    }

    function openImportDialog() {
        closeImportDialog();

        const mask = document.createElement('div');
        mask.id = 'ad-import-mask';
        mask.innerHTML = `
            <div class="ad-import-box">
                <div class="ad-import-head">导入配置</div>
                <textarea class="ad-import-text" placeholder="粘贴导出的 JSON 内容"></textarea>
                <div class="ad-import-actions">
                    <button class="ad-import-cancel" type="button">取消</button>
                    <button class="ad-import-ok" type="button">导入</button>
                </div>
            </div>
        `;
        document.body.appendChild(mask);

        const ta = mask.querySelector('.ad-import-text');

        mask.querySelector('.ad-import-ok').addEventListener('click', () => {
            let obj = null;
            try {
                obj = JSON.parse(ta.value.trim());
            } catch (e) {
                obj = null;
            }

            const err = applyImportData(obj);
            if (err) {
                toast(err);
                return;
            }

            closeImportDialog();
            toast('配置已导入');
        });

        mask.querySelector('.ad-import-cancel').addEventListener('click', closeImportDialog);
        mask.addEventListener('click', (e) => {
            if (e.target === mask) closeImportDialog();
        });

        setTimeout(() => ta.focus(), 60);
    }

    function renderWhitelist() {
        rebuildWhitelistMatcher();

        const box = panelWrap && panelWrap.querySelector('.ad-wl-tags');
        if (!box) return;
        // 重建 DOM 会把滚动位置清零：先记住，渲染完恢复
        const keepTop = box.scrollTop;


        const countEl = panelWrap.querySelector('.ad-wl-count');
        const q = whitelistFilter.trim().toLowerCase();
        const list = getVisibleList('whitelist');

        const hasFilter = q || listFilters.whitelist.days > 0 || listFilters.whitelist.count >= 0;
        if (countEl) {
            countEl.textContent = hasFilter
                ? '匹配 ' + list.length + ' / ' + state.whitelist.length
                : state.whitelist.length + ' / ' + state.whitelistLimit;
        }

        box.innerHTML = '';

        if (!state.whitelist.length) {
            const empty = document.createElement('div');
            empty.className = 'ad-empty';
            empty.textContent = '暂无豁免词（命中后不跳过）';
            box.appendChild(empty);
            box.scrollTop = keepTop;
            return;
        }

        if (!list.length) {
            const empty = document.createElement('div');
            empty.className = 'ad-empty';
            empty.textContent = '没有匹配的标签';
            box.appendChild(empty);
            box.scrollTop = keepTop;
            return;
        }

        renderTagGroups(box, list, (kw) => {
            const tag = document.createElement('span');
            tag.className = 'ad-tag exempt';

            const label = document.createElement('span');
            label.textContent = kw;
            label.title = kw;

            const del = document.createElement('i');
            del.textContent = '×';
            del.title = '删除';
            del.addEventListener('click', () => {
                state.whitelist = state.whitelist.filter(k => k !== kw);
                store.set(KEYS.whitelist, state.whitelist);
                delete state.exemptWordWeights[kw];
                store.set(KEYS.exemptWordWeights, state.exemptWordWeights);
                renderWhitelist();
                toast('已移除豁免：' + kw);
            });

            tag.appendChild(label);

            // 权重徽章：点击可手动修改
            const wgtEl = document.createElement('em');
            wgtEl.className = 'ad-tag-wgt';
            const curWgt = (typeof state.exemptWordWeights[kw] === 'number')
                ? state.exemptWordWeights[kw]
                : state.exemptWordWeight;
            wgtEl.textContent = (curWgt > 0 ? '+' : '') + curWgt;
            wgtEl.title = '点击修改该词权重';
            wgtEl.addEventListener('click', (e) => {
                e.stopPropagation();
                editWordWeight(kw, 'exempt');
            });
            tag.appendChild(wgtEl);

            tag.appendChild(del);
            bindBatchTag(tag, kw, 'whitelist');
            return tag;
        }, '豁免词');

        updateEntryCounts();

        box.scrollTop = keepTop;
    }

    // 关键词已存在时：清掉搜索过滤、滚动到该标签并高亮
    function locateTag(boxClass, kw) {
        if (!panelWrap) { toast('已存在：' + kw); return; }

        // 若搜索框有过滤，先清掉，否则标签可能不可见
        let searchSel = '.ad-kw-search';
        if (boxClass === 'ad-wl-tags') searchSel = '.ad-wl-search';
        else if (boxClass === 'ad-adtext-tags') searchSel = '.ad-adtext-search';

        const searchEl = panelWrap.querySelector(searchSel);
        if (searchEl && searchEl.value) {
            searchEl.value = '';
            if (boxClass === 'ad-tags') { keywordFilter = ''; renderTags(); }
            else if (boxClass === 'ad-wl-tags') { whitelistFilter = ''; renderWhitelist(); }
            else { adTextFilter = ''; renderAdTexts(); }
        }

        const box = panelWrap.querySelector('.' + boxClass);
        if (!box) { toast('已存在：' + kw); return; }

        const target = kw.trim().toLowerCase();
        const tags = box.querySelectorAll('.ad-tag');

        for (const tag of tags) {
            const label = tag.querySelector('span');
            if (!label) continue;
            if (label.textContent.trim().toLowerCase() !== target) continue;

            const top = tag.offsetTop - box.offsetTop;
            box.scrollTop = Math.max(0, top - 30);

            tag.classList.add('flash');
            setTimeout(() => tag.classList.remove('flash'), 1400);

            toast('已存在：' + kw + '（已定位）');
            return;
        }

        toast('已存在：' + kw);
    }

    function renderAdTexts() {
        rebuildAdTextMatcher();

        const box = panelWrap && panelWrap.querySelector('.ad-adtext-tags');
        if (!box) return;
        // 重建 DOM 会把滚动位置清零：先记住，渲染完恢复
        const keepTop = box.scrollTop;


        const countEl = panelWrap.querySelector('.ad-text-count');
        const q = adTextFilter.trim().toLowerCase();
        const list = getVisibleList('adtext');

        const hasFilter = q || listFilters.adtext.days > 0 || listFilters.adtext.count >= 0;
        if (countEl) {
            countEl.textContent = hasFilter
                ? '匹配 ' + list.length + ' / ' + state.adTexts.length
                : state.adTexts.length + ' / ' + state.adTextLimit;
        }

        box.innerHTML = '';

        if (!state.adTexts.length) {
            const empty = document.createElement('div');
            empty.className = 'ad-empty';
            empty.textContent = '暂无广告文字（命中后按广告处理）';
            box.appendChild(empty);
            box.scrollTop = keepTop;
            updateEntryCounts();
            return;
        }

        if (!list.length) {
            const empty = document.createElement('div');
            empty.className = 'ad-empty';
            empty.textContent = '没有匹配的标签';
            box.appendChild(empty);
            box.scrollTop = keepTop;
            updateEntryCounts();
            return;
        }

        renderTagGroups(box, list, (kw) => {
            const tag = document.createElement('span');
            tag.className = 'ad-tag adtext';

            const label = document.createElement('span');
            label.textContent = kw;
            label.title = kw;

            const del = document.createElement('i');
            del.textContent = '×';
            del.title = '删除';
            del.addEventListener('click', () => {
                state.adTexts = state.adTexts.filter(k => k !== kw);
                store.set(KEYS.adTexts, state.adTexts);
                renderAdTexts();
                toast('已移除：' + kw);
            });

            tag.appendChild(label);
            tag.appendChild(del);
            bindBatchTag(tag, kw, 'adtext');
            return tag;
        }, '广告文字');

        updateEntryCounts();

        box.scrollTop = keepTop;
    }

    /* ---------- 批量删除 ---------- */
    const batchState = {
        tags: { active: false, selected: new Set() },
        whitelist: { active: false, selected: new Set() },
        adtext: { active: false, selected: new Set() }
    };

    // 搜索框有内容时显示清空按钮
    function syncSearchClear(input) {
        if (!input) return;
        const wrap = input.closest('.ad-search-wrap');
        if (!wrap) return;
        const btn = wrap.querySelector('.ad-search-clear');
        if (btn) btn.classList.toggle('show', !!input.value);
    }

    // 当前列表在搜索 + 筛选后实际显示的内容
    const listFilters = {
        tags: { days: 0, count: -1 },
        whitelist: { days: 0, count: -1 },
        adtext: { days: 0, count: -1 }
    };

    // 评分筛选：all / negative / positive
    let scoreFilter = 'all';

    function getVisibleList(key) {
        let list;

        if (key === 'tags') {
            // 统一列表：keywords + whitelist 合并去重
            const merged = [];
            const seen = new Set();

            (state.keywords || []).concat(state.whitelist || []).forEach(w => {
                const low = String(w || '').toLowerCase();
                if (!low || seen.has(low)) return;
                seen.add(low);
                merged.push(w);
            });

            const q = keywordFilter.trim().toLowerCase();
            list = q ? merged.filter(k => k.toLowerCase().includes(q)) : merged;

            // 按评分正负筛选
            if (scoreFilter === 'negative') {
                list = list.filter(w => getWordScore(w) < 0);
            } else if (scoreFilter === 'positive') {
                list = list.filter(w => getWordScore(w) > 0);
            }
        } else if (key === 'whitelist') {
            list = [];
        } else {
            const q = adTextFilter.trim().toLowerCase();
            list = q ? state.adTexts.filter(k => k.toLowerCase().includes(q)) : state.adTexts.slice();
        }

        const f = listFilters[key];

        // 「N 天未触发」筛选：从未触发过的也算
        if (f.days > 0) {
            const cutoff = Date.now() - f.days * 86400000;
            list = list.filter(k => {
                const h = getTagHits(k);
                return !h.t || h.t <= cutoff;
            });
        }

        // 「触发次数 N 以下」筛选：
        // N = 0 只看从未触发的；N >= 1 只看触发过且次数在 1~N 之间的。
        // 不能简单用 c <= N，否则从未触发的标签（c=0）会被一起选中，
        // 统计刚启用时筛选等于全选，极易误删。
        if (f.count >= 0) {
            if (f.count === 0) {
                list = list.filter(k => getTagHits(k).c === 0);
            } else {
                list = list.filter(k => {
                    const c = getTagHits(k).c;
                    return c >= 1 && c <= f.count;
                });
            }
        }

        return list;
    }

    // 反选：对当前可见列表里已选的取消、未选的选中
    function invertSelection(key) {
        const st = batchState[key];
        if (!st.active) return;

        const list = getVisibleList(key);
        list.forEach(k => {
            if (st.selected.has(k)) st.selected.delete(k);
            else st.selected.add(k);
        });

        syncBatchUI(key);
        rerenderList(key, true);
    }

    function getListBox(key) {
        if (!panelWrap) return null;
        if (key === 'whitelist') return panelWrap.querySelector('.ad-wl-tags');
        if (key === 'adtext') return panelWrap.querySelector('.ad-adtext-tags');
        return panelWrap.querySelector('.ad-tags:not(.ad-wl-tags):not(.ad-adtext-tags)');
    }

    function rerenderList(key, keepScroll) {
        const box = getListBox(key);
        const top = (keepScroll && box) ? box.scrollTop : 0;
        if (key === 'tags') renderTags();
        else if (key === 'whitelist') renderWhitelist();
        else renderAdTexts();
        const nb = getListBox(key);
        if (keepScroll && nb) nb.scrollTop = top;
    }

    function syncBatchUI(key) {
        if (!panelWrap) return;
        const btn = panelWrap.querySelector('.ad-batch-btn[data-list="' + key + '"]');
        const bar = panelWrap.querySelector('.ad-batch-bar[data-list="' + key + '"]');
        const st = batchState[key];

        if (btn) {
            btn.classList.toggle('active', st.active);
            btn.textContent = st.active ? '退出' : '批量';
        }
        if (bar) {
            bar.hidden = !st.active;
            const count = bar.querySelector('.ad-batch-count');
            if (count) count.textContent = '已选 ' + st.selected.size;
        }
    }

    // 批量模式下的标签点击：切换选中（只改 class，不重渲染，避免列表滚回顶部）
    function bindBatchTag(tag, kw, key) {
        if (!batchState[key].active) return;

        const st = batchState[key];
        if (st.selected.has(kw)) tag.classList.add('selected');

        tag.addEventListener('click', (e) => {
            if (e.target.tagName === 'I') return;   // 点删除按钮不切换选中

            if (st.selected.has(kw)) {
                st.selected.delete(kw);
                tag.classList.remove('selected');
            } else {
                st.selected.add(kw);
                tag.classList.add('selected');
            }
            syncBatchUI(key);   // 只更新计数
        });
    }

    // 通用确认弹窗
    function confirmDialog(title, text, onOk) {
        const mask = document.createElement('div');
        mask.id = 'ad-import-mask';
        mask.innerHTML = `
            <div class="ad-import-box">
                <div class="ad-import-head">${escapeHtml(title)}</div>
                <div style="font-size:12px;color:#b9b9c2;line-height:1.6">${escapeHtml(text)}</div>
                <div class="ad-import-actions">
                    <button class="ad-import-cancel" type="button">取消</button>
                    <button class="ad-import-ok" type="button">确认删除</button>
                </div>
            </div>
        `;
        document.body.appendChild(mask);

        const close = () => mask.remove();
        mask.querySelector('.ad-import-cancel').addEventListener('click', close);
        mask.querySelector('.ad-import-ok').addEventListener('click', () => {
            close();
            onOk();
        });
        mask.addEventListener('click', (e) => {
            if (e.target === mask) close();
        });
    }

    function deleteSelected(key) {
        const st = batchState[key];
        if (!st.selected.size) {
            toast('还没有选中标签');
            return;
        }

        const count = st.selected.size;
        const f = listFilters[key];
        const filterActive = f.days > 0 || f.count >= 0;
        const visible = getVisibleList(key).length;

        let msg = '确定删除选中的 ' + count + ' 个标签吗？此操作不可撤销。';
        if (filterActive && count > visible) {
            msg = '已选 ' + count + ' 个，但当前筛选只显示 ' + visible + ' 个——'
                + '有 ' + (count - visible) + ' 个选中标签不在筛选结果里，也会被一起删除。'
                + '确定继续吗？';
        }

        confirmDialog('批量删除', msg, () => {
            if (key === 'tags') {
                state.keywords = state.keywords.filter(k => !st.selected.has(k));
                store.set(KEYS.keywords, state.keywords);
                st.selected.forEach(k => { delete state.blockWordWeights[k]; });
                store.set(KEYS.blockWordWeights, state.blockWordWeights);
            } else if (key === 'whitelist') {
                state.whitelist = state.whitelist.filter(k => !st.selected.has(k));
                store.set(KEYS.whitelist, state.whitelist);
                st.selected.forEach(k => { delete state.exemptWordWeights[k]; });
                store.set(KEYS.exemptWordWeights, state.exemptWordWeights);
            } else {
                state.adTexts = state.adTexts.filter(k => !st.selected.has(k));
                store.set(KEYS.adTexts, state.adTexts);
            }

            st.selected.clear();
            st.active = false;
            syncBatchUI(key);
            rerenderList(key, true);
            toast('已删除 ' + count + ' 个标签');
        });
    }

    // 按「@ 博主 / 普通」分组把标签渲染进容器
    function renderTagGroups(box, list, makeTag, otherTitle) {
        box.innerHTML = '';

        const bloggers = list.filter(k => k.charAt(0) === '@');
        const others = list.filter(k => k.charAt(0) !== '@');

        const addGroup = (title, arr) => {
            if (!arr.length) return;

            const group = document.createElement('div');
            group.className = 'ad-tags-group';

            const label = document.createElement('div');
            label.className = 'ad-tags-group-label';
            label.textContent = title + ' · ' + arr.length;

            const inner = document.createElement('div');
            inner.className = 'ad-tags-inner';

            arr.forEach(kw => {
                const tag = makeTag(kw);
                decorateTag(tag, kw);
                inner.appendChild(tag);
            });

            group.appendChild(label);
            group.appendChild(inner);
            box.appendChild(group);
        };

        addGroup('博主', bloggers);
        addGroup(otherTitle || '关键词', others);
    }

    // 给标签加触发次数徽章 + 长期未触发的变灰效果
    function decorateTag(tag, kw) {
        const hits = getTagHits(kw);

        if (hits.t) {
            const days = (Date.now() - hits.t) / 86400000;
            if (days >= 3) tag.style.opacity = String(staleOpacity(days));
        }

        if (hits.c > 0) {
            const badge = document.createElement('em');
            badge.className = 'ad-tag-hit';
            badge.textContent = hits.c;
            badge.title = '触发 ' + hits.c + ' 次' + (hits.t ? '，最后 ' + formatAgo(hits.t) : '');
            badge.style.color = hitColor(hits.c);

            const del = tag.querySelector('i');
            if (del) tag.insertBefore(badge, del);
            else tag.appendChild(badge);
        }
    }

    function staleOpacity(days) {
        if (days >= 30) return 0.4;
        if (days >= 14) return 0.55;
        if (days >= 7) return 0.7;
        if (days >= 3) return 0.85;
        return 1;
    }

    function hitColor(c) {
        if (c >= 20) return '#ff3b3b';
        if (c >= 10) return '#ff6b6b';
        if (c >= 5) return '#ff9090';
        if (c >= 2) return '#ffb3b3';
        return '#ffd0d0';
    }

    function formatAgo(t) {
        const days = Math.floor((Date.now() - t) / 86400000);
        if (days <= 0) return '今天';
        if (days === 1) return '昨天';
        return days + ' 天前';
    }

    function renderTags() {
        rebuildKeywordMatcher();

        const box = panelWrap && panelWrap.querySelector('.ad-tags');
        if (!box) return;
        // 重建 DOM 会把滚动位置清零：先记住，渲染完恢复
        const keepTop = box.scrollTop;


        const countEl = panelWrap.querySelector('.ad-tag-count');
        const q = keywordFilter.trim().toLowerCase();
        const list = getVisibleList('tags');

        const hasFilter = q || listFilters.tags.days > 0 || listFilters.tags.count >= 0;
        if (countEl) {
            countEl.textContent = hasFilter
                ? '匹配 ' + list.length + ' / ' + state.keywords.length
                : state.keywords.length + ' / ' + state.keywordLimit;
        }

        box.innerHTML = '';

        if (!state.keywords.length) {
            const empty = document.createElement('div');
            empty.className = 'ad-empty';
            empty.textContent = '暂无屏蔽标签，先添加几个试试';
            box.appendChild(empty);
            box.scrollTop = keepTop;
            return;
        }

        if (!list.length) {
            const empty = document.createElement('div');
            empty.className = 'ad-empty';
            empty.textContent = '没有匹配的标签';
            box.appendChild(empty);
            box.scrollTop = keepTop;
            return;
        }

        renderTagGroups(box, list, (kw) => {
            const tag = document.createElement('span');
            tag.className = 'ad-tag';

            const label = document.createElement('span');
            label.textContent = kw;
            label.title = kw;

            const del = document.createElement('i');
            del.textContent = '×';
            del.title = '删除';
            del.addEventListener('click', () => {
                // 统一列表：两侧都删，并清评分
                state.keywords = (state.keywords || []).filter(k => k !== kw);
                state.whitelist = (state.whitelist || []).filter(k => k !== kw);
                store.set(KEYS.keywords, state.keywords);
                store.set(KEYS.whitelist, state.whitelist);

                delete state.keywordScores[kw];
                store.set(KEYS.keywordScores, state.keywordScores);

                renderTags();
                toast('已移除：' + kw);
            });

            tag.appendChild(label);

            // 评分徽章：正绿负红，点击可改
            const sc = getWordScore(kw);
            const wgtEl = document.createElement('em');
            wgtEl.className = 'ad-tag-wgt' + (sc > 0 ? ' pos' : '');
            wgtEl.textContent = (sc > 0 ? '+' : '') + sc;
            wgtEl.title = '点击修改评分（正=放行，负=跳过）';
            wgtEl.addEventListener('click', (e) => {
                e.stopPropagation();
                editWordScore(kw);
            });
            tag.appendChild(wgtEl);

            tag.appendChild(del);
            bindBatchTag(tag, kw, 'tags');
            return tag;
        }, '关键词');

        updateEntryCounts();

        box.scrollTop = keepTop;
    }

    function editWordScore(kw) {
        const cur = getWordScore(kw);
        const input = prompt('修改「' + kw + '」的评分\n正数=倾向放行，负数=倾向跳过（当前 ' + cur + '）', String(cur));
        if (input === null) return;

        const v = parseInt(input, 10);
        if (!isFinite(v)) {
            toast('请输入数字');
            return;
        }

        state.keywordScores[kw] = Math.max(-10000, Math.min(10000, v));
        store.set(KEYS.keywordScores, state.keywordScores);
        renderTags();
        toast('评分已设为 ' + state.keywordScores[kw]);
    }

    // 手动修改单个词的权重
    function editWordWeight(kw, kind) {
        const isBlock = kind === 'block';
        const map = isBlock ? state.blockWordWeights : state.exemptWordWeights;
        const def = isBlock ? state.blockWordWeight : state.exemptWordWeight;
        const cur = (typeof map[kw] === 'number') ? map[kw] : def;

        const input = prompt('修改「' + kw + '」的权重（当前 ' + cur + '）', String(cur));
        if (input === null) return;

        const v = parseInt(input, 10);
        if (!isFinite(v)) {
            toast('请输入数字');
            return;
        }

        map[kw] = isBlock ? Math.min(0, v) : Math.max(0, v);
        store.set(isBlock ? KEYS.blockWordWeights : KEYS.exemptWordWeights, map);

        if (isBlock) renderTags();
        else renderWhitelist();

        toast('权重已设为 ' + map[kw]);
    }

    /* ---------- 快捷键标注：Z 喜欢 / R 讨厌 / 空格 暂停跳过 ---------- */
    let skipPaused = false;

    // 当前卡片是否已点赞（data-e2e-state 区分 is-digged / no-digged）
    function isLikedNow() {
        try {
            const card = getCurrentCard();
            if (!card) return false;

            const diggInCard = card.querySelector('[data-e2e="video-player-digg"]');
            if (diggInCard) {
                return diggInCard.getAttribute('data-e2e-state') === 'video-player-is-digged';
            }

            // 卡片内没有时，退回取视口内可见的那个
            const all = Array.from(document.querySelectorAll('[data-e2e="video-player-digg"]'));
            const visible = all.filter(el => {
                const r = el.getBoundingClientRect();
                return r.width > 0 && r.height > 0;
            });
            if (!visible.length) return false;

            return visible[visible.length - 1].getAttribute('data-e2e-state') === 'video-player-is-digged';
        } catch (e) {
            return false;
        }
    }

    // 从当前视频描述里抓话题标签
    function captureTopicTags() {
        try {
            const card = getCurrentCard();
            if (!card) return [];

            const desc = card.querySelector('[data-e2e="video-desc"]');
            if (!desc) return [];

            const text = desc.textContent || '';
            const tags = [];
            const re = /#([^\s#]{1,30})/g;
            let m;

            // 排除 UI 按钮文字
            const STOP = ['展开', '收起', '复制', '分享', '举报', '更多', '详情', '全文'];

            while ((m = re.exec(text)) !== null && tags.length < 15) {
                let t = (m[1] || '').trim();
                if (!t) continue;

                // 去掉尾部粘连的按钮文字，如「原神展开」→「原神」
                for (const s of STOP) {
                    if (t.endsWith(s) && t.length > s.length) t = t.slice(0, -s.length);
                }

                t = t.trim();
                if (!t || STOP.includes(t)) continue;
                if (!tags.includes(t)) tags.push(t);
            }
            return tags;
        } catch (e) {
            return [];
        }
    }

    function toggleSkipPause() {
        skipPaused = !skipPaused;
        if (skipPaused) {
            clearTimeout(pendingTimer);
            toast('已暂停自动跳过（空格恢复）');
            log('[快捷键] 暂停自动跳过');
        } else {
            toast('已恢复自动跳过');
            log('[快捷键] 恢复自动跳过');
        }
    }

    // 喜欢 / 讨厌：调整命中词评分，并自动收录话题标签
    function markVideo(mode) {
        // mode: like / unlike / dislike
        const isLike = mode === 'like';
        const isUnlike = mode === 'unlike';
        const sign = isLike ? 1 : -1;
        const step = Math.abs(isLike ? state.likeDelta : state.dislikeDelta);

        // 冻结当前卡片，避免 R 键切换后读到新卡片的文字
        const card = getCurrentCard();
        if (!card) {
            toast('未找到当前卡片');
            return;
        }

        const vid = card.getAttribute('data-e2e-vid') || getCurrentVid();

        // 只取这张卡片自己的文本，不用整页
        let text = '';
        try {
            text = getVisibleText(card);
            const desc = card.querySelector('[data-e2e="video-desc"]');
            if (desc) text += ' ' + (desc.textContent || '');
            const nick = card.querySelector('[data-e2e="feed-video-nickname"]');
            if (nick) text += ' ' + (nick.textContent || '');
        } catch (e) { /* ignore */ }

        // 1) 调整这张卡片命中的关键词评分
        const changed = [];
        const seen = new Set();

        (state.keywords || []).concat(state.whitelist || []).forEach(w => {
            if (!w) return;
            const low = w.toLowerCase();
            if (seen.has(low)) return;
            seen.add(low);

            if (!text.includes(w)) return;

            const cur = getWordScore(w);
            const next = Math.max(-10000, Math.min(10000, cur + sign * step));
            if (next === cur) return;

            state.keywordScores[w] = next;
            changed.push(w + ' ' + cur + '→' + next);
        });

        if (changed.length) store.set(KEYS.keywordScores, state.keywordScores);

        // 2) 自动收录视频话题标签（取消喜欢时不做收录）
        const tagged = [];
        if (state.autoCapture && !isUnlike) {
            captureTopicTags().forEach(tag => {
                const base = isLike ? state.captureExemptScore : state.captureBlockScore;

                if (!state.keywords.includes(tag)) {
                    state.keywords = normalizeKeywords([tag].concat(state.keywords), state.keywordLimit);
                }

                const cur = (typeof state.keywordScores[tag] === 'number') ? state.keywordScores[tag] : null;
                state.keywordScores[tag] = (cur === null)
                    ? base
                    : Math.max(-10000, Math.min(10000, cur + sign * Math.abs(base)));
                tagged.push(tag);
            });

            if (tagged.length) {
                store.set(KEYS.keywords, state.keywords);
                store.set(KEYS.keywordScores, state.keywordScores);
            }
        }

        try { renderTags(); } catch (e) { /* ignore */ }

        const parts = [];
        if (changed.length) parts.push('调整 ' + changed.length + ' 词');
        if (tagged.length) parts.push('收录 ' + tagged.length + ' 标签');

        const label = isLike ? '喜欢' : (isUnlike ? '取消喜欢' : '讨厌');
        const msg = label + (parts.length ? ' · ' + parts.join(' · ') : '');
        toast(msg);
        log('[快捷键] ' + mode + ' | vid=' + vid + ' | ' + msg);
    }

    // 卡片识别调试：把所有候选画在页面上，第一名红色描边
    function debugCards() {
        const list = getCardCandidates();

        const old = document.getElementById('adskip-card-debug');
        if (old) old.remove();

        const box = document.createElement('div');
        box.id = 'adskip-card-debug';
        document.body.appendChild(box);

        list.forEach((c, i) => {
            const d = document.createElement('div');
            d.className = 'ad-cd-box' + (i === 0 ? ' best' : '');
            d.style.left = c.rect.left + 'px';
            d.style.top = c.rect.top + 'px';
            d.style.width = c.rect.w + 'px';
            d.style.height = c.rect.h + 'px';

            d.innerHTML =
                '<b>' + (i === 0 ? '当前卡片' : '候选 #' + (i + 1)) + '</b>　分 ' + c.score +
                '<br>' + (c.vid || '(直播)') +
                '<br>' + c.reasons.join(' / ');

            box.appendChild(d);
        });

        if (!list.length) {
            const d = document.createElement('div');
            d.className = 'ad-cd-box best';
            d.style.left = '50%';
            d.style.top = '40%';
            d.style.transform = 'translateX(-50%)';
            d.textContent = '未识别到任何候选卡片';
            box.appendChild(d);
        }

        setTimeout(() => box.remove(), 9000);

        log('卡片识别调试：候选 ' + list.length + ' 个，当前 = ' + (list[0] ? (list[0].vid || 'live') : '无'));
        toast('已标记 ' + list.length + ' 个候选卡片（红色=当前）');
    }

    function bindHotkeys() {
        document.addEventListener('keydown', (e) => {
            if (!state.hotkeyEnabled || !state.enabled) return;

            const t = e.target;
            if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
            if (e.ctrlKey || e.metaKey) return;

            const key = String(e.key || '').toLowerCase();

            // Alt 暂停 / 恢复自动跳过（避开空格与抖音暂停的冲突）
            if (e.code === 'AltLeft' || e.code === 'AltRight' || key === 'alt') {
                if (e.repeat) return;
                e.preventDefault();
                toggleSkipPause();
                return;
            }

            if (e.altKey) return;   // Alt 组合键不参与

            if (key === 'z') {
                // 抖音的 Z 是点赞开关：等状态翻转后再判断是喜欢还是取消
                setTimeout(() => {
                    markVideo(isLikedNow() ? 'like' : 'unlike');
                }, 160);
            } else if (key === 'r') {
                // 讨厌会立刻切走视频，必须同步取当前卡片
                markVideo('dislike');
            }
        }, true);

        // 松手 Alt 也跟着恢复，避免长按重复触发
    }

    // 取某个词的实际评分
    function getWordScore(w) {
        if (typeof state.keywordScores[w] === 'number') return state.keywordScores[w];
        if (state.whitelist.includes(w)) return state.exemptWordWeight;
        return state.blockWordWeight;
    }

    // 旧数据合并：keywords → 负分，whitelist → 正分，统一进 keywordScores
    function migrateUnifiedKeywords() {
        if (store.get(KEYS.migratedV9, false)) return;

        const scores = state.keywordScores || {};
        let changed = 0;

        (state.keywords || []).forEach(w => {
            if (typeof scores[w] === 'number') return;
            scores[w] = (typeof state.blockWordWeights[w] === 'number')
                ? state.blockWordWeights[w]
                : state.blockWordWeight;
            changed++;
        });

        (state.whitelist || []).forEach(w => {
            if (typeof scores[w] === 'number') return;
            scores[w] = (typeof state.exemptWordWeights[w] === 'number')
                ? state.exemptWordWeights[w]
                : state.exemptWordWeight;
            changed++;
        });

        state.keywordScores = scores;
        store.set(KEYS.keywordScores, scores);
        store.set(KEYS.migratedV9, true);

        if (changed) log('关键词统一迁移：' + changed + ' 个词已写入评分表');
    }

    function updateStat() {
        if (statEl) statEl.textContent = '已跳过 ' + totalSkipped;
    }

    // ---------- 面板内的实时扫描状态 ----------
    let statusTimer = null;

    function refreshStatus() {
        const box = panelWrap && panelWrap.querySelector('.ad-status');
        if (!box) return;

        const dot = box.querySelector('.ad-dot');
        const stateEl = box.querySelector('.ad-s-state');
        const vidEl = box.querySelector('.ad-s-vid');
        const resEl = box.querySelector('.ad-s-result');

        if (state.enabled) {
            dot.classList.add('on');
            stateEl.textContent = '运行中';
        } else {
            dot.classList.remove('on');
            stateEl.textContent = '已暂停';
        }

        vidEl.textContent = runtime.lastVid ? '…' + runtime.lastVid.slice(-6) : '—';
        resEl.textContent = runtime.lastResult || '等待检测';
        resEl.title = resEl.textContent;

        const dirEl = box.querySelector('.ad-s-dir');
        if (dirEl) {
            const d = currentDirection();
            dirEl.textContent = d > 0 ? '↓' : '↑';
            dirEl.title = d > 0 ? '跳过方向：向下（下一个）' : '跳过方向：向上（上一个）';
        }
    }

    function startStatusLoop() {
        refreshStatus();
        clearInterval(statusTimer);
        statusTimer = setInterval(refreshStatus, 400);
    }

    function stopStatusLoop() {
        clearInterval(statusTimer);
        statusTimer = null;
    }

    // ---------- 诊断信息 ----------
    function collectDiag() {
        const card = getCurrentCard();
        const anchor = document.querySelector('.xgplayer-shop-anchor');
        const nextBtn = document.querySelector('[data-e2e="video-switch-next-arrow"]');

        const rect = (el) => {
            if (!el) return null;
            const r = el.getBoundingClientRect();
            return {
                w: Math.round(r.width),
                h: Math.round(r.height),
                top: Math.round(r.top),
                left: Math.round(r.left)
            };
        };

        const visible = (el) => {
            if (!el) return false;
            const r = el.getBoundingClientRect();
            return r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < window.innerHeight;
        };

        let detected = null;
        try {
            const d = detectAd();
            detected = d ? { type: d.type, detail: d.detail } : null;
        } catch (e) {
            detected = { error: String(e && e.message || e) };
        }

        return {
            version: (function () {
                try {
                    if (typeof GM_info === 'object' && GM_info && GM_info.script) {
                        return GM_info.script.version;
                    }
                } catch (e) { /* ignore */ }
                return '6.0.0';
            })(),
            url: location.href,
            enabled: state.enabled,
            keywords: state.keywords.slice(),
            totalSkipped: totalSkipped,
            runtime: {
                checks: runtime.checks,
                lastResult: runtime.lastResult,
                lastVid: runtime.lastVid,
                lastSkipResult: runtime.lastSkipResult,
                lastSkipAgeMs: lastSkippedAt ? Date.now() - lastSkippedAt : null,
                lastSkippedVid: lastSkippedVid || null
            },
            direction: {
                lastUserDir: userDir,
                ageMs: userDirAt ? Date.now() - userDirAt : null,
                effective: (state.flipDirection ? -currentDirection() : currentDirection()) > 0 ? 'down' : 'up'
            },
            options: {
                flipDirection: !!state.flipDirection,
                giveUpOnFail: !!state.giveUpOnFail,
                nextArrowDir: state.nextArrowDir,
                pickEnabled: !!state.pickEnabled,
                scanFullPage: !!state.scanFullPage,
                keywordEnabled: !!state.keywordEnabled,
                whitelistEnabled: !!state.whitelistEnabled,
                elementEnabled: !!state.elementEnabled,
                adsEnabled: !!state.adsEnabled,
                blockLive: !!state.blockLive,
                muteOnSkip: !!state.muteOnSkip,
                muteDuration: state.muteDuration,
                toastDuration: state.toastDuration,
                toastMax: state.toastMax,
                highlightEnabled: !!state.highlightEnabled,
                highlightDuration: state.highlightDuration,
                adBadgeEnabled: !!state.adBadgeEnabled,
                shopAnchorEnabled: !!state.shopAnchorEnabled,
                shopTextEnabled: !!state.shopTextEnabled,
                sameStyleEnabled: !!state.sameStyleEnabled,
                productCardEnabled: !!state.productCardEnabled,
                adTextEnabled: !!state.adTextEnabled
            },
            elementRules: state.elementRules.map(r => r.label || r.selector || r.text),
            exemptSelectors: (state.exemptSelectors || []).slice(),
            scanElements: (state.scanElements || []).slice(),
            scoreWeights: {
                blockWord: state.blockWordWeight,
                exemptWord: state.exemptWordWeight,
                blockElement: state.blockElementWeight,
                exemptElement: state.exemptElementWeight,
                presetAd: state.presetAdWeight,
                presetLive: state.presetLiveWeight,
                threshold: state.passThreshold
            },
            scanMode: state.scanMode,
            lastScore: (function () {
                try {
                    const r = evaluatePage();
                    return {
                        score: r.score,
                        hits: r.hits.map(h => ({ kind: h.kind, text: h.text, delta: h.delta }))
                    };
                } catch (e) {
                    return null;
                }
            })(),
            whitelist: state.whitelist.slice(),
            adTexts: state.adTexts.slice(),
            settings: {
                detectDelay: state.detectDelay,
                cooldown: state.cooldown,
                stepWait: state.stepWait,
                pollMs: state.pollMs,
                maxPerMinute: state.maxPerMinute,
                exemptNotOverrideAds: !!state.exemptNotOverrideAds,
                exemptBloggerAds: !!state.exemptBloggerAds,
                superExemptEnabled: !!state.superExemptEnabled,
                superWhitelistCount: (state.superWhitelist || []).length,
                autoHideEnabled: !!state.autoHideEnabled,
                autoHideDelay: state.autoHideDelay
            },
            active: {
                found: !!card,
                vid: card ? card.getAttribute('data-e2e-vid') : null,
                index: getActiveIndex()
            },
            live: liveDebugInfo(),
            shopAnchor: {
                found: !!anchor,
                inActiveCard: !!(card && anchor && card.contains(anchor)),
                rect: rect(anchor),
                visible: visible(anchor),
                text: anchor ? (anchor.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 80) : null
            },
            nextButton: {
                found: !!nextBtn,
                rect: rect(nextBtn),
                visible: visible(nextBtn)
            },
            detected: detected,
            visibleText: (function () {
                try {
                    const scope = getScanScope();
                    let t = getVisibleText(scope);

                    const card = getCurrentCard();
                    const descEl = card ? card.querySelector('[data-e2e="video-desc"]') : null;
                    const descText = descEl ? (descEl.textContent || '').trim() : '';

                    if (descText) t = t + ' ' + descText;

                    const kw = matchKeyword(t);
                    return {
                        length: t.length,
                        sample: t.slice(0, 160),
                        keywordHit: kw || null,
                        descText: descText.slice(0, 200)
                    };
                } catch (e) {
                    return null;
                }
            })()
        };
    }

    function toggleEnabled() {
        state.enabled = !state.enabled;
        store.set(KEYS.enabled, state.enabled);
        syncEnabledUI();
        toast(state.enabled ? '已恢复过滤' : '已暂停过滤');
    }

    function syncEnabledUI() {
        if (fab) {
            fab.classList.toggle('on', !!state.enabled);
            if (state.enabled) fab.classList.remove('paused');
            else fab.classList.add('paused');
        }

        const sw = panelWrap && panelWrap.querySelector('.ad-head-switch');
        if (sw) {
            sw.classList.toggle('on', !!state.enabled);
            sw.title = state.enabled ? '过滤运行中（点击暂停）' : '已暂停（点击恢复）';
        }
    }

    // 应用二级层面板尺寸（高度 0 表示自适应内容）
    function applyPanelSize() {
        const panelEl = panelWrap && panelWrap.querySelector('#adskip-panel');
        if (!panelEl) return;

        panelEl.style.width = state.panelW + 'px';
        panelWrap.style.width = state.panelW + 'px';

        if (state.panelH > 0) {
            panelEl.style.height = state.panelH + 'px';
        } else {
            panelEl.style.height = '';
        }
    }

    // 拖动右下角调整面板大小，松手后记忆
    function bindPanelResize() {
        if (!panelWrap) return;
        const handle = panelWrap.querySelector('.ad-resize-handle');
        const panelEl = panelWrap.querySelector('#adskip-panel');
        if (!handle || !panelEl) return;

        let start = null;

        handle.addEventListener('pointerdown', (e) => {
            e.preventDefault();
            e.stopPropagation();

            const r = panelEl.getBoundingClientRect();
            start = { x: e.clientX, y: e.clientY, w: r.width, h: r.height };

            try { handle.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
        });

        handle.addEventListener('pointermove', (e) => {
            if (!start) return;

            const maxH = Math.max(260, window.innerHeight - 40);
            const w = clampNum(start.w + (e.clientX - start.x), 200, 1200, start.w);
            const h = clampNum(start.h + (e.clientY - start.y), 200, maxH, start.h);

            state.panelW = w;
            state.panelH = h;

            applyPanelSize();
            positionPanel();
        });

        handle.addEventListener('pointerup', () => {
            if (!start) return;
            start = null;
            store.set(KEYS.panelW, state.panelW);
            store.set(KEYS.panelH, state.panelH);
        });

        handle.addEventListener('pointercancel', () => {
            start = null;
        });
    }

    function positionPanel() {
        if (!fab || !panelWrap) return;
        const panelEl = panelWrap.querySelector('#adskip-panel');
        if (!panelEl) return;

        const pw = panelEl.offsetWidth || 288;
        const ph = panelEl.offsetHeight || 0;
        if (!ph) return;   // 还没完成布局，等下一帧再算

        const r = fab.getBoundingClientRect();
        const gap = 10;

        let left;
        if (r.right + gap + pw <= window.innerWidth - 8) {
            left = r.right + gap;
        } else if (r.left - gap - pw >= 8) {
            left = r.left - gap - pw;
        } else {
            left = Math.max(8, window.innerWidth - pw - 8);
        }

        let top = r.top;
        if (top + ph > window.innerHeight - 8) top = window.innerHeight - ph - 8;
        if (top < 8) top = 8;

        panelWrap.style.left = left + 'px';
        panelWrap.style.top = top + 'px';

        // 主面板移动或改尺寸后，三级层子窗口同步重新吸附
        if (subWrap && subWrap.classList.contains('open')) positionSub();
    }

    const SUB_TITLES = {
        tags: '屏蔽词',
        whitelist: '豁免词',
        elements: '元素管理',
        ads: '预制检测',
        logs: '日志',
        settings: '设置'
    };

    // 打开三级层独立窗口
    function openSub(name) {
        if (!panelWrap || !subWrap) return;

        const pages = subWrap.querySelectorAll('.ad-page');
        pages.forEach(p => {
            if (p.getAttribute('data-page') === name) p.removeAttribute('hidden');
            else p.setAttribute('hidden', '');
        });

        const title = subWrap.querySelector('.ad-sub-title');
        if (title) title.textContent = SUB_TITLES[name] || name;

        applySubSize();
        subWrap.classList.add('open');

        if (name === 'logs') renderLogs();

        requestAnimationFrame(positionSub);
    }

    function closeSub() {
        if (subWrap) subWrap.classList.remove('open');
    }

    // 检测当前页命中的规则：写可读日志 + 弹与跳过浮窗同款的原因卡片
    function runInspect() {
        const result = inspectRules();
        const vid = result.vid || '';

        // 评分先算出来：未命中也记录，便于对照
        let inspectScore = 0;
        try {
            inspectScore = evaluatePage().score;
        } catch (e) { /* ignore */ }

        if (!result.items.length) {
            addReadable('检测', '未命中任何规则', vid, 'inspect');
            log('手动检测 | vid=' + vid + ' | 评分=' + inspectScore + ' | 未命中');
            toast('检测：当前页未命中任何规则');
            return;
        }

        const summary = result.items.join('、');
        addReadable('检测', '命中 ' + result.items.length + ' 项：' + summary, vid, 'inspect');
        log('手动检测 | vid=' + vid + ' | 评分=' + inspectScore + ' | 命中 ' + result.items.length + ' 项：' + summary);

        // 从命中项里拆出豁免原因与屏蔽原因，与跳过浮窗共用同一套渲染
        const exempts = [];
        const blocks = [];
        result.items.forEach(it => {
            const ex = it.match(/^豁免标签：(.+?)(?:（[^）]*）)?$/);
            if (ex) { exempts.push(ex[1]); return; }

            const bl = it.match(/^(?:屏蔽标签|广告文字|元素规则)：(.+?)(?:（[^）]*）)?$/);
            if (bl) { blocks.push(bl[1]); return; }

            blocks.push(it);
        });

        showSkipToastCard({ exempts, blocks, detail: summary, score: inspectScore });

        // 页面上闪烁命中的词：四种颜色区分来源
        if (state.highlightEnabled) {
            const hits = [];

            exempts.forEach(t => {
                hits.push({
                    text: t,
                    kind: 'exempt'
                });
            });

            blocks.forEach(t => {
                hits.push({ text: t, kind: isAdTextWord(t) ? 'adtext' : 'block' });
            });

            highlightHits(hits);
        }
    }

    // 打开面板并跳到可读日志
    function openReadableLogs() {
        if (!panelOpen) openPanel();
        switchTab('logs');
        logView = 'readable';
        if (panelWrap) {
            panelWrap.querySelectorAll('.ad-log-tab').forEach(t => {
                t.classList.toggle('active', t.getAttribute('data-logview') === 'readable');
            });
        }
        renderLogs();
    }

    // 应用子窗口尺寸（高度 0 = 自适应内容）
    function applySubSize() {
        if (!subWrap) return;
        const subEl = subWrap.querySelector('#adskip-subpanel');
        if (!subEl) return;

        subWrap.style.width = state.subW + 'px';

        if (state.subH > 0) {
            subEl.style.height = state.subH + 'px';
            subEl.style.maxHeight = 'none';
        } else {
            subEl.style.height = '';
            subEl.style.maxHeight = '';
        }
    }

    // 子窗口定位：用户拖动过就用记忆位置，否则动态吸附在主面板侧边
    function positionSub() {
        if (!subWrap || !panelWrap) return;
        const subEl = subWrap.querySelector('#adskip-subpanel');
        if (!subEl) return;

        const sw = subEl.offsetWidth || state.subW;
        const sh = subEl.offsetHeight || 360;

        if (state.subPos && typeof state.subPos.left === 'number' && typeof state.subPos.top === 'number') {
            const left = Math.max(4, Math.min(state.subPos.left, window.innerWidth - sw - 4));
            const top = Math.max(4, Math.min(state.subPos.top, window.innerHeight - sh - 4));
            subWrap.style.left = left + 'px';
            subWrap.style.top = top + 'px';
            return;
        }

        const panelEl = panelWrap.querySelector('#adskip-panel');
        if (!panelEl) return;
        const pr = panelEl.getBoundingClientRect();
        const gap = 10;

        let left = pr.right + gap;
        if (left + sw > window.innerWidth - 8) {
            left = pr.left - gap - sw;
        }
        if (left < 8) left = Math.max(8, window.innerWidth - sw - 8);

        let top = pr.top;
        if (top + sh > window.innerHeight - 8) top = window.innerHeight - sh - 8;
        if (top < 8) top = 8;

        subWrap.style.left = left + 'px';
        subWrap.style.top = top + 'px';
    }

    // 标题栏拖拽按钮：按住拖动，松开记忆位置；双击恢复自动吸附
    function bindSubDrag() {
        if (!subWrap) return;
        const btn = subWrap.querySelector('.ad-sub-drag');
        const subEl = subWrap.querySelector('#adskip-subpanel');
        if (!btn || !subEl) return;

        let start = null;

        btn.addEventListener('pointerdown', (e) => {
            e.preventDefault();
            e.stopPropagation();
            const r = subEl.getBoundingClientRect();
            start = { x: e.clientX, y: e.clientY, left: r.left, top: r.top };
            btn.classList.add('dragging');
            try { btn.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
        });

        btn.addEventListener('pointermove', (e) => {
            if (!start) return;
            const maxLeft = window.innerWidth - subEl.offsetWidth - 4;
            const maxTop = window.innerHeight - subEl.offsetHeight - 4;
            const left = Math.max(4, Math.min(start.left + (e.clientX - start.x), maxLeft));
            const top = Math.max(4, Math.min(start.top + (e.clientY - start.y), maxTop));
            subWrap.style.left = left + 'px';
            subWrap.style.top = top + 'px';
        });

        btn.addEventListener('pointerup', () => {
            if (!start) return;
            start = null;
            btn.classList.remove('dragging');
            const r = subEl.getBoundingClientRect();
            state.subPos = { left: Math.round(r.left), top: Math.round(r.top) };
            store.set(KEYS.subPos, state.subPos);
            toast('已记住子窗口位置');
        });

        btn.addEventListener('pointercancel', () => {
            start = null;
            btn.classList.remove('dragging');
        });

        btn.addEventListener('dblclick', () => {
            state.subPos = null;
            store.del(KEYS.subPos);
            positionSub();
            toast('已恢复自动吸附');
        });
    }

    // 右下角拖拽手柄：调整子窗口宽高，松手记忆
    function bindSubResize() {
        if (!subWrap) return;
        const handle = subWrap.querySelector('.ad-sub-resize');
        const subEl = subWrap.querySelector('#adskip-subpanel');
        if (!handle || !subEl) return;

        let start = null;

        handle.addEventListener('pointerdown', (e) => {
            e.preventDefault();
            e.stopPropagation();
            const r = subEl.getBoundingClientRect();
            start = { x: e.clientX, y: e.clientY, w: r.width, h: r.height };
            try { handle.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
        });

        handle.addEventListener('pointermove', (e) => {
            if (!start) return;
            const maxH = Math.max(220, window.innerHeight - 40);
            const w = clampNum(start.w + (e.clientX - start.x), 240, 800, start.w);
            const h = clampNum(start.h + (e.clientY - start.y), 220, maxH, start.h);

            state.subW = w;
            state.subH = h;

            applySubSize();
            positionSub();
        });

        handle.addEventListener('pointerup', () => {
            if (!start) return;
            start = null;
            store.set(KEYS.subW, state.subW);
            store.set(KEYS.subH, state.subH);
        });

        handle.addEventListener('pointercancel', () => {
            start = null;
        });
    }

    function switchTab(name) {
        if (!panelWrap) return;
        currentTab = name;

        if (name === 'home' || !name) {
            closeSub();
            updateEntryCounts();
            return;
        }
        openSub(name);
    }

    /* ---------- 无操作自动隐藏 ---------- */
    let autoHideTimer = null;

    function stopAutoHide() {
        clearTimeout(autoHideTimer);
        autoHideTimer = null;
    }

    function resetAutoHide() {
        stopAutoHide();
        if (!state.autoHideEnabled || !panelOpen) return;

        autoHideTimer = setTimeout(() => {
            autoHideTimer = null;
            if (!panelOpen) return;
            if (subWrap && subWrap.classList.contains('open')) closeSub();
            closePanel();
        }, state.autoHideDelay);
    }

    // 面板/子窗口内的任何操作都算"活跃"，重新计时
    function bindAutoHideWatch() {
        const onActivity = (e) => {
            if (!panelOpen) return;
            const t = e.target;
            if (!t || t.nodeType !== 1) return;
            const inPanel = panelWrap && panelWrap.contains(t);
            const inSub = subWrap && subWrap.contains(t);
            if (inPanel || inSub) resetAutoHide();
        };

        ['pointerdown', 'keydown', 'input', 'wheel', 'touchstart'].forEach(ev => {
            document.addEventListener(ev, onActivity, true);
        });

        // 鼠标在面板上移动也算活跃（节流，避免每帧刷新计时器）
        let lastMove = 0;
        document.addEventListener('pointermove', (e) => {
            const now = Date.now();
            if (now - lastMove < 400) return;
            lastMove = now;
            onActivity(e);
        }, { passive: true, capture: true });
    }

    function openPanel() {
        if (!panelWrap) buildPanel();
        panelOpen = true;
        if (fab) fab.classList.add('open');

        panelWrap.classList.add('open');
        panelWrap.style.setProperty('visibility', 'hidden', 'important');

        updateStat();
        renderTags();
        renderWhitelist();
        renderElementRules();
        renderAdTexts();
        if (currentTab === 'logs') renderLogs();
        syncEnabledUI();
        startStatusLoop();

        // 等一帧让布局稳定后再测量定位，避免刚打开时宽度和位置错乱
        requestAnimationFrame(() => {
            if (!panelOpen) return;
            positionPanel();
            panelWrap.style.setProperty('visibility', 'visible', 'important');
            resetAutoHide();
        });
    }

    function closePanel() {
        panelOpen = false;
        stopAutoHide();
        stopStatusLoop();
        closeSub();
        currentTab = 'home';
        if (fab) fab.classList.remove('open');
        if (panelWrap) {
            panelWrap.classList.remove('open');
            panelWrap.style.removeProperty('visibility');
        }
    }

    function togglePanel() {
        if (panelOpen) closePanel();
        else openPanel();
    }

    /* ============================================================
     * 9. 启动
     * ============================================================ */
    function init() {
        loadTagHits();
        pruneTagHits();
        migrateUnifiedKeywords();

        injectStyle();
        buildFab();
        buildPanel();
        bindDirectionWatch();
        bindPickMenu();
        bindAutoHideWatch();
        bindHotkeys();

        // DOM 变化时检查（节流）
        let domTimer = null;
        try {
            const observer = new MutationObserver(() => {
                if (domTimer) return;
                domTimer = setTimeout(() => {
                    domTimer = null;
                    check();
                }, 180);
            });
            observer.observe(document.body, { childList: true, subtree: true, characterData: true });
        } catch (e) { /* ignore */ }

        loop();

        // 浮窗位置自检（布局可能还没完成，内部会重试）
        ensureFabVisible(0);

        log('已加载 | 状态: ' + (state.enabled ? '开启' : '暂停') + ' | 关键词: ' + state.keywords.length + ' 个');
        log('判定: 购物锚点 / 商品卡片 / 关键词 → 翻页按钮 | nextArrowDir: ' + state.nextArrowDir);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init, { once: true });
    } else {
        init();
    }

})();
