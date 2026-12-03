/* ============================================================
 * 学习助手 · 离线兜底题库
 * 断网 / 云端限流时用于本地检索，让孩子没网也能查高频考点
 * subject: 学科   tags: 检索关键词   steps: 解题步骤   tips: 易错点
 * ============================================================ */
window.OFFLINE_QA = [
  {
    subject: '数学',
    tags: ['一元二次方程', '求根公式', '判别式', '解方程'],
    title: '一元二次方程怎么解（求根公式）',
    answer: '标准形式 ax² + bx + c = 0（a≠0）。\n第一步，先算判别式 Δ = b² − 4ac。\n第二步看 Δ：Δ>0 有两个不等实根；Δ=0 有两个相等实根；Δ<0 没有实数根。\n第三步，代入求根公式 x = (−b ± √Δ) / (2a)。\n例：x² − 5x + 6 = 0，Δ = 25 − 24 = 1，x = (5 ± 1)/2，所以 x₁=3，x₂=2。',
    tips: '易错点：① 忘了 a≠0；② 代入时 −b 的符号搞反，b 是负数时 −b 变成正数；③ 分母是整个 2a，不是只有 2。'
  },
  {
    subject: '数学',
    tags: ['绝对值', '数轴', '距离', '点到轴距离'],
    title: '绝对值和数轴上的距离',
    answer: '绝对值表示一个数到原点 0 的距离，距离永远不是负数，所以 |a| ≥ 0。\n点 P(x, y) 到 y 轴的距离 = |x|（看横坐标）；到 x 轴的距离 = |y|（看纵坐标）。\n例：点 P(x−1, 2x+3) 到 y 轴距离为 1，就是 |x−1| = 1，所以 x−1 = 1 或 x−1 = −1，得 x = 2 或 x = 0。',
    tips: '易错点：看到"距离为 1"只写 x−1=1 这一种情况，漏掉负的那个解。绝对值方程几乎都要分两种情况讨论。'
  },
  {
    subject: '数学',
    tags: ['二次函数', '抛物线', '顶点', '对称轴', '最值'],
    title: '二次函数的顶点和对称轴怎么求',
    answer: '一般式 y = ax² + bx + c。\n对称轴：x = −b / (2a)。\n顶点坐标：(−b/(2a), (4ac − b²)/(4a))。\na>0 开口向上，顶点是最低点，函数有最小值；a<0 开口向下，顶点是最高点，有最大值。\n例：y = x² − 4x + 3，对称轴 x = 2，顶点 (2, −1)，最小值是 −1。',
    tips: '易错点：对称轴公式前面的负号丢掉；求最值时要先确认开口方向，否则最大值最小值会写反。'
  },
  {
    subject: '数学',
    tags: ['勾股定理', '直角三角形', '斜边', '边长'],
    title: '勾股定理怎么用',
    answer: '在直角三角形里，两条直角边 a、b 和斜边 c 满足 a² + b² = c²。\n已知两条边求第三条：先分清谁是斜边（斜边最长，且对着直角）。\n例：直角边 3 和 4，c² = 9 + 16 = 25，c = 5。\n常用勾股数背下来更快：3-4-5、5-12-13、6-8-10、8-15-17。',
    tips: '易错点：题目没说哪条是斜边时要分情况讨论；别把 a²+b²=c² 写成 a+b=c。'
  },
  {
    subject: '数学',
    tags: ['全等三角形', '证明', 'SSS', 'SAS', 'ASA', 'AAS'],
    title: '怎么证明两个三角形全等',
    answer: '五种判定方法：SSS（三边）、SAS（两边及其夹角）、ASA（两角及其夹边）、AAS（两角及其中一角的对边）、HL（直角三角形，斜边和一条直角边）。\n证明套路：先把已知条件标在图上 → 找公共边、公共角、对顶角这些"隐藏条件" → 凑够三个条件 → 写出判定依据 → 得出结论。',
    tips: '易错点：SSA（两边和其中一边的对角）不能判定全等，这是最常考的陷阱。写依据时括号里的三个条件要对应好顺序。'
  },
  {
    subject: '数学',
    tags: ['因式分解', '提公因式', '公式法', '十字相乘'],
    title: '因式分解的三种常用方法',
    answer: '① 提公因式：先把公因式提出来，如 2x² + 4x = 2x(x + 2)。\n② 公式法：平方差 a² − b² = (a+b)(a−b)；完全平方 a² ± 2ab + b² = (a ± b)²。\n③ 十字相乘：x² + 5x + 6 = (x+2)(x+3)，找两个数乘积是 6、和是 5。\n顺序口诀：先提公因式，再看能不能用公式，最后试十字相乘。',
    tips: '易错点：分解不彻底，比如提出公因式后剩下的括号里还能继续用平方差；检查标准是每个括号都不能再分。'
  },
  {
    subject: '数学',
    tags: ['平均数', '中位数', '众数', '统计'],
    title: '平均数、中位数、众数的区别',
    answer: '平均数 = 总和 ÷ 个数，容易被特别大或特别小的数拉偏。\n中位数：把数据从小到大排好，正中间那个（偶数个时取中间两个的平均）。\n众数：出现次数最多的数，可能没有，也可能有好几个。\n什么时候用：数据里有极端值（比如工资、房价）时用中位数更能代表一般水平。',
    tips: '易错点：求中位数前忘了先排序，这是最常见的失分点。'
  },
  {
    subject: '物理',
    tags: ['光的反射', '反射定律', '平面镜', '入射角'],
    title: '光的反射定律',
    answer: '三线共面：反射光线、入射光线、法线在同一平面内。\n两线分居：反射光线和入射光线分居法线两侧。\n两角相等：反射角 = 入射角。\n注意角度都是和法线的夹角，不是和镜面的夹角。平面镜成的是正立、等大、左右相反的虚像，像和物到镜面的距离相等。',
    tips: '易错点：题目给的是光线和镜面成 30°，那入射角是 60°（90°−30°），不是 30°。'
  },
  {
    subject: '物理',
    tags: ['浮力', '阿基米德', '漂浮', '排水量'],
    title: '浮力怎么算（阿基米德原理）',
    answer: '通用公式：F浮 = ρ液 · g · V排，注意 ρ 是液体的密度，V排 是排开液体的体积（不是物体总体积）。\n物体漂浮或悬浮时：F浮 = G物（重力）。\n沉底时：F浮 < G物，此时用 ρ液·g·V排 算，V排 = 物体体积。\n判断沉浮：比较密度，ρ物 < ρ液 漂浮，ρ物 = ρ液 悬浮，ρ物 > ρ液 下沉。',
    tips: '易错点：浸没一半时 V排 只有一半；同一个物体在密度更大的液体里受到的浮力更大，但漂浮时浮力始终等于重力、不会变。'
  },
  {
    subject: '物理',
    tags: ['受力分析', '平衡力', '摩擦力', '牛顿第一定律'],
    title: '受力分析的步骤',
    answer: '① 确定研究对象，把它单独圈出来。\n② 按顺序找力：先重力（永远竖直向下），再找接触力——弹力（支持力、压力，垂直于接触面）和摩擦力（沿接触面，方向与相对运动或相对运动趋势相反）。\n③ 画力的示意图，作用在重心上。\n④ 静止或匀速直线运动时，合力为 0，可以列平衡方程。',
    tips: '易错点：力不能脱离物体存在，找不到施力物体的"力"就是多画的；摩擦力方向是阻碍相对运动，不一定和运动方向相反。'
  },
  {
    subject: '物理',
    tags: ['欧姆定律', '串联', '并联', '电路', '电阻', '电功率'],
    title: '欧姆定律和串并联电路',
    answer: '欧姆定律：I = U / R（电流 = 电压 ÷ 电阻）。\n串联：电流处处相等 I₁=I₂；总电压 U = U₁+U₂；总电阻 R = R₁+R₂。\n并联：各支路电压相等 U₁=U₂；总电流 I = I₁+I₂；总电阻 1/R = 1/R₁ + 1/R₂。\n电功率：P = UI = I²R = U²/R。',
    tips: '易错点：把串并联的电流、电压规律记混。记法：串联分压（电流一样），并联分流（电压一样）。'
  },
  {
    subject: '物理',
    tags: ['速度', '路程', '时间', '相遇问题', '匀速直线运动'],
    title: '速度、路程、时间怎么算',
    answer: '基本公式：v = s / t，变形得 s = vt，t = s / v。\n单位换算：1 m/s = 3.6 km/h。\n相遇问题：两人相向而行，相遇时间 = 总路程 ÷ 速度和。\n追及问题：同向而行，追上时间 = 初始距离 ÷ 速度差。',
    tips: '易错点：单位不统一就直接算，比如路程用 km、时间用分钟，答案就错了；先统一成 m 和 s 或 km 和 h。'
  },
  {
    subject: '化学',
    tags: ['化学式', '化合价', '相对分子质量', '质量分数'],
    title: '化合价和化学式书写',
    answer: '常见化合价要背：H +1，O −2，Na/K/Ag +1，Mg/Ca/Ba/Zn +2，Al +3，Fe 有 +2 和 +3，Cu +2。\n规则：化合物里正负化合价代数和为 0。\n例：Al 是 +3，O 是 −2，交叉得 Al₂O₃。\n相对分子质量 = 各原子的相对原子质量 × 个数 再相加。\n元素质量分数 = (该原子相对原子质量 × 个数) ÷ 相对分子质量 × 100%。',
    tips: '易错点：原子团（如 SO₄、OH、NO₃）作为一个整体时，个数多了要加括号，如 Mg(OH)₂。'
  },
  {
    subject: '化学',
    tags: ['质量守恒', '化学方程式', '配平', '计算'],
    title: '质量守恒定律和方程式配平',
    answer: '质量守恒：参加反应的各物质质量总和 = 生成的各物质质量总和。微观原因是反应前后原子的种类、数目、质量都不变。\n配平步骤：① 先找出现次数最少、最复杂的物质，从它入手；② 用最小公倍数法配平原子个数；③ 最后配单质（如 O₂、H₂）；④ 检查两边各原子数是否相等。\n例：H₂ + O₂ → H₂O，先配 O，得 2H₂O，再配 H，得 2H₂ + O₂ = 2H₂O。',
    tips: '易错点：配平只能改化学式前面的系数，绝对不能改化学式里的下标，改了就变成另一种物质了。'
  },
  {
    subject: '化学',
    tags: ['酸碱盐', 'pH', '中和反应', '指示剂', '溶液'],
    title: '酸碱性和 pH 的判断',
    answer: 'pH < 7 酸性，pH = 7 中性，pH > 7 碱性；pH 越小酸性越强。\n指示剂：石蕊遇酸变红、遇碱变蓝；酚酞遇酸不变色、遇碱变红。\n中和反应：酸 + 碱 → 盐 + 水，放热。\n稀释规律：酸加水 pH 会升高但永远到不了 7 以上；碱加水 pH 会降低但不会低于 7。',
    tips: '易错点：把"酸入水"顺序搞反——稀释浓硫酸必须把浓硫酸慢慢倒进水里并搅拌，反过来会沸腾飞溅。'
  },
  {
    subject: '英语',
    tags: ['时态', '一般过去时', '现在完成时', '过去进行时', '语法'],
    title: '初中八大时态怎么选',
    answer: '看时间状语和语境：\n一般现在时（often、every day）表示习惯，第三人称单数动词加 s。\n一般过去时（yesterday、ago、last week）动词用过去式。\n一般将来时（tomorrow、next week）用 will + 动词原形。\n现在进行时（now、Look!、Listen!）用 am/is/are + doing。\n过去进行时（at that time、when/while）用 was/were + doing。\n现在完成时（already、yet、ever、since、for）用 have/has + 过去分词，强调对现在的影响。',
    tips: '易错点：① 有 since / for + 时间段时要用完成时而不能用过去时；② 短暂性动词（buy、die、leave）不能和 for + 时间段连用，要换成 have、be dead、be away。'
  },
  {
    subject: '英语',
    tags: ['形容词比较级', '最高级', 'than', '语法'],
    title: '形容词比较级和最高级',
    answer: '规则变化：一般加 er/est（tall → taller → tallest）；以 e 结尾加 r/st；辅音字母+y 变 i 再加 er/est（happy → happier）；重读闭音节双写末尾字母（big → bigger）。\n多音节词用 more / most（more careful）。\n不规则：good/well → better → best；bad → worse → worst；many/much → more → most；little → less → least。\n句型：as + 原级 + as；比较级 + than；the + 最高级 + in/of 范围。',
    tips: '易错点：than 后面要用宾格（than me）；最高级前面别忘了加 the；比较对象要一致，不能拿"我的身高"和"你"比。'
  },
  {
    subject: '英语',
    tags: ['定语从句', 'which', 'that', 'who', '语法'],
    title: '定语从句关系词怎么选',
    answer: '先看先行词指人还是指物：\n指人用 who / whom / that；指物用 which / that。\n关系词在从句里作主语或宾语。作宾语时可以省略，作主语时不能省。\n只能用 that 的情况：先行词是 all、everything、nothing 等不定代词；被序数词或最高级修饰；被 the only、the very 修饰。\n只能用 which 的情况：介词后面（in which）、非限制性定语从句（逗号后）。',
    tips: '易错点：从句里已经有了主语又加关系代词，造成重复；判断方法是先把从句单独拎出来看缺什么成分。'
  },
  {
    subject: '语文',
    tags: ['阅读理解', '答题模板', '作用题', '赏析句子'],
    title: '阅读理解赏析句子怎么答',
    answer: '通用模板：手法 + 内容 + 效果 + 情感。\n① 先判断手法：修辞（比喻、拟人、排比、夸张）、描写（动作、神态、心理、环境）、用词（动词、叠词）。\n② 说清楚写出了什么内容，把句子意思换成自己的话。\n③ 说效果：生动形象地写出了……，突出了……的特点。\n④ 落到情感：表达了作者……的感情。\n例："月亮像个害羞的小姑娘躲进云里"——用了拟人，把月亮写得羞涩可爱，营造出安静温柔的气氛，表达了作者对夜色的喜爱。',
    tips: '易错点：只答"用了比喻，很生动"就停了，拿不到满分；一定要写到"写出了什么"和"表达了什么感情"。'
  },
  {
    subject: '语文',
    tags: ['文言文', '实词', '一词多义', '之', '其', '而'],
    title: '文言文常见虚词用法',
    answer: '之：① 代词（代他/它）；② 结构助词"的"；③ 用在主谓之间取消句子独立性，不译；④ 宾语前置的标志。\n其：代词（他的、它的）；加强语气（其如土石何）。\n而：表并列（又）、表承接（就）、表转折（却）、表修饰（地）。\n以：用、凭借、因为、来。\n于：在、对、比、从。',
    tips: '易错点：翻译题里"之"和"而"通常不译或者只需体现语气，硬翻成"的""而且"反而会扣分。先判断它在句中的作用再决定是否翻译。'
  }
];

(function () {
    'use strict';

    /* ============================================================
     * 存储 key（知识库沿用旧 key，保证老数据不丢）
     * ============================================================ */
    const STORAGE_KEY = 'study_knowledge_base_v2';
    const STATS_KEY = 'study_game_stats_v1';
    const CUSTOM_URL_KEY = 'study_custom_ai_url';
    const TRASH_KEY = 'study_trash_v3';
    const DATA_VERSION_KEY = 'study_data_version';
    const DATA_VERSION = 3;
    const GRADES = ['小学', '初一', '初二', '初三', '高一', '高二', '高三'];
    const GRADE_KEY = 'STUDY_GRADE_V1';
    const THEME_KEY = 'study_theme_v3';
    const SUBJECTS = ['数学', '物理', '化学', '语文', '英语', '生物', '历史', '地理', '政治', '其他'];
    const SUBJECT_ICON = { 数学: '🔢', 物理: '⚡', 化学: '🧪', 语文: '📖', 英语: '🔤', 生物: '🌿', 历史: '🏛️', 地理: '🌏', 政治: '⚖️', 其他: '📌' };
    const TRASH_KEEP_DAYS = 30;
    const LOCAL_STORAGE_BUDGET = 5 * 1024 * 1024; // 约 5MB

    const AI_LINKS = {
        deepseek: 'https://chat.deepseek.com/',
        yuanbao: 'https://yuanbao.tencent.com/chat/',
        doubao: 'https://www.doubao.com/chat/',
        custom: ''
    };
    const AI_NAMES = { deepseek: 'DeepSeek', yuanbao: '腾讯元宝', doubao: '豆包', custom: '其他智能体' };
    const LEVEL_TITLES = ['学习新星', '勇敢探索者', '知识学徒', '答题小能手', '学习达人', '智慧小星星', '学霸预备役', '学习大魔王', '知识王者'];
    const ACHIEVEMENTS = {
        first_photo: { icon: '📸', name: '初出茅庐', desc: '拍下第一道难题' },
        first_ask:   { icon: '💬', name: '勇敢提问', desc: '第一次请教 AI 小老师' },
        first_save:  { icon: '💎', name: '知识收藏家', desc: '保存第一条知识点' },
        save_5:      { icon: '🏆', name: '宝库管理员', desc: '保存 5 条知识点' },
        save_20:     { icon: '👑', name: '知识小王者', desc: '保存 20 条知识点' },
        first_export:{ icon: '📤', name: '未雨绸缪', desc: '第一次备份知识宝库' },
        streak_3:    { icon: '🔥', name: '坚持达人', desc: '连续 3 天来学习' },
        quiz_1:      { icon: '🎯', name: '闯关新星', desc: '完成第一次复习闯关' },
        quiz_5:      { icon: '🏅', name: '复习达人', desc: '累计完成 5 次复习闯关' },
        offline_scholar: { icon: '📴', name: '断网也学习', desc: '没网的时候也坚持查了一道题' }
    };

    // ---------- DOM ----------
    const $ = (id) => document.getElementById(id);
    const questionInput = $('questionInput');
    const saveQuestionInput = $('saveQuestion');
    const saveAnswerInput = $('saveAnswer');
    const saveBtn = $('saveKnowledgeBtn');
    const knowledgeListEl = $('knowledgeList');
    const knowledgeCountEl = $('knowledgeCount');
    const photoInput = $('photoInput');
    const albumInput = $('albumInput');
    const photoPreview = $('photoPreview');
    const suggestionChips = $('suggestionChips');
    const customAiUrlInput = $('customAiUrl');
    const toastContainer = $('toastContainer');
    const rewardModal = $('rewardModal');
    const imageViewer = $('imageViewer');
    const viewerImg = $('viewerImg');
    const quizModal = $('quizModal');
    const quizBody = $('quizBody');
    const aiChatBox = $('aiChatBox');
    const aiInitStatus = $('aiInitStatus');
    const netTag = $('netTag');

    let uploadedPhotos = [];
    let quizState = null;

    // ---------- 内置 AI 状态（声明提升到此，初始化逻辑见后文） ----------
    let cloudClient = null;
    let aiModel = null;
    let aiAbortController = null;
    let lastAiAnswer = '';
    let lastAiQuestion = '';
    let aiInitPromise = null;   // 防止并发重复初始化
    let sdkLoadPromise = null;  // SDK 脚本加载等待

    /* ============================================================
     * 基础工具
     * ============================================================ */
    function todayStr() {
        const d = new Date();
        return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    }
    function fileDateStr() {
        const d = new Date();
        return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0') + '_' + String(d.getHours()).padStart(2, '0') + String(d.getMinutes()).padStart(2, '0');
    }
    function escapeHtml(text) {
        return String(text == null ? '' : text)
            .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    }
    function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }
    function newId() { return 'k_' + Date.now() + '_' + Math.random().toString(36).substr(2, 6); }
    function safeGet(key, fallback) {
        try { const v = localStorage.getItem(key); return v == null ? fallback : v; }
        catch (e) { return fallback; }
    }
    function safeSet(key, val) {
        try { localStorage.setItem(key, val); return true; }
        catch (e) { console.warn('本地存储写入失败', e); return false; }
    }
    function bytesOf(str) {
        try { return new Blob([str]).size; } catch (e) { return (str || '').length * 2; }
    }
    // 估算本地存储占用
    function storageUsage() {
        let total = 0;
        try {
            for (let i = 0; i < localStorage.length; i++) {
                const k = localStorage.key(i);
                total += bytesOf(k || '') + bytesOf(localStorage.getItem(k) || '');
            }
        } catch (e) {}
        return total;
    }
    function renderStorageBar() {
        const used = storageUsage();
        const pct = Math.min(100, Math.round(used / LOCAL_STORAGE_BUDGET * 100));
        const fill = $('storageFill');
        if (!fill) return;
        fill.style.width = Math.max(2, pct) + '%';
        fill.className = 'storage-fill' + (pct > 80 ? ' danger' : '');
        $('storageText').textContent = '本地存储已用 ' + (used / 1024).toFixed(0) + ' KB / 约 ' + (LOCAL_STORAGE_BUDGET / 1024) + ' KB（' + pct + '%）';
    }

    function showToast(msg, type) {
        const el = document.createElement('div');
        el.className = 'toast' + (type ? ' ' + type : '');
        el.innerHTML = msg;
        toastContainer.appendChild(el);
        requestAnimationFrame(() => el.classList.add('show'));
        setTimeout(() => {
            el.classList.remove('show');
            setTimeout(() => el.remove(), 320);
        }, 3200);
    }
    function showReward(emoji, title, text) {
        $('rewardEmoji').textContent = emoji;
        $('rewardTitle').textContent = title;
        $('rewardText').textContent = text;
        rewardModal.classList.add('show');
    }

    /* ============================================================
     * 数据迁移（v1 → v3）：不丢老数据，补齐新字段
     * ============================================================ */
    function migrateData() {
        const ver = parseInt(safeGet(DATA_VERSION_KEY, '1'), 10) || 1;
        if (ver < 2) {
            // v1 → v2：知识点补 subject / images 字段
            const items = loadKnowledgeRaw();
            let changed = false;
            items.forEach(it => {
                if (!it.subject) { it.subject = guessSubject(it.question + ' ' + (it.answer || '')); changed = true; }
                if (!Array.isArray(it.images)) { it.images = []; changed = true; }
                if (it.mastery == null) { it.mastery = 1; changed = true; }
            });
            if (changed) saveKnowledgeRaw(items);
        }
        if (ver < 3) {
            // v2 → v3：统计补新字段，初始化回收站
            const stats = loadStats();
            if (stats.offlineAsks == null) stats.offlineAsks = 0;
            saveStats(stats);
            if (safeGet(TRASH_KEY, null) == null) safeSet(TRASH_KEY, '[]');
        }
        if (ver < DATA_VERSION) safeSet(DATA_VERSION_KEY, String(DATA_VERSION));
        cleanTrash(true);
    }
    function guessSubject(text) {
        const t = String(text || '');
        const rules = [
            ['数学', ['方程', '函数', '三角形', '几何', '代数', '勾股', '证明', '分数', '百分比', '算术', '坐标系', '因式', '根号', 'π', '∠', '△']],
            ['物理', ['力', '电压', '电流', '电阻', '速度', '光', '浮力', '密度', '功率', '磁场', '杠杆', '压强', '热', '运动']],
            ['化学', ['化学', '元素', '分子', '原子', '反应', '溶液', '酸碱', '化合', '氧化', 'pH', '离子', '物质']],
            ['英语', ['english', '单词', '语法', '时态', '从句', 'verb', 'noun', '形容词', '介词', '字母']],
            ['语文', ['古诗', '文言', '作文', '阅读', '修辞', '作者', '词语', '句子', '段落', '成语', '背诵']],
            ['生物', ['细胞', '光合作用', '呼吸作用', '基因', '遗传', '生态', '植物', '动物', '人体']],
            ['历史', ['朝代', '战争', '历史', '革命', '皇帝', '条约', '世纪']],
            ['地理', ['气候', '地图', '经纬', '地形', '河流', '洋流', '国家', '省会']],
            ['政治', ['法律', '宪法', '权利', '义务', '道德', '社会主义', '国情']]
        ];
        let best = '其他', bestHit = 0;
        rules.forEach(([sub, kws]) => {
            let hit = 0;
            kws.forEach(k => { if (t.toLowerCase().indexOf(k.toLowerCase()) > -1) hit++; });
            if (hit > bestHit) { bestHit = hit; best = sub; }
        });
        return best;
    }

    /* ============================================================
     * 游戏化数据
     * ============================================================ */
    function loadStats() {
        const defaultStats = { xp: 0, achievements: [], lastActive: '', streak: 0, asks: 0, offlineAsks: 0, quizzesDone: 0 };
        try {
            const raw = localStorage.getItem(STATS_KEY);
            if (!raw) return defaultStats;
            return Object.assign(defaultStats, JSON.parse(raw));
        } catch (e) { return defaultStats; }
    }
    function saveStats(stats) {
        if (!safeSet(STATS_KEY, JSON.stringify(stats))) console.warn('游戏数据保存失败');
    }
    function levelFromXP(xp) { return Math.floor(xp / 100) + 1; }
    function titleForLevel(lv) { return LEVEL_TITLES[Math.min(lv - 1, LEVEL_TITLES.length - 1)]; }

    function renderHUD() {
        const stats = loadStats();
        const lv = levelFromXP(stats.xp);
        const cur = stats.xp % 100;
        $('levelNum').textContent = lv;
        $('levelTitle').textContent = titleForLevel(lv);
        $('xpFill').style.width = cur + '%';
        $('xpText').textContent = cur + ' / 100 XP（累计 ' + stats.xp + '）';
        $('streakDays').textContent = stats.streak;
        renderBadges(stats);
    }
    function renderBadges(stats) {
        const bar = $('badgesBar');
        bar.innerHTML = '<span class="badges-label">🏅 我的勋章</span>';
        Object.keys(ACHIEVEMENTS).forEach((key) => {
            const a = ACHIEVEMENTS[key];
            const unlocked = stats.achievements.indexOf(key) > -1;
            const el = document.createElement('span');
            el.className = 'badge-item' + (unlocked ? '' : ' locked');
            el.title = a.desc;
            el.innerHTML = '<span class="ico">' + (unlocked ? a.icon : '🔒') + '</span>' + a.name;
            bar.appendChild(el);
        });
    }
    function unlockAchievement(key) {
        if (!ACHIEVEMENTS[key]) return;
        const stats = loadStats();
        if (stats.achievements.indexOf(key) > -1) return;
        stats.achievements.push(key);
        saveStats(stats);
        renderHUD();
        const a = ACHIEVEMENTS[key];
        showToast('🏅 解锁新勋章：<b>' + a.icon + ' ' + a.name + '</b><br>' + a.desc, 'success');
        const badgeEls = $('badgesBar').querySelectorAll('.badge-item');
        const idx = Object.keys(ACHIEVEMENTS).indexOf(key);
        if (badgeEls[idx]) {
            badgeEls[idx].classList.add('pop');
            setTimeout(() => badgeEls[idx].classList.remove('pop'), 700);
        }
    }
    function addXP(amount) {
        const stats = loadStats();
        const oldLevel = levelFromXP(stats.xp);
        stats.xp += amount;
        saveStats(stats);
        renderHUD();
        const newLevel = levelFromXP(stats.xp);
        if (newLevel > oldLevel) {
            showReward('🎉', '升级到 Lv.' + newLevel + '！', '新称号：' + titleForLevel(newLevel) + '，继续加油！');
        }
    }

    // 签到：页面加载检查一次 + 每 30 秒检查是否跨天
    let lastSignedDay = null;
    function checkDailyLogin() {
        const today = todayStr();
        if (lastSignedDay === today) return;
        const stats = loadStats();
        if (stats.lastActive === today) { lastSignedDay = today; return; }
        const y = new Date(Date.now() - 86400000);
        const yStr = y.getFullYear() + '-' + String(y.getMonth() + 1).padStart(2, '0') + '-' + String(y.getDate()).padStart(2, '0');
        stats.streak = (stats.lastActive === yStr) ? (stats.streak + 1) : 1;
        stats.lastActive = today;
        stats.xp += 10;
        saveStats(stats);
        lastSignedDay = today;
        renderHUD();
        if (stats.streak >= 3) unlockAchievement('streak_3');
        showToast('👋 今天也来学习啦！签到 <b>+10 XP</b>，连续 <b>' + stats.streak + '</b> 天～', 'success');
    }

    /* ============================================================
     * 年级（下拉菜单） + 主题
     * ============================================================ */
    let currentGrade = safeGet(GRADE_KEY, '初二');
    if (GRADES.indexOf(currentGrade) < 0) currentGrade = '初二';

    function systemPrompt() {
        return '你是一位耐心、亲切的' + currentGrade + '家教老师，正在辅导一名' + currentGrade + '学生。' +
            '请用符合' + currentGrade + '知识范围的简单易懂的中文讲解，分步骤说明思路和理由，善用生活化的比喻。' +
            '【输出格式要求，非常重要】全部使用纯文本，绝对不要使用任何 Markdown 符号：' +
            '不要用 ** 或 * 加粗，不要用 # 标题，不要用 - 或 1. 做列表符号（直接用"第一步、"、"①"这类中文序号），' +
            '不要用反引号、不要用 > 引用、不要用表格、不要用分隔线。换行直接回车即可。' +
            '【配图要求】遇到数轴与绝对值、行程相遇、几何图形与辅助线、受力分析、电路图、进退位竖式、' +
            '实验装置、知识结构这类"看图更好懂"的内容，请在讲解中插入一张图，用下面格式单独占一行：' +
            '```mermaid\ngraph LR\n  A[开始] --> B{判断}\n``` ' +
            '图要简单清晰，节点文字用中文且尽量短，只用 graph / flowchart / sequenceDiagram / pie 这几种。' +
            '纯文字就能讲清的概念不用配图。讲解完给出关键知识点总结和易错点提醒。' +
            '如果题目是图片，请仔细读图后再解答。回答要鼓励学生，语气温暖。';
    }

    function renderGrade() { $('gradeLabel').textContent = currentGrade; }

    function buildGradeMenu() {
        const menu = $('gradeMenu');
        menu.innerHTML = '';
        GRADES.forEach(g => {
            const b = document.createElement('button');
            b.className = (g === currentGrade ? 'active' : '');
            b.innerHTML = '<span>' + g + '</span><span class="tick">✔</span>';
            b.addEventListener('click', (e) => {
                e.stopPropagation();
                currentGrade = g;
                safeSet(GRADE_KEY, g);
                renderGrade();
                buildGradeMenu();
                closeGradeMenu();
                showToast('🎒 已切换到 <b>' + g + '</b>，AI 会按这个年级的难度讲解', 'success');
            });
            menu.appendChild(b);
        });
    }
    function closeGradeMenu() { $('gradeMenu').classList.remove('show'); }
    function toggleGradeMenu(e) {
        e.stopPropagation();
        const menu = $('gradeMenu');
        const isOpen = menu.classList.contains('show');
        if (isOpen) closeGradeMenu(); else { buildGradeMenu(); menu.classList.add('show'); }
    }

    // 夜间模式
    function applyTheme(t) {
        if (t === 'dark') document.body.classList.add('dark');
        else document.body.classList.remove('dark');
        safeSet(THEME_KEY, t || 'light');
        $('themeToggle').textContent = (t === 'dark') ? '☀️' : '🌙';
        // mermaid 跟着换主题
        if (window.mermaid) {
            try { window.mermaid.initialize({ startOnLoad: false, theme: (t === 'dark') ? 'dark' : 'default', securityLevel: 'loose' }); } catch (e) {}
        }
    }
    function toggleTheme() {
        applyTheme(document.body.classList.contains('dark') ? 'light' : 'dark');
        // 已渲染的图按新主题重画
        document.querySelectorAll('.ai-mermaid[data-code]').forEach(box => {
            renderMermaidInto(box, box.getAttribute('data-code'));
        });
    }

    /* ============================================================
     * 网络状态 + 离线标签
     * ============================================================ */
    function renderNetTag(offline) {
        if (!netTag) return;
        if (offline) { netTag.className = 'net-tag offline'; netTag.textContent = '📴 离线模式（本地题库）'; }
        else { netTag.className = 'net-tag online'; netTag.textContent = '🟢 在线'; }
    }
    function handleOffline(e) {
        renderNetTag(true);
        showToast('📡 网络断开了，别担心：内置 AI 会尝试用本地题库帮你查高频考点', 'warn');
        if (aiModel) { aiModel.__offlineUntil = Date.now() + 60000; }
    }
    function handleOnline() {
        renderNetTag(false);
        showToast('🟢 网络恢复啦！可以继续使用 AI 小老师～', 'success');
        if (cloudClient && !aiModel) initCloud();
    }

    /* ============================================================
     * 离线本地题库
     * ============================================================ */
    function searchOffline(question) {
        const bank = (window.OFFLINE_QA || []);
        const q = String(question || '').toLowerCase();
        let best = null, bestScore = 0;
        bank.forEach(item => {
            let score = 0;
            if (q.indexOf(item.subject.toLowerCase()) > -1) score += 1;
            item.tags.forEach(t => {
                const tl = t.toLowerCase();
                if (q.indexOf(tl) > -1) score += 3;
                else if (tl.length >= 2 && tl.indexOf(q) > -1 && q.length >= 2) score += 1;
            });
            // 逐字重合度（应对口语化提问）
            let hit = 0;
            item.tags.forEach(t => {
                for (let i = 0; i < t.length - 1; i++) {
                    if (q.indexOf(t.substr(i, 2)) > -1) hit++;
                }
            });
            score += Math.min(2, Math.floor(hit / 3));
            if (score > bestScore) { bestScore = score; best = item; }
        });
        return bestScore >= 3 ? best : null;
    }
    function offlineAnswer(question) {
        const hit = searchOffline(question);
        const head = '📴 当前是离线模式，先从内置的高频考点库里帮你找了一条最接近的：\n\n';
        if (!hit) {
            return head + '这次没在本地题库里找到匹配的题目。\n\n可以试试：\n① 把问题换个说法，比如直接写考点名称（例："一元二次方程"、"光的反射"）；\n② 等网络恢复后再问一次，AI 小老师能针对你的具体题目详细讲解。';
        }
        let out = head + '【' + hit.subject + '】' + hit.title + '\n\n' + hit.answer + '\n\n💡 ' + hit.tips +
            '\n\n———\n联网后我可以针对你拍的这道题一步步讲，那时候更准哦～';
        return out;
    }
    function showOfflineFallback(question) {
        const box = document.createElement('div');
        box.className = 'ai-error-box';
        box.innerHTML = escapeHtml(offlineAnswer(question)).replace(/\n/g, '<br>') +
            '<br><button class="retry-btn">🔄 联网后重试</button>';
        box.querySelector('.retry-btn').addEventListener('click', () => { box.remove(); askBuiltInAI(); });
        aiChatBox.appendChild(box);
        aiChatBox.scrollTop = aiChatBox.scrollHeight;
        const stats = loadStats();
        stats.offlineAsks = (stats.offlineAsks || 0) + 1;
        saveStats(stats);
        unlockAchievement('offline_scholar');
    }

    /* ============================================================
     * AI 文本清洗：去掉 Markdown 符号，避免星号干扰孩子阅读
     * ============================================================ */
    function stripMarkdown(src) {
        if (!src) return '';
        let s = String(src);
        // 代码块整体保留内容、去掉围栏
        s = s.replace(/```[a-zA-Z0-9_+-]*[ \t]*\r?\n?/g, '');
        // 图片 / 链接 → 只留文字
        s = s.replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1');
        s = s.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1');
        const lines = s.split(/\r?\n/);
        const out = [];
        lines.forEach(raw => {
            let t = raw;
            // 标题符号
            t = t.replace(/^\s{0,3}#{1,6}\s*/, '');
            // 引用 / 列表符号
            t = t.replace(/^\s*>\s*/, '');
            t = t.replace(/^\s*[-*•·]\s+/, '');
            t = t.replace(/^\s*(\d{1,2})[.)]\s+/, '$1、');
            // 行内强调符号（成对或单个都去掉）
            t = t.replace(/\*\*\*/g, '').replace(/___/g, '');
            t = t.replace(/\*\*/g, '').replace(/__/g, '');
            t = t.replace(/~~/g, '');
            t = t.replace(/`/g, '');
            t = t.replace(/(?<![A-Za-z0-9])\*(?!\s)/g, '').replace(/(?<!\s)\*(?![A-Za-z0-9])/g, '');
            t = t.replace(/\*/g, '');
            // 表格分隔行 / 水平线 直接丢弃
            if (/^\s*\|?\s*:?-+:?\s*(\|\s*:?-+:?\s*)+\|?\s*$/.test(raw)) return;
            if (/^\s*(-{3,}|\*{3,}|_{3,})\s*$/.test(raw)) return;
            // 表格行 → 用空格连接
            if (t.indexOf('|') > -1) {
                t = t.replace(/^\s*\|/, '').replace(/\|\s*$/, '').replace(/\s*\|\s*/g, '　');
            }
            // 全角标点前多余空格清理
            t = t.replace(/[ \t]+([，。！？；：、）」』】])/g, '$1');
            t = t.replace(/([（「『【])[ \t]+/g, '$1');
            t = t.replace(/[ \t]{2,}/g, ' ');
            out.push(t.replace(/\s+$/, ''));
        });
        // 压缩连续空行
        const res = [];
        out.forEach(l => {
            if (l === '' && res.length && res[res.length - 1] === '') return;
            res.push(l);
        });
        return res.join('\n').replace(/^\n+/, '').replace(/\n+$/, '');
    }

    /* ============================================================
     * Mermaid 配图渲染
     * ============================================================ */
    let mermaidReady = false;
    let mermaidTimer = null;
    function ensureMermaid() {
        if (mermaidReady && window.mermaid) return Promise.resolve(true);
        if (window.mermaid) { mermaidReady = true; return Promise.resolve(true); }
        return new Promise(resolve => {
            let tries = 0;
            clearInterval(mermaidTimer);
            mermaidTimer = setInterval(() => {
                tries++;
                if (window.mermaid) { clearInterval(mermaidTimer); mermaidReady = true; resolve(true); }
                else if (tries >= 25) { clearInterval(mermaidTimer); resolve(false); } // 约 12.5s
            }, 500);
        });
    }
    function renderMermaidInto(box, code) {
        if (!code || !code.trim()) return;
        box.setAttribute('data-code', code);
        ensureMermaid().then(ok => {
            if (!ok) {
                box.className = 'ai-mermaid-fallback';
                box.textContent = '📊 这里本来有一张示意图，但需要联网才能画出来～联网后刷新页面就能看到啦。';
                return;
            }
            const id = 'mmd' + Date.now() + '_' + Math.floor(Math.random() * 1000);
            window.mermaid.render(id, code).then(({ svg }) => {
                box.className = 'ai-mermaid';
                box.innerHTML = svg;
            }).catch(() => {
                // 语法出错就安静降级，不把乱码给孩子看
                box.className = 'ai-mermaid-fallback';
                box.textContent = '📊 这张示意图没能画出来，不过下面的文字讲解是完整的，照着看一样能懂～';
            });
        });
    }
    // 把含 ```mermaid 的文本切成【文本 / 图】片段
    function extractMermaid(text) {
        const parts = [];
        const re = /```(?:mermaid|flowchart|graph)[ \t]*\r?\n([\s\S]*?)```/g;
        let last = 0, m;
        while ((m = re.exec(text)) !== null) {
            if (m.index > last) parts.push({ type: 'text', value: text.slice(last, m.index) });
            parts.push({ type: 'mermaid', value: (m[1] || '').trim() });
            last = re.lastIndex;
        }
        if (last < text.length) parts.push({ type: 'text', value: text.slice(last) });
        return parts;
    }
    function renderMixedContent(container, rawText) {
        container.innerHTML = '';
        const parts = extractMermaid(String(rawText || ''));
        if (!parts.length) { container.textContent = ''; return; }
        parts.forEach(p => {
            if (p.type === 'text') {
                const clean = stripMarkdown(p.value);
                if (!clean.trim()) return;
                const span = document.createElement('span');
                span.textContent = clean;
                container.appendChild(span);
            } else {
                const box = document.createElement('div');
                container.appendChild(box);
                renderMermaidInto(box, p.value);
            }
        });
        if (!container.childNodes.length) container.textContent = stripMarkdown(rawText);
    }

    function setAiStatus(msg) {
        if (!aiInitStatus) return;
        if (!msg) { aiInitStatus.style.display = 'none'; return; }
        aiInitStatus.style.display = 'block';
        aiInitStatus.className = 'ai-status warn';
        aiInitStatus.innerHTML = msg;
    }

    function ensureSdkLoaded() {
        if (typeof WorkBuddyCloud !== 'undefined') return Promise.resolve(true);
        if (sdkLoadPromise) return sdkLoadPromise;
        sdkLoadPromise = new Promise(resolve => {
            let tries = 0;
            const timer = setInterval(() => {
                tries++;
                if (typeof WorkBuddyCloud !== 'undefined') { clearInterval(timer); resolve(true); }
                else if (window.__sdkLoadFailed || tries >= 40) { clearInterval(timer); resolve(false); } // 加载失败或约 20s 超时
            }, 500);
        });
        return sdkLoadPromise;
    }

    async function initCloud(opts) {
        const o = opts || {};
        if (aiModel && cloudClient) return true;
        if (aiInitPromise) return aiInitPromise;

        aiInitPromise = (async () => {
            const maxRetries = o.silent ? 1 : 3;
            for (let attempt = 0; attempt <= maxRetries; attempt++) {
                const ready = await ensureSdkLoaded();
                if (!ready) {
                    if (!o.silent) setAiStatus('⏳ AI 小老师正在上线…正在检查网络，请稍候');
                    if (attempt === maxRetries) {
                        setAiStatus('⚠️ AI 模块没加载成功。请检查网络后点这里 <a href="javascript:location.reload()" style="font-weight:800;">刷新页面</a>；外部 AI 跳转仍可正常使用。');
                        return false;
                    }
                    await sleep(1000 * (attempt + 1));
                    continue;
                }
                try {
                    if (!cloudClient) {
                        cloudClient = WorkBuddyCloud.createWorkBuddyCloud({
                            endpoint: CLOUD_CONFIG.endpoint,
                            oauthRelayBaseUrl: CLOUD_CONFIG.oauthRelayBaseUrl,
                            publishableKey: CLOUD_CONFIG.publishableKey
                        });
                    }
                    if (!o.silent) setAiStatus('⏳ AI 小老师正在上线' + '<span class="ai-dots"><i></i><i></i><i></i></span>');
                    const models = await cloudClient.llm.models.list();
                    const usable = (models || []).filter(m => m.disabled !== true);
                    if (!usable.length) {
                        setAiStatus('⚠️ 暂时没有可用的 AI 模型，请稍后再问。外部 AI 跳转仍可正常使用。');
                        return false;
                    }
                    aiModel = usable[0];
                    setAiStatus('');
                    return true;
                } catch (e) {
                    console.warn('云服务初始化失败（第 ' + (attempt + 1) + ' 次）', e);
                    if (!o.silent) setAiStatus('⏳ 连接 AI 小老师有点慢，正在重试（第 ' + (attempt + 1) + ' 次）…');
                    if (attempt === maxRetries) {
                        if (!navigator.onLine) {
                            setAiStatus('📡 好像断网了，请连上网络后再问；外部 AI 跳转也可正常使用。');
                        } else {
                            setAiStatus('⚠️ AI 小老师暂时没连上。可以稍后点「直接问 AI 小老师」重试，或换用下方外部 AI。');
                        }
                        return false;
                    }
                    await sleep(900 * (attempt + 1));
                }
            }
            return false;
        })();

        try { return await aiInitPromise; }
        finally { aiInitPromise = null; }
    }

    // 网络恢复时自动重新初始化（此时还没成功连上过）
    window.addEventListener('online', () => {
        // 重连逻辑统一由 handleOnline 处理（见文末）
    });

    // ---------- 工具 ----------

    function appendAiText(text, className) {
        const span = document.createElement('span');
        span.className = 'ai-msg' + (className ? ' ' + className : '');
        span.textContent = text;
        aiChatBox.appendChild(span);
        aiChatBox.scrollTop = aiChatBox.scrollHeight;
        return span;
    }
    // 流式中的文本：先把 mermaid 代码块藏起来（显示"正在画图…"），其余文字实时清洗输出
    function renderStreamingText(live, text) {
        const hold = [];
        const masked = String(text || '').replace(/```(?:mermaid|flowchart|graph)[ \t]*\r?\n[\s\S]*?```/g, function (m) {
            hold.push(m);
            return '\n@@MERMAID' + hold.length + '@@\n';
        });
        renderMixedContent(live, masked);
        const ph = live.querySelectorAll('.ai-live, span');
        // 占位符换成提示语，回答结束后再正式画
        live.innerHTML = '';
        const parts = extractMermaid(String(text || ''));
        parts.forEach(function (p) {
            if (p.type === 'text') {
                const clean = stripMarkdown(p.value).replace(/@@MERMAID(\d+)@@/g, '\n📊 正在画这张图…\n');
                if (!clean.trim()) return;
                const s = document.createElement('span');
                s.textContent = clean;
                live.appendChild(s);
            } else {
                const box = document.createElement('div');
                box.className = 'ai-mermaid';
                box.textContent = '📊 正在画这张图…';
                live.appendChild(box);
            }
        });
    }

    function aiErrorText(err) {
        const code = (err && err.error && err.error.code) || '';
        if (code.indexOf('quota_') === 0) return '😅 AI 用得有点多啦，额度暂时用完了，请稍后再试。';
        if (code.indexOf('auth_') === 0) return '⚠️ 连接验证失败，请刷新页面重试。';
        if (code.indexOf('gateway_') === 0 || code.indexOf('model_') === 0) return '🔧 AI 服务暂时开小差了，请稍后点「直接问」重试。';
        return '⚠️ 出了点小问题，请稍后重试。';
    }

    // 友好的错误展示 + 一键重试
    function showAiError(e) {
        const box = document.createElement('div');
        box.className = 'ai-error-box';
        const code = (e && e.error && String(e.error.code)) || '';
        let msg;
        if (!navigator.onLine) msg = '📡 好像断网了，连上网络后再问一次就好～';
        else if (code.indexOf('quota_') === 0) msg = '😅 AI 今天用得有点多，额度暂时用完啦，过一会儿再问我吧。';
        else if (code.indexOf('auth_') === 0) msg = '🔑 连接验证没通过，刷新页面后再试一次吧。';
        else msg = '🔧 AI 小老师这会儿有点忙，没能答上来。可以点下面按钮再试一次，或换用下方的外部 AI。';
        box.innerHTML = msg + '<br><button class="retry-btn">🔄 再问一次</button>';
        box.querySelector('.retry-btn').addEventListener('click', () => { box.remove(); askBuiltInAI(); });
        aiChatBox.appendChild(box);
        aiChatBox.scrollTop = aiChatBox.scrollHeight;
    }

    async function askBuiltInAI() {
        const question = questionInput.value.trim();
        const hasPhotos = uploadedPhotos.length > 0;
        if (!question && !hasPhotos) {
            showToast('请先拍照上传题目，或者写下你的问题', 'warn');
            questionInput.focus();
            return;
        }
        if ($('askAiBtn').disabled) return; // 防止重复点击

        $('askAiBtn').disabled = true;
        $('stopAiBtn').style.display = 'none';
        $('aiAnswerToolbar').style.display = 'none';
        lastAiAnswer = '';
        let thinking = null;

        // 1) 确保连接（内部已带重试）
        if (!cloudClient || !aiModel) {
            setAiStatus('⏳ 正在连接 AI 小老师<span class="ai-dots"><i></i><i></i><i></i></span>');
            const ok = await initCloud();
            if (!ok) {
                $('askAiBtn').disabled = false;
                if (!navigator.onLine || (aiModel && aiModel.__offlineUntil && aiModel.__offlineUntil > Date.now())) {
                    appendAiText('🙋 我的问题：' + ((uploadedPhotos.length ? '📸 [题目图片] ' : '') + (questionInput.value.trim() || '请帮我看看这道题')) + '\n\n', 'my-question');
                    showOfflineFallback(questionInput.value.trim());
                    $('aiAnswerToolbar').style.display = 'flex';
                } else {
                    showToast('AI 小老师还没连上，可以稍后重试或用外部 AI', 'warn');
                }
                return;
            }
        }

        lastAiQuestion = question || '请帮我看看这道题怎么做？';
        const qDisplay = (hasPhotos ? '📸 [题目图片] ' : '') + lastAiQuestion;
        aiChatBox.innerHTML = '';
        appendAiText('🙋 我的问题：' + qDisplay + '\n\n', 'my-question');

        // 2) 思考中状态（带动画）
        function showThinking(text) {
            if (thinking && thinking.parentNode) thinking.remove();
            thinking = document.createElement('div');
            thinking.className = 'ai-thinking';
            thinking.innerHTML = text + '<span class="ai-dots"><i></i><i></i><i></i></span>';
            aiChatBox.appendChild(thinking);
            aiChatBox.scrollTop = aiChatBox.scrollHeight;
        }
        showThinking('🤔 AI 小老师正在思考');
        $('stopAiBtn').style.display = 'block';

        // 组装消息：有图片且模型支持就用多模态
        let userContent;
        if (hasPhotos && aiModel.supportsImages === true) {
            const parts = [{ type: 'text', text: lastAiQuestion }];
            uploadedPhotos.forEach(dataUrl => parts.push({ type: 'image_url', image_url: { url: dataUrl } }));
            userContent = parts;
        } else {
            let text = lastAiQuestion;
            if (hasPhotos) text = '（我上传了题目图片，但请让我描述：' + text + '）';
            userContent = text;
        }

        // 3) 单次请求（流式）
        async function requestOnce(signal) {
            const stream = await cloudClient.llm.chat.completions.create({
                model: aiModel.id,
                messages: [
                    { role: 'system', content: systemPrompt() },
                    { role: 'user', content: userContent }
                ],
                stream: true,
                temperature: 0.7,
                signal: signal
            });
            let text = '';
            let first = true;
            let live = null;
            let lastRender = 0;
            for await (const chunk of stream) {
                const delta = chunk.choices[0] && chunk.choices[0].delta;
                if (!delta || !delta.content) continue;
                if (first) { if (thinking) { thinking.remove(); thinking = null; } first = false; }
                text += delta.content;
                lastAiAnswer = text;
                if (!live) live = appendAiText('', 'ai-live ai-streaming');
                // 流式期间只刷文字（图等回答结束再画，避免过程中反复重绘）
                const now = Date.now();
                if (now - lastRender > 90 || /```/.test(delta.content)) {
                    renderStreamingText(live, text);
                    lastRender = now;
                    aiChatBox.scrollTop = aiChatBox.scrollHeight;
                }
            }
            if (live) {
                renderMixedContent(live, text);   // 结束后整体重排：文字清洗 + 插入配图
                live.classList.remove('ai-streaming');
            }
            aiChatBox.scrollTop = aiChatBox.scrollHeight;
            return text;
        }

        const MAX_Q_RETRIES = 2; // 网络类错误最多自动重试 2 次（共 3 次尝试）
        try {
            for (let attempt = 0; attempt <= MAX_Q_RETRIES; attempt++) {
                aiAbortController = new AbortController();
                const signal = aiAbortController.signal;
                try {
                    const text = await requestOnce(signal);
                    if (text && text.trim()) {
                        const live = aiChatBox.querySelector('.ai-live');
                        if (live) live.classList.remove('ai-streaming');
                        $('aiAnswerToolbar').style.display = 'flex';
                        const stats = loadStats();
                        stats.asks = (stats.asks || 0) + 1;
                        saveStats(stats);
                        addXP(5);
                        unlockAchievement('first_ask');
                        return;
                    }
                    throw new Error('empty_answer'); // 空回复也走重试
                } catch (e) {
                    if (e && e.name === 'AbortError') {
                        if (thinking) { thinking.remove(); thinking = null; }
                        const live = aiChatBox.querySelector('.ai-live');
                        if (live) live.classList.remove('ai-streaming');
                        if (lastAiAnswer) appendAiText('\n\n（已停止）', '');
                        else appendAiText('（已停止）', '');
                        if (lastAiAnswer.trim()) $('aiAnswerToolbar').style.display = 'flex';
                        return;
                    }
                    const c = (e && e.error && String(e.error.code)) || '';
                    const noRetry = c.indexOf('quota_') === 0 || c.indexOf('auth_') === 0;
                    if (attempt < MAX_Q_RETRIES && !noRetry) {
                        lastAiAnswer = '';
                        showThinking('🔄 没连稳，正在自动重试（第 ' + (attempt + 1) + ' 次）');
                        await sleep(900 * (attempt + 1));
                        aiChatBox.innerHTML = '';
                        appendAiText('🙋 我的问题：' + qDisplay + '\n\n', 'my-question');
                        continue;
                    }
                    if (thinking) { thinking.remove(); thinking = null; }
                    if ((!navigator.onLine || (aiModel && aiModel.__offlineUntil && aiModel.__offlineUntil > Date.now())) && !lastAiAnswer.trim()) {
                        showOfflineFallback(lastAiQuestion);
                    } else {
                        showAiError(e);
                    }
                    if (lastAiAnswer.trim()) $('aiAnswerToolbar').style.display = 'flex';
                    return;
                }
            }
        } finally {
            $('askAiBtn').disabled = false;
            $('stopAiBtn').style.display = 'none';
            aiAbortController = null;
        }
    }

    // ---------- AI 提问 ----------
    function buildQuestionText() {
        const question = questionInput.value.trim();
        const hasPhotos = uploadedPhotos.length > 0;
        if (!question && !hasPhotos) return '';
        let text = question || '请帮我看看这道题怎么做？';
        if (question && hasPhotos) text += '\n\n（我还上传了题目图片，请结合图片一起解答）';
        return text;
    }

    async function handleAiButtonClick(aiType) {
        const text = buildQuestionText();
        if (!text) { alert('请先拍照上传题目，或者输入文字问题。'); return; }

        let link = AI_LINKS[aiType];
        if (aiType === 'custom') {
            link = (customAiUrlInput.value || '').trim();
            if (!link) {
                showToast('⚠️ 请先在上面的"自定义网址"框里填入 AI 网站地址', 'warn');
                customAiUrlInput.focus();
                return;
            }
            if (!/^https?:\/\//i.test(link)) link = 'https://' + link;
            try { localStorage.setItem(CUSTOM_URL_KEY, customAiUrlInput.value.trim()); } catch (e) {}
        }

        const result = await smartCopyForAI(text);
        if (link) window.open(link, '_blank');

        const stats = loadStats();
        stats.asks = (stats.asks || 0) + 1;
        saveStats(stats);
        addXP(5);
        unlockAchievement('first_ask');

        if (result.textCopied && result.imageCopied) {
            aiHint.innerHTML = '✅ 已复制 <b>文字问题 + 第一张图片</b>，并打开 <b>' + AI_NAMES[aiType] + '</b>！去对话框按 <b>Ctrl+V</b>（手机长按粘贴）试试～<br>还有更多图片？点图片上的 📋 逐张复制粘贴。';
            showToast('🚀 出发去 <b>' + AI_NAMES[aiType] + '</b>！文字和第一张图片已复制，粘贴试试～', 'success');
        } else if (result.textCopied) {
            aiHint.innerHTML = '✅ 文字问题已复制，已打开 <b>' + AI_NAMES[aiType] + '</b>。图片请点图片上的 📋 或下方"复制图片"按钮，再粘贴到对话框。';
            showToast('✅ 文字已复制！图片请点 📋 按钮复制后再粘贴', 'warn');
        } else {
            aiHint.innerHTML = '⚠️ 自动复制失败，请手动选中问题文字复制，图片请点 📋 按钮复制。';
            showToast('⚠️ 自动复制失败，请手动复制内容', 'warn');
        }
        setTimeout(() => {
            aiHint.innerHTML = '⚡ 点 AI 按钮会自动复制【文字 + 第一张图片】并打开对应网站，到 AI 对话框按 <b>Ctrl+V</b>（手机长按粘贴）就能把内容贴进去。还有更多图片？点图片上的 📋 逐张复制粘贴即可。';
        }, 12000);
    }

    function handleSuggestionClick(promptText) {
        const current = questionInput.value.trim();
        questionInput.value = current ? current + ' ' + promptText : promptText;
        questionInput.focus();
    }

    // 逐张复制全部图片：提示用户一张一张粘贴
    async function copyAllPhotos() {
        if (!uploadedPhotos.length) { showToast('还没有上传图片哦', 'warn'); return; }
        showToast('📚 共 ' + uploadedPhotos.length + ' 张图片，会依次复制。每复制一张就去 AI 粘贴一次，按提示操作～', 'warn');
        for (let i = 0; i < uploadedPhotos.length; i++) {
            const ok = await copyOneImage(i);
            if (!ok) break;
            if (i < uploadedPhotos.length - 1) {
                const go = confirm('第 ' + (i + 1) + ' 张图片已复制！\n\n请现在去 AI 对话框按 Ctrl+V 粘贴这一张。\n粘贴完成后点"确定"，继续复制第 ' + (i + 2) + ' 张。');
                if (!go) break;
            }
        }
    }

    /* ============================================================
     * 知识库（带图片持久化 + 学科标签）
     * ============================================================ */
    let knowledgeCache = null;
    function loadKnowledgeRaw() {
        try {
            const s = localStorage.getItem(STORAGE_KEY);
            if (!s) return [];
            const d = JSON.parse(s);
            return Array.isArray(d) ? d : [];
        } catch (e) { console.warn('读取知识库失败', e); return []; }
    }
    function saveKnowledgeRaw(items) {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
            knowledgeCache = items;
            return true;
        } catch (e) {
            // 存不下时提示，而不是让数据悄悄丢失
            const kb = (bytesOf(JSON.stringify(items)) / 1024).toFixed(0);
            showToast('😥 本地空间不够了（这条知识库约 ' + kb + ' KB）。建议删掉几张带图的旧题目，或先导出备份。', 'warn');
            console.error('知识库保存失败', e);
            return false;
        }
    }
    function loadKnowledge() {
        if (knowledgeCache) return knowledgeCache;
        knowledgeCache = loadKnowledgeRaw();
        return knowledgeCache;
    }
    function normalizeItem(it) {
        return {
            id: it.id || newId(),
            question: String(it.question || '未命名题目'),
            answer: String(it.answer || ''),
            createdAt: it.createdAt || Date.now(),
            mastery: it.mastery || 1,
            wrongCount: it.wrongCount || 0,
            subject: it.subject || guessSubject(it.question + ' ' + (it.answer || '')),
            images: Array.isArray(it.images) ? it.images.slice(0, 3) : []
        };
    }

    function plainBlock(text) {
        const span = document.createElement('span');
        span.textContent = text;
        return span;
    }

    /* ---------- 回收站 ---------- */
    function loadTrash() {
        try {
            const d = JSON.parse(safeGet(TRASH_KEY, '[]'));
            return Array.isArray(d) ? d : [];
        } catch (e) { return []; }
    }
    function saveTrash(list) { safeSet(TRASH_KEY, JSON.stringify(list)); }
    // 清理超过 30 天的删除项（silent=启动时静默清理）
    function cleanTrash(silent) {
        const list = loadTrash();
        const limit = Date.now() - TRASH_KEEP_DAYS * 86400000;
        const keep = list.filter(x => (x.deletedAt || 0) > limit);
        if (keep.length !== list.length) {
            saveTrash(keep);
            if (!silent) showToast('🧹 已清理 ' + (list.length - keep.length) + ' 条超过 ' + TRASH_KEEP_DAYS + ' 天的回收站记录', 'warn');
        }
        return keep.length;
    }
    function renderTrash() {
        const bar = $('trashBar');
        if (!bar) return;
        const list = loadTrash().sort((a, b) => (b.deletedAt || 0) - (a.deletedAt || 0));
        if (!list.length) {
            bar.innerHTML = '<span>🗑️ 回收站是空的（删除的题目会先放这里，' + TRASH_KEEP_DAYS + ' 天后自动清理）</span>';
            return;
        }
        let html = '<span>🗑️ 回收站 ' + list.length + ' 条（' + TRASH_KEEP_DAYS + ' 天后自动清理）</span>';
        bar.innerHTML = html;
        list.forEach(t => {
            const row = document.createElement('div');
            row.className = 'trash-item';
            row.innerHTML = '<span class="subj-tag">' + escapeHtml(t.subject || '其他') + '</span>' +
                '<span class="t-q">' + escapeHtml(t.question || '未命名') + '</span>';
            const rb = document.createElement('button');
            rb.textContent = '↩️ 恢复';
            rb.addEventListener('click', () => restoreFromTrash(t.id));
            const db = document.createElement('button');
            db.className = 'del';
            db.textContent = '彻底删除';
            db.addEventListener('click', () => purgeFromTrash(t.id));
            row.appendChild(rb); row.appendChild(db);
            bar.appendChild(row);
        });
    }
    function deleteKnowledgeItem(id) {
        if (!confirm('先放进回收站？' + TRASH_KEEP_DAYS + ' 天内可以在下面恢复，到期自动清理。')) return;
        const items = loadKnowledge();
        const target = items.find(x => x.id === id);
        if (!target) return;
        saveKnowledgeRaw(items.filter(x => x.id !== id));
        const trash = loadTrash();
        trash.push(Object.assign({}, target, { deletedAt: Date.now() }));
        saveTrash(trash);
        renderKnowledgeList();
        renderTrash();
        renderStorageBar();
        showToast('🗑️ 已放进回收站，可以点"恢复"找回', 'warn');
    }
    function restoreFromTrash(id) {
        const trash = loadTrash();
        const item = trash.find(x => x.id === id);
        if (!item) return;
        saveTrash(trash.filter(x => x.id !== id));
        const items = loadKnowledge();
        const copy = normalizeItem(item);
        copy.id = newId();  // 避免和现存 id 撞车
        copy.deletedAt = 0;
        items.push(copy);
        saveKnowledgeRaw(items);
        renderKnowledgeList();
        renderTrash();
        renderStorageBar();
        showToast('↩️ 已恢复到知识宝库', 'success');
    }
    function purgeFromTrash(id) {
        if (!confirm('彻底删除后就找不回来了，确定吗？')) return;
        saveTrash(loadTrash().filter(x => x.id !== id));
        renderTrash();
        showToast('已彻底删除', 'warn');
    }
    function clearTrashAll() {
        if (!loadTrash().length) { showToast('回收站已经是空的啦', 'warn'); return; }
        if (!confirm('清空回收站？里面的题目将永久删除。')) return;
        saveTrash([]);
        renderTrash();
        showToast('🧹 回收站已清空', 'warn');
    }

    /* ---------- 学科筛选 ---------- */
    let subjectFilter = '全部';
    function usedSubjects() {
        const set = {};
        loadKnowledge().forEach(it => { set[it.subject || '其他'] = (set[it.subject || '其他'] || 0) + 1; });
        return set;
    }
    function renderSubjectFilter() {
        const bar = $('subjectFilter');
        if (!bar) return;
        const counts = usedSubjects();
        const total = loadKnowledge().length;
        if (!total) { bar.innerHTML = ''; return; }
        const list = ['全部'].concat(SUBJECTS.filter(s => counts[s]));
        bar.innerHTML = '';
        list.forEach(s => {
            const b = document.createElement('button');
            b.className = 'subject-tab' + (subjectFilter === s ? ' active' : '');
            const n = (s === '全部') ? total : counts[s];
            b.textContent = (s === '全部' ? '📚 全部' : SUBJECT_ICON[s] + ' ' + s) + ' ' + n;
            b.addEventListener('click', () => { subjectFilter = s; renderSubjectFilter(); renderKnowledgeList(); });
            bar.appendChild(b);
        });
    }
    function renderSubjectPicker() {
        const box = $('subjectPicker');
        if (!box) return;
        box.innerHTML = '';
        SUBJECTS.forEach(s => {
            const b = document.createElement('button');
            b.className = (draftSubject === s ? 'active' : '');
            b.textContent = (SUBJECT_ICON[s] || '') + ' ' + s;
            b.addEventListener('click', () => { draftSubject = s; renderSubjectPicker(); });
            box.appendChild(b);
        });
    }
    let draftSubject = '数学';

    /* ---------- 知识库列表 ---------- */
    function renderKnowledgeList() {
        const items = loadKnowledge();
        knowledgeCountEl.textContent = items.length + ' 条';
        renderSubjectFilter();
        renderStorageBar();
        if (!items.length) {
            knowledgeListEl.innerHTML = '<div class="empty-message"><span class="big">🌱</span>宝库还空空的，去闯关保存第一条知识吧！</div>';
            updateReviewStats();
            return;
        }
        const shown = items
            .filter(it => subjectFilter === '全部' || (it.subject || '其他') === subjectFilter)
            .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
        if (!shown.length) {
            knowledgeListEl.innerHTML = '<div class="empty-message"><span class="big">🔍</span>「' + escapeHtml(subjectFilter) + '」还没有题目，换个学科看看～</div>';
            updateReviewStats();
            return;
        }
        let html = '';
        shown.forEach((item) => {
            const q = escapeHtml(item.question);
            const a = escapeHtml(item.answer);
            const imgs = Array.isArray(item.images) ? item.images : [];
            const dateStr = item.createdAt ? new Date(item.createdAt).toLocaleString('zh-CN', { hour12: false }) : '未知时间';
            const m = item.mastery || 1;
            const stars = [1, 2, 3].map(s => '<button class="star-btn' + (s <= m ? ' on' : '') + '" data-id="' + item.id + '" data-star="' + s + '" title="1星=还不熟，3星=已掌握">⭐</button>').join('');
            const label = m === 1 ? '<span class="mastery-label weak">待加强</span>' : m === 2 ? '<span class="mastery-label mid">熟悉中</span>' : '<span class="mastery-label strong">已掌握</span>';
            const imgTag = imgs.length ? '<span class="img-tag">🖼️ ' + imgs.length + ' 张图</span>' : '';
            // 图片缩略图直接显示在卡片里，复习时不用翻聊天记录
            let thumb = '';
            if (imgs.length) {
                thumb = '<div class="photo-preview" style="margin-top:8px;">' + imgs.map((src, i) =>
                    '<div class="preview-item"><img src="' + src + '" alt="题目图片" data-kbimg="' + item.id + '" data-i="' + i + '"></div>').join('') + '</div>';
            }
            html += '<div class="knowledge-item" data-id="' + item.id + '">' +
                '<div class="knowledge-question"><span>💎 ' + q + '</span><span class="tag"><span class="subj-tag">' + escapeHtml(item.subject || '其他') + '</span>' + dateStr + '</span></div>' +
                '<div class="knowledge-answer">' + a.replace(/\n/g, '<br>') + '</div>' + thumb +
                '<div class="knowledge-meta"><span>' + label + imgTag + '</span><span class="mastery-stars">' + stars + '</span><button class="delete-btn" data-id="' + item.id + '" title="删除这条知识点">🗑️ 删除</button></div>' +
                '</div>';
        });
        knowledgeListEl.innerHTML = html;
        knowledgeListEl.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', (e) => deleteKnowledgeItem(e.currentTarget.dataset.id));
        });
        knowledgeListEl.querySelectorAll('.star-btn').forEach(btn => {
            btn.addEventListener('click', (e) => setMastery(e.currentTarget.dataset.id, parseInt(e.currentTarget.dataset.star, 10)));
        });
        knowledgeListEl.querySelectorAll('img[data-kbimg]').forEach(img => {
            img.addEventListener('click', () => {
                viewerImg.src = img.src;
                imageViewer.classList.add('show');
            });
        });
        updateReviewStats();
    }

    function addKnowledge(question, answer, subject, images) {
        const items = loadKnowledge();
        const item = normalizeItem({
            question: question.trim(),
            answer: answer.trim(),
            subject: subject || guessSubject(question + ' ' + answer),
            images: Array.isArray(images) ? images.slice(0, 3) : []
        });
        items.push(item);
        const ok = saveKnowledgeRaw(items);
        renderKnowledgeList();
        renderTrash();
        saveQuestionInput.value = '';
        saveAnswerInput.value = '';
        uploadedPhotos = [];
        renderPhotoPreview();
        addXP(15);
        if (ok) showToast('💎 已收进宝库！<b>+15 XP</b>，真棒！', 'success');
        if (items.length === 1) unlockAchievement('first_save');
        if (items.length >= 5) unlockAchievement('save_5');
        if (items.length >= 20) unlockAchievement('save_20');
        return ok;
    }
    function handleSaveWithSmartFill() {
        let question = saveQuestionInput.value.trim();
        let answer = saveAnswerInput.value.trim();
        if (!question && questionInput.value.trim()) {
            question = questionInput.value.trim();
            saveQuestionInput.value = question;
        }
        if (!question) { alert('请填写题目/知识点标题，或在上方提问框中输入问题'); return; }
        if (!answer) { alert('请填写解答或解析内容'); return; }
        addKnowledge(question, answer, draftSubject, uploadedPhotos);
        // 存完把学科选择重置成题目自动判断，方便下一题
        draftSubject = guessSubject(question + ' ' + answer);
        renderSubjectPicker();
    }

    /* ============================================================
     * 导出 / 导入
     * ============================================================ */
    function downloadFile(content, filename, mime) {
        try {
            const blob = new Blob([content], { type: mime + ';charset=utf-8' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = filename;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            setTimeout(() => URL.revokeObjectURL(url), 1500);
            return true;
        } catch (e) { console.error(e); return false; }
    }
    function sortedItems() {
        return loadKnowledge().slice().sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
    }
    function exportMarkdown() {
        const items = sortedItems();
        let md = '# 📚 我的知识宝库\n\n';
        md += '> 导出时间：' + new Date().toLocaleString('zh-CN', { hour12: false }) + '\n';
        md += '> 共 ' + items.length + ' 条知识点 · 学习助手\n\n---\n\n';
        let withImg = 0;
        items.forEach((item, i) => {
            const date = item.createdAt ? new Date(item.createdAt).toLocaleString('zh-CN', { hour12: false }) : '未知时间';
            md += '## ' + (i + 1) + '. ' + (item.question || '未命名题目') + '\n\n';
            md += '`学科：' + (item.subject || '其他') + '`\n\n';
            md += (item.answer || '暂无解答') + '\n\n';
            // 图片以 Base64 内联，一份 md 就是完整复习卡片
            (item.images || []).forEach((src, k) => {
                md += '![题目图片' + (k + 1) + '](' + src + ')\n\n';
                withImg++;
            });
            md += '<sub>记录于 ' + date + ' · 掌握度：' + '⭐'.repeat(item.mastery || 1) + '</sub>\n\n---\n\n';
        });
        if (downloadFile(md, '学习助手_复习笔记_' + fileDateStr() + '.md', 'text/markdown')) {
            unlockAchievement('first_export');
            showToast('📝 复习笔记已导出' + (withImg ? '（含 ' + withImg + ' 张图片）' : '') + '，可以用手机或电脑打开复习', 'success');
        }
    }
    function exportJSON() {
        const payload = {
            app: '学习助手',
            version: DATA_VERSION,
            exportedAt: new Date().toISOString(),
            count: loadKnowledge().length,
            stats: loadStats(),
            items: loadKnowledge()
        };
        if (downloadFile(JSON.stringify(payload, null, 2), '学习助手_备份_' + fileDateStr() + '.json', 'application/json')) {
            unlockAchievement('first_export');
            showToast('💾 备份已导出（含游戏进度），记得保存好这个文件', 'success');
        }
    }
    function exportTXT() {
        const items = sortedItems();
        let txt = '我的知识宝库（学习助手）\n导出时间：' + new Date().toLocaleString('zh-CN', { hour12: false }) + '\n共 ' + items.length + ' 条\n\n';
        txt += '='.repeat(40) + '\n\n';
        items.forEach((item, i) => {
            const date = item.createdAt ? new Date(item.createdAt).toLocaleString('zh-CN', { hour12: false }) : '未知时间';
            txt += (i + 1) + '. ' + (item.question || '未命名题目') + '  [' + (item.subject || '其他') + ']\n';
            txt += '   [' + date + ']\n';
            txt += (item.answer || '暂无解答') + '\n\n';
            txt += '-'.repeat(40) + '\n\n';
        });
        if (downloadFile(txt, '学习助手_知识点_' + fileDateStr() + '.txt', 'text/plain')) {
            unlockAchievement('first_export');
            showToast('📄 文本文件已导出', 'success');
        }
    }
    function importJSON(file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const data = JSON.parse(e.target.result);
                const incoming = Array.isArray(data) ? data : data.items;
                if (!Array.isArray(incoming)) throw new Error('格式不正确');
                const existing = loadKnowledge();
                const existingIds = new Set(existing.map(x => x.id));
                let added = 0;
                incoming.forEach(item => {
                    if (!item || !item.question || !item.answer) return;
                    const copy = normalizeItem(item);
                    if (existingIds.has(copy.id)) copy.id = newId();
                    existingIds.add(copy.id);
                    existing.push(copy);
                    added++;
                });
                // 备份里带进度就一起问，不偷偷覆盖
                if (data && data.stats && !Array.isArray(data) && added > 0) {
                    if (confirm('这个备份里还有游戏进度（' + (data.stats.xp || 0) + ' XP）。\n点"确定"同时恢复进度，点"取消"只恢复知识点。')) {
                        const s = loadStats();
                        saveStats(Object.assign(s, data.stats, {
                            achievements: Array.from(new Set((s.achievements || []).concat(data.stats.achievements || [])))
                        }));
                        renderHUD();
                    }
                }
                if (!saveKnowledgeRaw(existing)) return;
                renderKnowledgeList();
                renderTrash();
                showToast('📥 导入成功！新增 <b>' + added + '</b> 条知识点', 'success');
            } catch (err) {
                alert('导入失败：文件不是有效的备份文件。\n' + err.message);
            }
        };
        reader.readAsText(file);
    }

    /* ============================================================
     * 复习闯关
     * ============================================================ */
    function getMastery(item) { return item.mastery || 1; }
    function setMastery(id, star) {
        const items = loadKnowledge();
        const item = items.find(x => x.id === id);
        if (!item) return;
        item.mastery = star;
        if (star === 3) item.wrongCount = 0;
        saveKnowledgeRaw(items);
        renderKnowledgeList();
        showToast(star === 3 ? '✅ 标记为已掌握！' : star === 2 ? '📖 标记为熟悉中' : '😟 标记为待加强，闯关会优先练它', 'success');
    }
    function updateReviewStats() {
        // 统计跟着当前学科筛选走，孩子能看清"这一科还有几道要复习"
        const all = loadKnowledge();
        const items = (subjectFilter === '全部') ? all : all.filter(i => (i.subject || '其他') === subjectFilter);
        $('statTotal').textContent = items.length;
        $('statWeak').textContent = items.filter(i => getMastery(i) === 1).length;
        $('statStrong').textContent = items.filter(i => getMastery(i) === 3).length;
    }
    function shuffle(arr) {
        const a = arr.slice();
        for (let i = a.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            const t = a[i]; a[i] = a[j]; a[j] = t;
        }
        return a;
    }
    function extractKeyTerm(text) {
        const re = /[\u4e00-\u9fa5]{2,8}|[A-Za-z]{3,}|[0-9]+(?:\.[0-9]+)?/g;
        const arr = [];
        let m;
        while ((m = re.exec(text)) !== null) arr.push(m[0]);
        if (!arr.length) return '';
        arr.sort((a, b) => b.length - a.length);
        return arr[0];
    }
    const FAKE_TERMS = ['三角形', '平行四边形', '平均数', '方程式', '二次函数', '勾股定理', '光合作用', '文言文', '记叙文', '英语语法'];
    function fakeTerm(key, exclude) {
        for (let i = 0; i < FAKE_TERMS.length; i++) {
            if (FAKE_TERMS[i] !== key && exclude.indexOf(FAKE_TERMS[i]) < 0) return FAKE_TERMS[i];
        }
        return '其他选项' + Math.floor(Math.random() * 100);
    }
    // 挑题：优先薄弱 + 错题加权；候选不足由 startQuiz 控制题量，不会重复抽到同一题
    function pickQuizItem(usedIds) {
        let pool = quizPool().filter(i => usedIds.indexOf(i.id) < 0);
        if (!pool.length) pool = quizPool();
        if (!pool.length) return null;
        const weak = pool.filter(i => getMastery(i) <= 2);
        const candidates = (weak.length && Math.random() < 0.75) ? weak : pool;
        const weights = candidates.map(i => 1 + (i.wrongCount || 0) * 1.5 + (3 - getMastery(i)));
        const total = weights.reduce((a, b) => a + b, 0);
        let r = Math.random() * total;
        let idx = 0;
        for (; idx < weights.length; idx++) { r -= weights[idx]; if (r <= 0) break; }
        if (idx >= candidates.length) idx = candidates.length - 1;
        return candidates[idx];
    }
    let quizSubjectScope = '全部';
    function quizPool() {
        const all = loadKnowledge();
        if (quizSubjectScope === '全部') return all;
        return all.filter(i => (i.subject || '其他') === quizSubjectScope);
    }
    function renderQuizSubjectBar() {
        const bar = $('quizSubjectBar');
        if (!bar) return;
        const counts = usedSubjects();
        const total = loadKnowledge().length;
        if (!total) { bar.innerHTML = ''; return; }
        bar.innerHTML = '';
        ['全部'].concat(SUBJECTS.filter(s => counts[s])).forEach(s => {
            const b = document.createElement('button');
            b.className = 'subject-tab' + (quizSubjectScope === s ? ' active' : '');
            b.textContent = (s === '全部' ? '📚 全部' : SUBJECT_ICON[s] + ' ' + s) + ' ' + (s === '全部' ? total : counts[s]);
            b.addEventListener('click', () => {
                quizSubjectScope = s;
                renderQuizSubjectBar();
                if (quizModal.classList.contains('show') && quizState) {
                    // 闯关进行中改范围：按新范围重开一轮，避免题目突然越界
                    const t = quizState.type;
                    startQuiz(t);
                    showToast('🎯 已把闯关范围改为「' + s + '」，重新出了一轮题', 'warn');
                }
            });
            bar.appendChild(b);
        });
    }

    function makeFillQuestion(item) {
        const answer = (item.answer || '').trim();
        const sentences = answer.split(/[。！？\n；;]/).filter(s => s.trim().length >= 6);
        const sent = sentences.length ? sentences[Math.floor(Math.random() * sentences.length)].trim() : answer.slice(0, 60);
        const candidates = [];
        const re = /[\u4e00-\u9fa5]{2,6}|[A-Za-z]{3,}|[0-9]+(?:\.[0-9]+)?/g;
        let m;
        while ((m = re.exec(sent)) !== null) candidates.push(m[0]);
        if (!candidates.length) return null;
        candidates.sort((a, b) => b.length - a.length);
        const key = candidates[Math.floor(Math.random() * Math.min(3, candidates.length))];
        return { prompt: item.question, display: sent.replace(key, '______'), correctText: key, type: 'fill' };
    }
    function makeChoiceQuestion(item) {
        const answer = (item.answer || '').trim();
        const key = extractKeyTerm(answer);
        if (!key) return null;
        const distract = [];
        loadKnowledge().filter(i => i.id !== item.id).forEach(o => {
            const k = extractKeyTerm(o.answer || '');
            if (k && k !== key && distract.indexOf(k) < 0) distract.push(k);
        });
        while (distract.length < 3) {
            const fake = fakeTerm(key, distract);
            if (distract.indexOf(fake) < 0) distract.push(fake);
        }
        const options = shuffle([key].concat(distract.slice(0, 3)));
        return { prompt: item.question, display: '根据知识点，选出对应的关键内容：', options: options, correctIndex: options.indexOf(key), type: 'choice' };
    }
    function makeJudgeQuestion(item) {
        const answer = (item.answer || '').trim();
        const key = extractKeyTerm(answer);
        if (!key) return null;
        const isTrue = Math.random() < 0.5;
        let display = answer.slice(0, 130);
        if (!isTrue) {
            const others = loadKnowledge().map(o => extractKeyTerm(o.answer || '')).filter(k => k && k !== key);
            const wrongWord = others.length ? others[Math.floor(Math.random() * others.length)] : fakeTerm(key, []);
            display = display.replace(key, wrongWord);
        }
        return { prompt: item.question, display: '下面这个说法对吗？\n' + display, correctIndex: isTrue ? 0 : 1, options: ['✅ 正确', '❌ 错误'], type: 'judge' };
    }
    const QUIZ_MAX = 5;
    function startQuiz(type) {
        const pool = quizPool();
        if (!pool.length) {
            showToast(quizSubjectScope === '全部' ? '宝库还是空的，先保存知识点再来闯关吧～' : '「' + quizSubjectScope + '」还没有题目，先存几道再来闯关～', 'warn');
            return;
        }
        // 题量按实际候选数收缩，保证一轮里不会抽到重复题
        const total = Math.min(QUIZ_MAX, pool.length);
        quizState = { type: type, usedIds: [], index: 0, correct: 0, total: total, current: null, wrongList: [] };
        quizModal.classList.add('show');
        renderNextQuiz();
    }
    function renderNextQuiz() {
        if (!quizState) return;
        if (quizState.index >= quizState.total) { finishQuiz(); return; }
        const item = pickQuizItem(quizState.usedIds);
        if (!item) { finishQuiz(); return; }
        quizState.usedIds.push(item.id);
        const type = quizState.type === 'mixed' ? ['fill', 'choice', 'judge'][Math.floor(Math.random() * 3)] : quizState.type;
        let q;
        if (type === 'fill') q = makeFillQuestion(item);
        else if (type === 'choice') q = makeChoiceQuestion(item);
        else q = makeJudgeQuestion(item);
        // 这种题型出不出来（文本太短等）就换一种，而不是白耗一道题
        if (!q) {
            const fallback = ['fill', 'choice', 'judge'].filter(t => t !== type);
            for (let i = 0; i < fallback.length && !q; i++) {
                q = fallback[i] === 'fill' ? makeFillQuestion(item) : fallback[i] === 'choice' ? makeChoiceQuestion(item) : makeJudgeQuestion(item);
                if (q) q.type = fallback[i];
            }
        }
        if (!q) { quizState.index++; renderNextQuiz(); return; }
        q.item = item;
        quizState.current = q;

        $('quizProgress').textContent = '第 ' + (quizState.index + 1) + '/' + quizState.total + ' 题';
        $('quizTitle').textContent = (type === 'fill' ? '✏️ 填空闯关' : type === 'choice' ? '🔤 选择闯关' : type === 'judge' ? '⚖️ 判断闯关' : '🎲 混合闯关') +
            (quizSubjectScope === '全部' ? '' : '（' + quizSubjectScope + '）');

        let html = '<div class="subject-bar" style="margin-bottom:10px;"><span class="subj-tag" style="font-size:0.74rem; background:#ede9fe; color:#6d28d9; padding:3px 10px; border-radius:14px; font-weight:800;">' + escapeHtml(item.subject || '其他') + '</span></div>';
        html += '<div class="quiz-question">' + escapeHtml(q.prompt) + '</div>';
        html += '<div style="font-size:0.95rem; color:#334155; line-height:1.75; margin-bottom:16px;">' + escapeHtml(q.display).replace(/\n/g, '<br>') + '</div>';
        // 知识点自带的题目图片直接显示出来，看图答题更直观
        if ((item.images || []).length) {
            html += '<div class="photo-preview" style="margin-bottom:14px;">' + item.images.slice(0, 2).map(src =>
                '<div class="preview-item"><img src="' + src + '" alt="题目图片" class="quiz-img"></div>').join('') + '</div>';
        }
        if (q.type === 'fill') {
            html += '<input type="text" class="quiz-input" id="quizAnswerInput" placeholder="在这里填上你的答案…" autocomplete="off">';
        } else {
            html += '<div class="quiz-options" id="quizOptions">';
            q.options.forEach((opt, i) => { html += '<button class="quiz-option" data-opt="' + i + '">' + String.fromCharCode(65 + i) + '. ' + escapeHtml(opt) + '</button>'; });
            html += '</div>';
        }
        html += '<button class="quiz-submit" id="quizSubmitBtn">✅ 提交答案</button>';
        html += '<div class="quiz-feedback" id="quizFeedback"></div>';
        html += '<button class="quiz-next" id="quizNextBtn" style="display:none;">下一题 →</button>';
        quizBody.innerHTML = html;

        quizBody.querySelectorAll('.quiz-img').forEach(img => {
            img.addEventListener('click', () => { viewerImg.src = img.src; imageViewer.classList.add('show'); });
        });

        let selected = null;
        if (q.type !== 'fill') {
            quizBody.querySelectorAll('.quiz-option').forEach(btn => {
                btn.addEventListener('click', () => {
                    selected = parseInt(btn.dataset.opt, 10);
                    quizBody.querySelectorAll('.quiz-option').forEach(b => { b.style.borderColor = ''; b.style.background = ''; });
                    btn.style.borderColor = '#8b5cf6';
                    btn.style.background = '#ede9fe';
                });
            });
        }
        const fillInput = () => quizBody.querySelector('#quizAnswerInput');
        if (q.type === 'fill' && fillInput()) fillInput().focus();

        $('quizSubmitBtn').addEventListener('click', () => {
            let ok = false;
            if (q.type === 'fill') {
                const val = (fillInput() ? fillInput().value : '').trim();
                if (!val) { showToast('先填上答案再提交哦', 'warn'); return; }
                ok = val === q.correctText || (val.length >= 2 && q.correctText.indexOf(val) > -1);
            } else {
                if (selected === null) { showToast('先选一个答案再提交哦', 'warn'); return; }
                ok = selected === q.correctIndex;
            }
            submitQuizAnswer(ok, selected);
        });
        $('quizNextBtn').addEventListener('click', () => { quizState.index++; renderNextQuiz(); });
        // 填空题支持回车提交
        if (q.type === 'fill' && fillInput()) {
            fillInput().addEventListener('keydown', (e) => {
                if (e.key === 'Enter') { e.preventDefault(); $('quizSubmitBtn').click(); }
            });
        }
    }
    function submitQuizAnswer(ok, selected) {
        const q = quizState.current;
        const item = q.item;
        if (q.type !== 'fill') {
            quizBody.querySelectorAll('.quiz-option').forEach((b, i) => {
                b.disabled = true;
                b.style.borderColor = '';
                b.style.background = '';
                if (i === q.correctIndex) b.classList.add('correct');
                else if (i === selected) b.classList.add('wrong');
            });
        } else {
            const inp = quizBody.querySelector('#quizAnswerInput');
            if (inp) inp.disabled = true;
        }
        const items = loadKnowledge();
        const it = items.find(x => x.id === item.id);
        if (it) {
            const cur = getMastery(it);
            it.mastery = ok ? Math.min(3, cur + 1) : Math.max(1, cur - 1);
            it.wrongCount = ok ? 0 : (it.wrongCount || 0) + 1;
            saveKnowledgeRaw(items);
        }
        if (ok) quizState.correct++;
        else quizState.wrongList.push(item);

        const fb = $('quizFeedback');
        fb.className = 'quiz-feedback show ' + (ok ? 'ok' : 'no');
        fb.innerHTML = '<b class="big-fb">' + (ok ? '🎉 答对了！掌握度 +1 星，+5 XP' : '😅 答错了，已降 1 星，下一轮会优先练这道题') + '</b>' +
            (q.type === 'fill' ? '正确答案：<b>' + escapeHtml(q.correctText) + '</b><br>' : '') +
            '知识点：' + escapeHtml(item.question) + '<br>解析：' + escapeHtml((item.answer || '').slice(0, 200));
        $('quizSubmitBtn').style.display = 'none';
        $('quizNextBtn').style.display = 'block';
        if (ok) addXP(5);
        renderKnowledgeList();
        updateReviewStats();
    }

    // 成绩卡：画到 canvas，可存图发给家长
    function buildScoreCard(rate, correct, total, wrongList) {
        const W = 720, H = 900;
        const cv = document.createElement('canvas');
        cv.width = W; cv.height = H;
        const c = cv.getContext('2d');
        const grad = c.createLinearGradient(0, 0, W, 260);
        grad.addColorStop(0, '#7c3aed'); grad.addColorStop(1, '#ec4899');
        c.fillStyle = grad; c.fillRect(0, 0, W, 260);
        c.fillStyle = '#fff';
        c.font = 'bold 44px sans-serif'; c.textAlign = 'center';
        c.fillText('🚀 学习助手 · 闯关成绩单', W / 2, 100);
        c.font = 'bold 96px sans-serif';
        c.fillText((rate >= 80 ? '🏆' : rate >= 60 ? '👍' : '💪'), W / 2, 210);
        c.fillStyle = '#2d3748';
        c.font = 'bold 40px sans-serif';
        c.fillText('答对 ' + correct + ' / ' + total + ' 题', W / 2, 340);
        c.font = '30px sans-serif'; c.fillStyle = '#718096';
        c.fillText('正确率 ' + rate + '%', W / 2, 390);
        const barW = 480, bx = (W - barW) / 2, by = 430;
        c.fillStyle = '#e2e8f0';
        roundRect(c, bx, by, barW, 26, 13); c.fill();
        c.fillStyle = rate >= 80 ? '#10b981' : rate >= 60 ? '#f59e0b' : '#ef4444';
        roundRect(c, bx, by, Math.max(20, barW * rate / 100), 26, 13); c.fill();
        c.textAlign = 'left';
        c.font = 'bold 30px sans-serif'; c.fillStyle = '#4c1d95';
        c.fillText('📌 本次要点', 60, 520);
        c.font = '26px sans-serif'; c.fillStyle = '#475569';
        const words = wrongList.length ? wrongList.slice(0, 5) : loadKnowledge().slice(0, 5);
        let y = 570;
        words.forEach((it, i) => {
            const line = (wrongList.length ? '❌ ' : '📖 ') + String(it.question || '').slice(0, 24);
            c.fillText(line, 60, y);
            y += 46;
        });
        c.textAlign = 'center';
        c.font = '26px sans-serif'; c.fillStyle = '#a855f7';
        c.fillText(wrongList.length ? '错题已经降星，下一轮会优先练它们！' : '全对啦，太厉害了！', W / 2, y + 40);
        c.font = '22px sans-serif'; c.fillStyle = '#94a3b8';
        c.fillText(new Date().toLocaleDateString('zh-CN') + ' · 学习助手', W / 2, H - 40);
        return cv.toDataURL('image/png');
    }
    function roundRect(c, x, y, w, h, r) {
        c.beginPath();
        c.moveTo(x + r, y);
        c.arcTo(x + w, y, x + w, y + h, r);
        c.arcTo(x + w, y + h, x, y + h, r);
        c.arcTo(x, y + h, x, y, r);
        c.arcTo(x, y, x + w, y, r);
        c.closePath();
    }
    function shareScoreCard(dataUrl) {
        try {
            if (navigator.clipboard && window.ClipboardItem) {
                const blob = dataURLToBlob(dataUrl);
                navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]).then(() => {
                    showToast('🖼️ 成绩卡已复制，去微信粘给爸爸妈妈看吧！', 'success');
                }).catch(() => downloadScoreCard(dataUrl));
                return;
            }
        } catch (e) {}
        downloadScoreCard(dataUrl);
    }
    function downloadScoreCard(dataUrl) {
        const a = document.createElement('a');
        a.href = dataUrl;
        a.download = '学习助手_闯关成绩_' + fileDateStr() + '.png';
        document.body.appendChild(a); a.click(); a.remove();
        showToast('📥 成绩卡已保存，可以发给爸爸妈妈～', 'success');
    }

    function finishQuiz() {
        const rate = quizState.total ? Math.round(quizState.correct / quizState.total * 100) : 0;
        const lastType = quizState.type;
        const wrongList = quizState.wrongList.slice();
        const scope = quizSubjectScope;
        let cardUrl = '';
        try { cardUrl = buildScoreCard(rate, quizState.correct, quizState.total, wrongList); } catch (e) { console.warn('成绩卡生成失败', e); }
        quizBody.innerHTML = '<div class="score-card-wrap">' +
            (cardUrl ? '<img src="' + cardUrl + '" alt="闯关成绩单">' : '') +
            '<p style="color:#64748b; font-size:0.95rem; margin:14px 0 6px;">' +
            (rate >= 80 ? '太棒了，掌握得很牢！' : rate >= 60 ? '不错，继续加油！' : '别灰心，答错的题已经降星，下一轮会优先练～') + '</p>' +
            '<div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap;">' +
            '<button class="quiz-submit" id="quizAgainBtn" style="width:auto; padding:12px 26px;">🔄 再来一轮</button>' +
            (cardUrl ? '<button class="quiz-next" id="quizShareBtn" style="display:block; width:auto; padding:12px 26px;">📤 告诉爸爸妈妈</button>' : '') +
            '</div></div>';

        $('quizProgress').textContent = '完成';
        $('quizTitle').textContent = '🎯 闯关完成！';
        $('quizAgainBtn').addEventListener('click', () => { quizSubjectScope = scope; startQuiz(lastType); });
        const sb = $('quizShareBtn');
        if (sb) sb.addEventListener('click', () => shareScoreCard(cardUrl));

        addXP(10);
        const stats = loadStats();
        stats.quizzesDone = (stats.quizzesDone || 0) + 1;
        saveStats(stats);
        unlockAchievement('quiz_1');
        if (stats.quizzesDone >= 5) unlockAchievement('quiz_5');
        showToast('🎯 闯关完成！答对 ' + quizState.correct + ' 题，+10 XP', 'success');
    }

    /* ============================================================
     * 图片：压缩 / 预览 / 复制
     * ============================================================ */
    async function compressImageFile(file) {
        const MAX_SIDE = 1600;
        const QUALITY = 0.82;
        const readOriginal = () => new Promise((resolve, reject) => {
            const r = new FileReader();
            r.onload = e => resolve(e.target.result);
            r.onerror = () => reject(new Error('read fail'));
            r.readAsDataURL(file);
        });
        try {
            if (file.size < 400 * 1024) return await readOriginal();
            const dataUrl = await readOriginal();
            const img = await new Promise((resolve, reject) => {
                const im = new Image();
                im.onload = () => resolve(im);
                im.onerror = () => reject(new Error('img load fail'));
                im.src = dataUrl;
            });
            let w = img.width, h = img.height;
            if (w > MAX_SIDE || h > MAX_SIDE) {
                const scale = MAX_SIDE / Math.max(w, h);
                w = Math.round(w * scale); h = Math.round(h * scale);
            }
            const canvas = document.createElement('canvas');
            canvas.width = w; canvas.height = h;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, w, h);
            return canvas.toDataURL('image/jpeg', QUALITY);
        } catch (e) {
            console.warn('图片压缩失败，使用原图', e);
            return await readOriginal();
        }
    }
    async function handlePhotoUpload(files) {
        if (!files || !files.length) return;
        const list = Array.prototype.filter.call(files, f => f.type.indexOf('image/') === 0);
        if (!list.length) return;
        const tip = $('photoCompressing');
        if (tip) tip.style.display = 'block';
        let added = 0;
        for (let i = 0; i < list.length; i++) {
            try {
                const dataUrl = await compressImageFile(list[i]);
                if (uploadedPhotos.length >= 3) {
                    showToast('一次最多 ' + uploadedPhotos.length + ' 张图，先去掉一张再加吧（图多了 AI 容易看不清题目）', 'warn');
                    break;
                }
                uploadedPhotos.push(dataUrl);
                renderPhotoPreview();
                added++;
                if (added === 1) unlockAchievement('first_photo');
            } catch (e) {
                console.warn('这张图没读进来', e);
                showToast('⚠️ 有一张图片没读进来，可以重新选一次', 'warn');
            }
        }
        if (tip) tip.style.display = 'none';
        if (photoInput) photoInput.value = '';
        if (albumInput) albumInput.value = '';
    }
    function renderPhotoPreview() {
        if (!uploadedPhotos.length) { photoPreview.innerHTML = ''; return; }
        let html = '';
        uploadedPhotos.forEach((base64, index) => {
            html += '<div class="preview-item" data-index="' + index + '">' +
                '<img src="' + base64 + '" alt="题目图片" data-view="' + index + '">' +
                '<button class="remove-photo" data-index="' + index + '" title="移除这张图片">✕</button>' +
                '<button class="copy-photo" data-index="' + index + '" title="复制这张图片到剪贴板">📋</button>' +
                '</div>';
        });
        photoPreview.innerHTML = html;
        photoPreview.querySelectorAll('.remove-photo').forEach(btn => {
            btn.addEventListener('click', (e) => {
                uploadedPhotos.splice(parseInt(e.currentTarget.dataset.index, 10), 1);
                renderPhotoPreview();
            });
        });
        photoPreview.querySelectorAll('.copy-photo').forEach(btn => {
            btn.addEventListener('click', (e) => copyOneImage(parseInt(e.currentTarget.dataset.index, 10)));
        });
        photoPreview.querySelectorAll('img[data-view]').forEach(img => {
            img.addEventListener('click', () => {
                viewerImg.src = img.src;
                imageViewer.classList.add('show');
            });
        });
    }
    imageViewer.addEventListener('click', () => { imageViewer.classList.remove('show'); viewerImg.src = ''; });

    function dataURLToBlob(dataURL) {
        const parts = dataURL.split(',');
        const mime = (parts[0].match(/:(.*?);/) || [])[1] || 'image/png';
        const binary = atob(parts[1]);
        const arr = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i++) arr[i] = binary.charCodeAt(i);
        return new Blob([arr], { type: mime });
    }
    async function copyOneImage(index) {
        if (!uploadedPhotos[index]) return false;
        if (!navigator.clipboard || !window.ClipboardItem) {
            showToast('⚠️ 当前浏览器不支持复制图片，请手动把图片发给 AI', 'warn');
            return false;
        }
        try {
            const blob = dataURLToBlob(uploadedPhotos[index]);
            await navigator.clipboard.write([new ClipboardItem({ [blob.type]: blob })]);
            showToast('🖼️ 第 ' + (index + 1) + ' 张图片已复制，去 AI 对话框粘贴吧！', 'success');
            return true;
        } catch (e) {
            console.warn('复制图片失败', e);
            showToast('⚠️ 复制图片失败，请手动把图片发给 AI', 'warn');
            return false;
        }
    }
    async function copyTextFallback(text) {
        try {
            if (navigator.clipboard && navigator.clipboard.writeText) {
                await navigator.clipboard.writeText(text);
                return true;
            }
        } catch (e) { console.warn(e); }
        try {
            const ta = document.createElement('textarea');
            ta.value = text;
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            ta.remove();
            return true;
        } catch (e) { return false; }
    }
    async function smartCopyForAI(text) {
        if (uploadedPhotos.length && navigator.clipboard && window.ClipboardItem) {
            try {
                const blob = dataURLToBlob(uploadedPhotos[0]);
                const item = new ClipboardItem({
                    'text/plain': new Blob([text], { type: 'text/plain' }),
                    [blob.type]: blob
                });
                await navigator.clipboard.write([item]);
                return { textCopied: true, imageCopied: true };
            } catch (e) {
                console.warn('组合复制失败，改为只复制文字', e);
            }
        }
        const ok = await copyTextFallback(text);
        return { textCopied: ok, imageCopied: false };
    }

    /* ============================================================
     * 初始化
     * ============================================================ */
    function init() {
        migrateData();
        renderGrade();
        buildGradeMenu();
        applyTheme(safeGet(THEME_KEY, 'light'));
        renderNetTag(!navigator.onLine);
        $('gradeBadge').addEventListener('click', toggleGradeMenu);
        document.addEventListener('click', () => closeGradeMenu());
        $('gradeMenu').addEventListener('click', (e) => e.stopPropagation());
        document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeGradeMenu(); });
        $('themeToggle').addEventListener('click', toggleTheme);

        renderHUD();
        renderSubjectPicker();
        renderSubjectFilter();
        renderQuizSubjectBar();
        renderTrash();
        renderKnowledgeList();
        renderStorageBar();
        checkDailyLogin();
        // 每 30 秒检查一次是否跨天：23:50 学到 00:10 也能正确签到
        setInterval(checkDailyLogin, 30000);

        $('askAiBtn').addEventListener('click', askBuiltInAI);
        $('stopAiBtn').addEventListener('click', () => { if (aiAbortController) aiAbortController.abort(); });
        $('clearChatBtn').addEventListener('click', () => {
            aiChatBox.innerHTML = '';
            lastAiAnswer = '';
            $('aiAnswerToolbar').style.display = 'none';
            setAiStatus('');
        });
        $('saveAiAnswerBtn').addEventListener('click', () => {
            if (!lastAiAnswer) { alert('先问 AI 一个问题，再把回答收进宝库吧～'); return; }
            saveQuestionInput.value = lastAiQuestion;
            saveAnswerInput.value = lastAiAnswer;
            draftSubject = guessSubject(lastAiQuestion + ' ' + lastAiAnswer);
            renderSubjectPicker();
            saveQuestionInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
            showToast('📥 已填进第三关，选好学科点"收进宝库"就存好啦', 'success');
        });
        $('copyAiAnswerBtn').addEventListener('click', async () => {
            const ok = await copyTextFallback(stripMarkdown(lastAiAnswer));
            showToast(ok ? '📋 回答已复制（已去掉格式符号）' : '复制失败，可以手动选中文字复制', ok ? 'success' : 'warn');
        });
        document.querySelectorAll('.quiz-type-btn').forEach(btn => {
            btn.addEventListener('click', () => startQuiz(btn.dataset.quiz));
        });
        $('quizCloseBtn').addEventListener('click', () => { quizModal.classList.remove('show'); quizState = null; });
        quizModal.addEventListener('click', (e) => { if (e.target === quizModal) { quizModal.classList.remove('show'); quizState = null; } });
        document.querySelectorAll('.ai-btn').forEach(btn => {
            btn.addEventListener('click', () => handleAiButtonClick(btn.dataset.ai));
        });
        saveBtn.addEventListener('click', handleSaveWithSmartFill);
        photoInput.addEventListener('change', (e) => handlePhotoUpload(e.target.files));
        if (albumInput) albumInput.addEventListener('change', (e) => handlePhotoUpload(e.target.files));
        if (suggestionChips) {
            suggestionChips.querySelectorAll('.chip').forEach(chip => {
                chip.addEventListener('click', () => handleSuggestionClick(chip.dataset.prompt));
            });
        }
        $('copyTextBtn').addEventListener('click', async () => {
            const t = buildQuestionText();
            if (!t) { alert('先写点问题或者上传图片吧～'); return; }
            const ok = await copyTextFallback(t);
            showToast(ok ? '📋 问题已复制，去 AI 网站粘贴就行' : '复制失败，请手动选中文字复制', ok ? 'success' : 'warn');
        });
        $('copyFirstPhotoBtn').addEventListener('click', () => {
            if (!uploadedPhotos.length) { showToast('还没有图片哦，先拍照或从相册选一张', 'warn'); return; }
            copyOneImage(0);
        });
        $('copyAllPhotosBtn').addEventListener('click', copyAllPhotos);
        $('exportMdBtn').addEventListener('click', exportMarkdown);
        $('exportJsonBtn').addEventListener('click', exportJSON);
        $('exportTxtBtn').addEventListener('click', exportTXT);
        $('importJsonBtn').addEventListener('click', () => $('importInput').click());
        $('clearTrashBtn').addEventListener('click', clearTrashAll);
        $('importInput').addEventListener('change', (e) => {
            const f = e.target.files && e.target.files[0];
            if (f) importJSON(f);
            e.target.value = '';
        });
        window.addEventListener('online', handleOnline);
        window.addEventListener('offline', handleOffline);
        window.addEventListener('storage', (e) => {
            if (e.key === STORAGE_KEY) { knowledgeCache = null; renderKnowledgeList(); }
            if (e.key === STATS_KEY) renderHUD();
        });
        // 拖拽图片进来也能上传
        const uploadLabel = document.querySelector('.photo-upload-label');
        if (uploadLabel) {
            ['dragenter', 'dragover'].forEach(name => {
                uploadLabel.addEventListener(name, (e) => { e.preventDefault(); e.stopPropagation(); });
            });
            uploadLabel.addEventListener('drop', (e) => {
                e.preventDefault(); e.stopPropagation();
                if (e.dataTransfer && e.dataTransfer.files) handlePhotoUpload(e.dataTransfer.files);
            });
        }
        // 预加载 mermaid，联网时提前准备好
        ensureMermaid();
    }

    // mermaid 加载完成后，把已经显示出来的图补画上
    window.addEventListener('load', () => {
        ensureMermaid().then(ok => {
            if (!ok) return;
            document.querySelectorAll('.ai-mermaid[data-code]').forEach(box => {
                if (box.querySelector('svg')) return;
                renderMermaidInto(box, box.getAttribute('data-code'));
            });
        });
    });

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
})();
