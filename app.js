const WORDS = [
  {
    word: "analyse",
    pos: "v.",
    zh: "分析；分解",
    note: "常见搭配：analyse data / analyse the results。",
    family: "analysis, analyst, analytical",
    level: "AWL 1",
    tags: ["reading", "writing"],
    example: "The report analyses the factors behind the change in student performance."
  },
  {
    word: "approach",
    pos: "n./v.",
    zh: "方法；接近；处理",
    note: "写作里常用 an effective approach to solving a problem。",
    family: "approachable",
    level: "AWL 1",
    tags: ["reading", "writing"],
    example: "A practical approach can make revision more manageable before finals."
  },
  {
    word: "area",
    pos: "n.",
    zh: "领域；区域；方面",
    note: "阅读题中 area 常指研究领域或问题方面。",
    family: "regional",
    level: "AWL 1",
    tags: ["reading"],
    example: "This area of research focuses on how students remember new vocabulary."
  },
  {
    word: "assess",
    pos: "v.",
    zh: "评估；评价",
    note: "常见于考试说明：assess the impact / assess students' ability。",
    family: "assessment, assessor",
    level: "AWL 1",
    tags: ["reading", "translation"],
    example: "The teacher will assess both accuracy and fluency in the final exam."
  },
  {
    word: "assume",
    pos: "v.",
    zh: "假设；认为；承担",
    note: "阅读推断题常出现：assume that。",
    family: "assumption",
    level: "AWL 1",
    tags: ["reading"],
    example: "Do not assume that every unfamiliar word is essential to the main idea."
  },
  {
    word: "authority",
    pos: "n.",
    zh: "权威；当局；权限",
    note: "复数 authorities 常指官方机构。",
    family: "authoritative, authorize",
    level: "AWL 1",
    tags: ["reading"],
    example: "Local authorities introduced new policies to support language learning."
  },
  {
    word: "available",
    pos: "adj.",
    zh: "可获得的；有空的",
    note: "available resources 表示可用资源。",
    family: "availability",
    level: "AWL 1",
    tags: ["reading", "writing"],
    example: "Many online resources are available for students who revise independently."
  },
  {
    word: "benefit",
    pos: "n./v.",
    zh: "好处；受益",
    note: "benefit from 表示从某事中受益。",
    family: "beneficial",
    level: "AWL 1",
    tags: ["writing"],
    example: "Students benefit from reviewing mistakes soon after each practice session."
  },
  {
    word: "concept",
    pos: "n.",
    zh: "概念；观念",
    note: "abstract concept 常见于阅读理解。",
    family: "conceptual",
    level: "AWL 1",
    tags: ["reading"],
    example: "The concept of active recall is useful for final exam preparation."
  },
  {
    word: "consist",
    pos: "v.",
    zh: "由...组成；在于",
    note: "consist of 后接组成部分。",
    family: "consistent, consistency",
    level: "AWL 1",
    tags: ["translation"],
    example: "The review plan consists of vocabulary practice, reading, and writing."
  },
  {
    word: "constitute",
    pos: "v.",
    zh: "构成；组成；被视为",
    note: "正式写作词，可替换 make up。",
    family: "constitution, constitutional",
    level: "AWL 1",
    tags: ["writing", "translation"],
    example: "Regular practice and feedback constitute the core of effective revision."
  },
  {
    word: "context",
    pos: "n.",
    zh: "语境；背景",
    note: "in the context of 表示在...背景下。",
    family: "contextual",
    level: "AWL 1",
    tags: ["reading"],
    example: "Guessing meaning from context is faster than checking every word."
  },
  {
    word: "contract",
    pos: "n./v.",
    zh: "合同；收缩；感染",
    note: "阅读中要按语境区分名词和动词义。",
    family: "contractual",
    level: "AWL 1",
    tags: ["reading", "translation"],
    example: "The company signed a contract to provide language training."
  },
  {
    word: "create",
    pos: "v.",
    zh: "创造；造成",
    note: "create opportunities / create problems 都很常见。",
    family: "creation, creative",
    level: "AWL 1",
    tags: ["writing"],
    example: "A fixed study routine can create a sense of control before exams."
  },
  {
    word: "data",
    pos: "n.",
    zh: "数据；资料",
    note: "学术英语高频词，常与 collect / analyse / interpret 搭配。",
    family: "database",
    level: "AWL 1",
    tags: ["reading", "writing"],
    example: "The data indicate that short daily reviews improve long-term memory."
  },
  {
    word: "define",
    pos: "v.",
    zh: "定义；界定",
    note: "define a term / define the scope。",
    family: "definition, definite",
    level: "AWL 1",
    tags: ["translation"],
    example: "The introduction should define the key terms used in the essay."
  },
  {
    word: "derive",
    pos: "v.",
    zh: "获得；源于；推导出",
    note: "derive from 表示源自。",
    family: "derivative",
    level: "AWL 1",
    tags: ["reading"],
    example: "Many English words derive from Latin or Greek roots."
  },
  {
    word: "distribute",
    pos: "v.",
    zh: "分发；分配；分布",
    note: "distribution 是常见名词形式。",
    family: "distribution, distributed",
    level: "AWL 1",
    tags: ["reading", "translation"],
    example: "The teacher distributed a list of key phrases for the final exam."
  },
  {
    word: "economy",
    pos: "n.",
    zh: "经济；节约",
    note: "economic 是形容词，economical 常指节约的。",
    family: "economic, economist",
    level: "AWL 1",
    tags: ["reading"],
    example: "A strong economy often increases demand for higher education."
  },
  {
    word: "environment",
    pos: "n.",
    zh: "环境；外部条件",
    note: "学习环境和自然环境都可用 environment。",
    family: "environmental",
    level: "AWL 1",
    tags: ["reading", "writing"],
    example: "A quiet environment helps students focus during intensive revision."
  },
  {
    word: "establish",
    pos: "v.",
    zh: "建立；确立；证实",
    note: "establish a habit / establish a link。",
    family: "establishment",
    level: "AWL 1",
    tags: ["writing"],
    example: "Researchers established a link between sleep and memory."
  },
  {
    word: "estimate",
    pos: "v./n.",
    zh: "估计；估算",
    note: "estimate 可作动词也可作名词。",
    family: "estimation",
    level: "AWL 1",
    tags: ["reading", "translation"],
    example: "It is difficult to estimate how much time each student needs."
  },
  {
    word: "evident",
    pos: "adj.",
    zh: "明显的；显然的",
    note: "It is evident that... 是写作常用句型。",
    family: "evidence",
    level: "AWL 1",
    tags: ["writing", "translation"],
    example: "It is evident that practice improves confidence."
  },
  {
    word: "export",
    pos: "n./v.",
    zh: "出口；输出",
    note: "反义词 import。",
    family: "exporter",
    level: "AWL 1",
    tags: ["reading"],
    example: "The country plans to export more educational technology."
  },
  {
    word: "factor",
    pos: "n.",
    zh: "因素；因子",
    note: "a key factor in 表示...的关键因素。",
    family: "factorial",
    level: "AWL 1",
    tags: ["reading", "writing"],
    example: "Time pressure is a major factor in final exam anxiety."
  },
  {
    word: "finance",
    pos: "n./v.",
    zh: "金融；资金；资助",
    note: "financial 是形容词，指财务或金融的。",
    family: "financial",
    level: "AWL 1",
    tags: ["reading"],
    example: "The project received finance from a university research fund."
  },
  {
    word: "formula",
    pos: "n.",
    zh: "公式；方案；惯用表达",
    note: "语言考试里可指固定表达公式。",
    family: "formulate",
    level: "AWL 1",
    tags: ["translation"],
    example: "There is no simple formula for writing a strong essay."
  },
  {
    word: "function",
    pos: "n./v.",
    zh: "功能；起作用",
    note: "function as 表示起...作用。",
    family: "functional",
    level: "AWL 1",
    tags: ["reading", "translation"],
    example: "Topic sentences function as signposts for the reader."
  },
  {
    word: "identify",
    pos: "v.",
    zh: "识别；确认",
    note: "identify the main idea / identify causes。",
    family: "identity, identification",
    level: "AWL 1",
    tags: ["reading"],
    example: "Students should identify the main argument before answering questions."
  },
  {
    word: "income",
    pos: "n.",
    zh: "收入",
    note: "常见搭配：income level / source of income。",
    family: "incoming",
    level: "AWL 1",
    tags: ["reading"],
    example: "Higher income can affect access to educational resources."
  },
  {
    word: "indicate",
    pos: "v.",
    zh: "表明；指出",
    note: "the results indicate that... 是阅读和写作高频结构。",
    family: "indicator, indication",
    level: "AWL 1",
    tags: ["reading", "writing"],
    example: "The results indicate that spaced review is effective."
  },
  {
    word: "individual",
    pos: "n./adj.",
    zh: "个人；个体的",
    note: "注意 individual 与 personal 的差别。",
    family: "individually",
    level: "AWL 1",
    tags: ["reading"],
    example: "Each individual has a different rhythm of study."
  },
  {
    word: "interpret",
    pos: "v.",
    zh: "解释；理解；口译",
    note: "interpret data / interpret a text。",
    family: "interpretation, interpreter",
    level: "AWL 1",
    tags: ["reading", "translation"],
    example: "Readers may interpret the same sentence in different ways."
  },
  {
    word: "involve",
    pos: "v.",
    zh: "涉及；包含；需要",
    note: "be involved in 表示参与。",
    family: "involvement",
    level: "AWL 1",
    tags: ["reading"],
    example: "Effective revision involves planning, practice, and reflection."
  },
  {
    word: "issue",
    pos: "n./v.",
    zh: "问题；议题；发布",
    note: "常指社会、学术或讨论中的议题。",
    family: "issuance",
    level: "AWL 1",
    tags: ["reading", "writing"],
    example: "The essay discusses the issue of online learning."
  },
  {
    word: "labour",
    pos: "n./v.",
    zh: "劳动；劳动力",
    note: "美式拼写为 labor。",
    family: "labourer",
    level: "AWL 1",
    tags: ["reading"],
    example: "Automation has changed the structure of the labour market."
  },
  {
    word: "legal",
    pos: "adj.",
    zh: "法律的；合法的",
    note: "illegal 是反义词。",
    family: "legally, legality",
    level: "AWL 1",
    tags: ["reading", "translation"],
    example: "The legal system protects the rights of students and teachers."
  },
  {
    word: "legislate",
    pos: "v.",
    zh: "立法；制定法律",
    note: "legislation 是阅读高频名词。",
    family: "legislation, legislative",
    level: "AWL 1",
    tags: ["reading"],
    example: "Governments may legislate to improve access to education."
  },
  {
    word: "major",
    pos: "adj./n./v.",
    zh: "主要的；专业；主修",
    note: "major in 表示主修某专业。",
    family: "majority",
    level: "AWL 1",
    tags: ["reading", "writing"],
    example: "A major challenge is keeping attention during long revision sessions."
  },
  {
    word: "method",
    pos: "n.",
    zh: "方法；办法",
    note: "method 常比 way 更正式。",
    family: "methodology",
    level: "AWL 1",
    tags: ["writing"],
    example: "The Cornell note-taking method can make review more efficient."
  },
  {
    word: "occur",
    pos: "v.",
    zh: "发生；出现",
    note: "occur to sb. 表示被某人想到。",
    family: "occurrence",
    level: "AWL 1",
    tags: ["reading"],
    example: "Mistakes often occur when students read too quickly."
  },
  {
    word: "percent",
    pos: "n./adj.",
    zh: "百分之...",
    note: "英式常写 per cent。",
    family: "percentage",
    level: "AWL 1",
    tags: ["reading"],
    example: "Only a small percent of the passage may contain the answer."
  },
  {
    word: "period",
    pos: "n.",
    zh: "时期；阶段；句号",
    note: "over a period of time 表示经过一段时间。",
    family: "periodic",
    level: "AWL 1",
    tags: ["reading"],
    example: "Memory becomes stronger over a period of repeated review."
  },
  {
    word: "policy",
    pos: "n.",
    zh: "政策；方针",
    note: "education policy / public policy。",
    family: "policymaker",
    level: "AWL 1",
    tags: ["reading", "writing"],
    example: "The new policy encourages universities to improve language courses."
  },
  {
    word: "principle",
    pos: "n.",
    zh: "原则；原理",
    note: "注意 principle 与 principal 的拼写差别。",
    family: "principled",
    level: "AWL 1",
    tags: ["translation"],
    example: "The principle of spaced repetition is simple but powerful."
  },
  {
    word: "proceed",
    pos: "v.",
    zh: "继续；进行；前往",
    note: "proceed with 表示继续做。",
    family: "procedure, process",
    level: "AWL 1",
    tags: ["reading"],
    example: "After reviewing the notes, proceed with a short practice test."
  },
  {
    word: "process",
    pos: "n./v.",
    zh: "过程；处理",
    note: "learning process / process information。",
    family: "processing",
    level: "AWL 1",
    tags: ["reading", "writing"],
    example: "Revision is a process of testing, correcting, and repeating."
  },
  {
    word: "require",
    pos: "v.",
    zh: "需要；要求",
    note: "require sb. to do sth. 表示要求某人做某事。",
    family: "requirement",
    level: "AWL 1",
    tags: ["translation"],
    example: "Good academic writing requires clear structure."
  },
  {
    word: "research",
    pos: "n./v.",
    zh: "研究；调查",
    note: "academic research / conduct research。",
    family: "researcher",
    level: "AWL 1",
    tags: ["reading", "writing"],
    example: "Research shows that testing yourself is better than rereading."
  },
  {
    word: "respond",
    pos: "v.",
    zh: "回应；反应",
    note: "respond to 表示对...作出回应。",
    family: "response, responsive",
    level: "AWL 1",
    tags: ["reading"],
    example: "Students respond well to feedback that is specific and timely."
  },
  {
    word: "role",
    pos: "n.",
    zh: "角色；作用",
    note: "play a role in 是高频写作搭配。",
    family: "role-play",
    level: "AWL 1",
    tags: ["writing"],
    example: "Sleep plays an important role in memory consolidation."
  },
  {
    word: "section",
    pos: "n.",
    zh: "部分；章节；部门",
    note: "常用于文章结构和考试版块。",
    family: "sectional",
    level: "AWL 1",
    tags: ["reading"],
    example: "Read the first and last sentence of each section carefully."
  },
  {
    word: "sector",
    pos: "n.",
    zh: "部门；行业；领域",
    note: "public sector / private sector。",
    family: "sectoral",
    level: "AWL 1",
    tags: ["reading"],
    example: "The education sector has adopted more online learning tools."
  },
  {
    word: "significant",
    pos: "adj.",
    zh: "重要的；显著的",
    note: "significant difference / significant impact。",
    family: "significance, significantly",
    level: "AWL 1",
    tags: ["reading", "writing"],
    example: "A small daily habit can lead to significant improvement."
  },
  {
    word: "similar",
    pos: "adj.",
    zh: "相似的",
    note: "be similar to 表示与...相似。",
    family: "similarity",
    level: "AWL 1",
    tags: ["reading"],
    example: "These two words look similar but have different meanings."
  },
  {
    word: "source",
    pos: "n.",
    zh: "来源；出处；源头",
    note: "source of information / reliable source。",
    family: "resource",
    level: "AWL 1",
    tags: ["reading", "writing"],
    example: "Always check whether a source is reliable before using it."
  },
  {
    word: "specific",
    pos: "adj.",
    zh: "具体的；特定的",
    note: "specific examples 能让作文更有说服力。",
    family: "specifically",
    level: "AWL 1",
    tags: ["writing"],
    example: "Specific feedback helps students correct repeated mistakes."
  },
  {
    word: "structure",
    pos: "n./v.",
    zh: "结构；组织",
    note: "sentence structure / essay structure。",
    family: "structural",
    level: "AWL 1",
    tags: ["writing", "translation"],
    example: "A clear structure makes an essay easier to follow."
  },
  {
    word: "theory",
    pos: "n.",
    zh: "理论；学说",
    note: "in theory 表示理论上。",
    family: "theoretical",
    level: "AWL 1",
    tags: ["reading"],
    example: "The theory explains why retrieval practice improves memory."
  },
  {
    word: "vary",
    pos: "v.",
    zh: "变化；不同",
    note: "vary from...to... 表示从...到...不等。",
    family: "variety, various",
    level: "AWL 1",
    tags: ["reading"],
    example: "Revision methods vary from student to student."
  }
];

const WRITING_CHUNKS = [
  { phrase: "It is evident that...", zh: "显然..." },
  { phrase: "A key factor is...", zh: "一个关键因素是..." },
  { phrase: "This indicates that...", zh: "这表明..." },
  { phrase: "In the context of...", zh: "在...背景下" },
  { phrase: "This approach can...", zh: "这种方法能够..." },
  { phrase: "Research shows that...", zh: "研究表明..." }
];

const STORAGE_KEY = "college-english-finals-tool-v1";

const state = {
  tab: "dashboard",
  goal: "balanced",
  filter: "all",
  query: "",
  online: true,
  onlineLoading: false,
  storageBlocked: false,
  currentQuiz: null,
  selectedAnswer: null,
  sprintLeft: 0,
  progress: {},
  wrongbook: [],
  onlineCache: {}
};

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));
let sprintTimer = null;

function boot() {
  hydrateState();
  bindEvents();
  populateSentenceSelect();
  renderAll();
  requestAnimationFrame(refreshIcons);
}

function hydrateState() {
  try {
    const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "{}");
    Object.assign(state, saved);
    state.tab = "dashboard";
    state.onlineLoading = false;
    state.storageBlocked = false;
    state.currentQuiz = null;
    state.selectedAnswer = null;
  } catch {
    state.storageBlocked = true;
  }
}

function persist() {
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        goal: state.goal,
        filter: state.filter,
        query: state.query,
        online: state.online,
        progress: state.progress,
        wrongbook: state.wrongbook,
        onlineCache: state.onlineCache
      })
    );
    state.storageBlocked = false;
  } catch {
    state.storageBlocked = true;
  }
}

function bindEvents() {
  $$(".tab").forEach((button) => {
    button.addEventListener("click", () => {
      state.tab = button.dataset.tab;
      renderAll();
    });
  });

  $$(".goal-option").forEach((button) => {
    button.addEventListener("click", () => {
      state.goal = button.dataset.goal;
      persist();
      renderAll();
    });
  });

  $$(".segment").forEach((button) => {
    button.addEventListener("click", () => {
      state.filter = button.dataset.filter;
      persist();
      renderVocab();
      refreshIcons();
    });
  });

  $("#wordSearch").addEventListener("input", (event) => {
    state.query = event.target.value.trim().toLowerCase();
    persist();
    renderVocab();
    refreshIcons();
  });

  $("#startSprint").addEventListener("click", () => {
    clearSprintTimer();
    state.sprintLeft = 10;
    state.tab = "quiz";
    nextQuiz();
  });

  $("#newQuizBtn").addEventListener("click", () => {
    clearSprintTimer();
    state.sprintLeft = 0;
    nextQuiz();
  });

  $("#wordGrid").addEventListener("click", handleWordAction);
  $("#quizBody").addEventListener("click", handleAnswer);
  $("#sentenceWord").addEventListener("change", renderSentences);
  $("#loadOnlineExamples").addEventListener("click", loadOnlineExamples);
  $("#reviewWrongBtn").addEventListener("click", reviewWrong);
  $("#wrongbookList").addEventListener("click", handleWrongbookAction);

  $("#onlineToggle").addEventListener("click", () => {
    state.online = !state.online;
    persist();
    renderAll();
  });

  $("#sourcesBtn").addEventListener("click", () => $("#sourcesDialog").showModal());
  $("#closeSources").addEventListener("click", () => $("#sourcesDialog").close());
}

function renderAll() {
  $$(".tab").forEach((tab) => {
    const selected = tab.dataset.tab === state.tab;
    tab.classList.toggle("is-active", selected);
    tab.setAttribute("aria-selected", String(selected));
  });
  $$(".panel").forEach((panel) => panel.classList.toggle("is-active", panel.id === `panel-${state.tab}`));
  $$(".goal-option").forEach((button) => {
    const selected = button.dataset.goal === state.goal;
    button.classList.toggle("is-selected", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  $$(".segment").forEach((button) => {
    const selected = button.dataset.filter === state.filter;
    button.classList.toggle("is-selected", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  $("#onlineToggle").classList.toggle("is-active", state.online);
  $("#onlineToggle").setAttribute("aria-pressed", String(state.online));
  $("#wordSearch").value = state.query;
  renderStats();
  renderDashboard();
  renderVocab();
  renderQuiz();
  renderSentences();
  renderWrongbook();
  refreshIcons();
}

function renderStats() {
  const entries = Object.entries(state.progress);
  const studied = entries.filter(([, item]) => item.attempts > 0).length;
  const mastered = entries.filter(([, item]) => item.correct >= 2 && item.correct >= item.wrong).length;
  const totalAttempts = entries.reduce((sum, [, item]) => sum + item.attempts, 0);
  const totalCorrect = entries.reduce((sum, [, item]) => sum + item.correct, 0);
  const wrongCount = state.wrongbook.length;
  const mastery = Math.round((mastered / WORDS.length) * 100);
  const accuracy = totalAttempts ? Math.round((totalCorrect / totalAttempts) * 100) : 0;

  $("#masteryPercent").textContent = `${mastery}%`;
  $("#masteryRing").style.background =
    `radial-gradient(circle at center, var(--paper) 58%, transparent 59%), conic-gradient(var(--teal) ${mastery * 3.6}deg, var(--line) 0deg)`;
  $("#studiedCount").textContent = `${studied}/${WORDS.length}`;
  $("#accuracyRate").textContent = `${accuracy}%`;
  $("#wrongCount").textContent = wrongCount;
  $("#sourceStatus").textContent = state.storageBlocked
    ? "浏览器限制保存，当前仅临时记录"
    : state.online
      ? "本地题库 + 在线增强"
      : "仅使用本地题库";
}

function renderDashboard() {
  const weak = getWeakWords().slice(0, 6);
  $("#weakWords").innerHTML = weak.length
    ? weak.map((word) => `<button class="word-chip" type="button" data-practice="${escapeHtml(word.word)}"><strong>${escapeHtml(word.word)}</strong><span>${escapeHtml(word.zh)}</span></button>`).join("")
    : `<div class="empty-state">先完成几道题，薄弱词会出现在这里。</div>`;

  $("#writingChunks").innerHTML = WRITING_CHUNKS.map(
    (chunk) => `<div class="chunk"><strong>${escapeHtml(chunk.phrase)}</strong><span>${escapeHtml(chunk.zh)}</span></div>`
  ).join("");

  const planWords = buildPlanWords();
  $("#todayPlan").innerHTML = planWords
    .map((word, index) => `<div class="mini-item"><strong>${index + 1}. ${escapeHtml(word.word)}</strong><span>${escapeHtml(word.zh)}</span></div>`)
    .join("");

  $("#weakWords").querySelectorAll("[data-practice]").forEach((button) => {
    button.addEventListener("click", () => {
      state.tab = "quiz";
      makeQuiz(button.dataset.practice);
      renderAll();
    });
  });
}

function renderVocab() {
  const filtered = getFilteredWords();
  if (!filtered.length) {
    $("#wordGrid").innerHTML = `<div class="empty-state">没有匹配的词。换个关键词或筛选条件试试。</div>`;
    return;
  }
  $("#wordGrid").innerHTML = filtered
    .map((word) => {
      const progress = state.progress[word.word] || { correct: 0, wrong: 0, attempts: 0 };
      const status = progress.correct >= 2 && progress.correct >= progress.wrong ? "已掌握" : `${progress.attempts} 次`;
      return `
        <article class="word-card">
          <div class="word-top">
            <div>
              <h3>${escapeHtml(word.word)}</h3>
              <span>${escapeHtml(word.pos)} ${escapeHtml(word.family)}</span>
            </div>
            <span class="word-tag">${escapeHtml(word.level)}</span>
          </div>
          <p class="word-zh">${escapeHtml(word.zh)}</p>
          <p class="word-note">${escapeHtml(word.note)}</p>
          <p class="example">${escapeHtml(word.example)}</p>
          <div class="word-actions">
            <button class="small-button" type="button" data-speak="${escapeHtml(word.word)}">
              <i data-lucide="volume-2"></i><span>发音</span>
            </button>
            <button class="small-button" type="button" data-practice-word="${escapeHtml(word.word)}">
              <i data-lucide="target"></i><span>${escapeHtml(status)}</span>
            </button>
            <button class="small-button" type="button" data-online-word="${escapeHtml(word.word)}">
              <i data-lucide="cloud-download"></i><span>在线</span>
            </button>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderQuiz() {
  if (!state.currentQuiz) {
    makeQuiz();
  }
  const quiz = state.currentQuiz;
  $("#quizMode").textContent = quiz.type === "meaning" ? "Meaning Check" : "Sentence Blank";
  $("#quizTitle").textContent = state.sprintLeft > 0 ? `冲刺还剩 ${state.sprintLeft} 题` : "单题练习";
  const prompt = quiz.type === "meaning"
    ? `<div class="prompt-card"><div class="word">${escapeHtml(quiz.word.word)}</div><p>${escapeHtml(quiz.word.pos)} ${escapeHtml(quiz.word.note)}</p></div>`
    : `<div class="prompt-card"><p>${escapeHtml(blankWord(quiz.word.example, quiz.word.word))}</p><p>选择最适合填入空格的词。</p></div>`;

  $("#quizBody").innerHTML = `
    ${prompt}
    <div class="answer-grid">
      ${quiz.options.map((option) => answerButton(option, quiz)).join("")}
    </div>
  `;

  $("#quizFeedback").innerHTML = state.selectedAnswer ? renderFeedback() : "";
}

function answerButton(option, quiz) {
  let status = "";
  if (state.selectedAnswer) {
    if (option.value === quiz.answer.value) status = " is-correct";
    if (option.value === state.selectedAnswer.value && option.value !== quiz.answer.value) status = " is-wrong";
  }
  return `<button class="answer-button${status}" type="button" data-answer="${encodeURIComponent(option.value)}">${escapeHtml(option.label)}</button>`;
}

function renderFeedback() {
  const quiz = state.currentQuiz;
  const correct = state.selectedAnswer.value === quiz.answer.value;
  const head = correct ? `<span class="feedback-good">答对了。</span>` : `<span class="feedback-bad">这里要回看。</span>`;
  return `${head} ${escapeHtml(quiz.word.word)}: ${escapeHtml(quiz.word.zh)}。${escapeHtml(quiz.word.note)}`;
}

function renderSentences() {
  const selected = $("#sentenceWord").value || WORDS[0].word;
  const word = WORDS.find((item) => item.word === selected) || WORDS[0];
  const cache = state.onlineCache[word.word];
  const online = cache?.examples?.length
    ? cache.examples.map((item) => sentenceCard(item.text, `Tatoeba · ${item.license || "CC BY"}`)).join("")
    : `<div class="empty-state">联网后可加载 Tatoeba 例句。</div>`;
  const dictionary = cache?.definition
    ? sentenceCard(cache.definition, "Free Dictionary API")
    : "";
  const synonyms = cache?.related?.length
    ? sentenceCard(cache.related.join(" / "), "Datamuse related words")
    : "";

  const loadButton = $("#loadOnlineExamples");
  loadButton.disabled = state.onlineLoading;
  loadButton.querySelector("span").textContent = state.onlineLoading ? "加载中" : "加载在线例句";

  $("#sentenceMain").innerHTML = `
    ${sentenceCard(word.example, "本地例句")}
    ${dictionary}
    ${synonyms}
    ${online}
  `;
}

function sentenceCard(text, source) {
  return `<article class="sentence-card"><blockquote>${escapeHtml(text)}</blockquote><footer>${escapeHtml(source)}</footer></article>`;
}

function renderWrongbook() {
  const latest = [...state.wrongbook].reverse();
  $("#wrongbookList").innerHTML = latest.length
    ? latest
        .map((item) => {
          const word = WORDS.find((entry) => entry.word === item.word);
          return `
            <article class="wrong-item">
              <div>
                <h3>${escapeHtml(item.word)}</h3>
                <p>${escapeHtml(word ? `${word.zh}。${word.note}` : "待复习词条")}</p>
              </div>
              <button class="small-button" type="button" data-review-word="${escapeHtml(item.word)}">
                <i data-lucide="play"></i><span>重练</span>
              </button>
            </article>
          `;
        })
        .join("")
    : `<div class="empty-state">还没有错题。错题会自动收进这里。</div>`;
}

function populateSentenceSelect() {
  $("#sentenceWord").innerHTML = WORDS.map((word) => `<option value="${escapeHtml(word.word)}">${escapeHtml(word.word)} - ${escapeHtml(word.zh)}</option>`).join("");
}

function handleWordAction(event) {
  const button = event.target.closest("button");
  if (!button) return;
  if (button.dataset.speak) {
    speak(button.dataset.speak);
  }
  if (button.dataset.practiceWord) {
    state.tab = "quiz";
    makeQuiz(button.dataset.practiceWord);
    renderAll();
  }
  if (button.dataset.onlineWord) {
    state.tab = "sentences";
    $("#sentenceWord").value = button.dataset.onlineWord;
    renderAll();
    loadOnlineExamples();
  }
}

function handleAnswer(event) {
  const button = event.target.closest("[data-answer]");
  if (!button || state.selectedAnswer) return;
  const value = decodeURIComponent(button.dataset.answer);
  const quiz = state.currentQuiz;
  const option = quiz.options.find((item) => item.value === value);
  state.selectedAnswer = option;
  recordAnswer(quiz.word.word, option.value === quiz.answer.value);
  renderQuiz();
  refreshIcons();
  if (state.sprintLeft > 0) {
    state.sprintLeft -= 1;
    clearSprintTimer();
    sprintTimer = window.setTimeout(() => {
      if (state.sprintLeft > 0) nextQuiz();
      else {
        state.currentQuiz = null;
        state.selectedAnswer = null;
        renderAll();
      }
    }, 900);
  }
}

function handleWrongbookAction(event) {
  const button = event.target.closest("[data-review-word]");
  if (!button) return;
  state.tab = "quiz";
  makeQuiz(button.dataset.reviewWord);
  renderAll();
}

function nextQuiz() {
  makeQuiz();
  renderAll();
}

function makeQuiz(preferredWord) {
  const word = preferredWord
    ? WORDS.find((item) => item.word === preferredWord) || pickWeightedWord()
    : pickWeightedWord();
  const type = Math.random() > 0.45 ? "meaning" : "blank";
  const options = makeOptions(word, type);
  state.currentQuiz = {
    type,
    word,
    answer: options.find((option) => option.correct),
    options: shuffle(options)
  };
  state.selectedAnswer = null;
}

function makeOptions(word, type) {
  const pool = shuffle(WORDS.filter((item) => item.word !== word.word)).slice(0, 3);
  if (type === "meaning") {
    return [
      { value: word.zh, label: word.zh, correct: true },
      ...pool.map((item) => ({ value: item.zh, label: item.zh, correct: false }))
    ];
  }
  return [
    { value: word.word, label: word.word, correct: true },
    ...pool.map((item) => ({ value: item.word, label: item.word, correct: false }))
  ];
}

function pickWeightedWord() {
  const weak = getWeakWords();
  if (weak.length && Math.random() < 0.62) return weak[Math.floor(Math.random() * Math.min(weak.length, 12))];
  return WORDS[Math.floor(Math.random() * WORDS.length)];
}

function getWeakWords() {
  return WORDS
    .map((word) => {
      const progress = state.progress[word.word] || { correct: 0, wrong: 0, attempts: 0 };
      const wrongbookHits = state.wrongbook.filter((item) => item.word === word.word).length;
      const score = progress.wrong * 3 + wrongbookHits * 2 - progress.correct + (progress.attempts === 0 ? 1 : 0);
      return { ...word, score };
    })
    .sort((a, b) => b.score - a.score);
}

function buildPlanWords() {
  if (state.goal === "wrong" && state.wrongbook.length) {
    const unique = [...new Set(state.wrongbook.map((item) => item.word))];
    return unique.map((word) => WORDS.find((entry) => entry.word === word)).filter(Boolean).slice(0, 6);
  }
  if (state.goal === "vocab") {
    return WORDS.filter((word) => !(state.progress[word.word]?.attempts)).slice(0, 6);
  }
  return getWeakWords().slice(0, 6);
}

function getFilteredWords() {
  return WORDS.filter((word) => {
    const matchesFilter = state.filter === "all" || word.tags.includes(state.filter);
    const haystack = `${word.word} ${word.zh} ${word.note} ${word.family} ${word.tags.join(" ")}`.toLowerCase();
    return matchesFilter && (!state.query || haystack.includes(state.query));
  });
}

function recordAnswer(word, isCorrect) {
  const progress = state.progress[word] || { correct: 0, wrong: 0, attempts: 0 };
  progress.attempts += 1;
  if (isCorrect) progress.correct += 1;
  else {
    progress.wrong += 1;
    state.wrongbook.push({
      word,
      at: new Date().toISOString(),
      prompt: state.currentQuiz?.type || "quiz"
    });
  }
  state.progress[word] = progress;
  persist();
  renderStats();
}

function blankWord(sentence, word) {
  const pattern = new RegExp(`\\b${escapeRegExp(word)}\\b`, "i");
  return sentence.replace(pattern, "______");
}

async function loadOnlineExamples() {
  const word = $("#sentenceWord").value || WORDS[0].word;
  if (!state.online) {
    $("#sourceStatus").textContent = "在线增强已关闭";
    return;
  }
  if (state.onlineLoading) return;
  state.onlineLoading = true;
  renderSentences();
  $("#sourceStatus").textContent = `正在加载 ${word}`;
  const [definitionResult, relatedResult, examplesResult] = await Promise.allSettled([
      fetchDefinition(word),
      fetchRelated(word),
      fetchExamples(word)
  ]);
  const definition = definitionResult.status === "fulfilled" ? definitionResult.value : "";
  const related = relatedResult.status === "fulfilled" ? relatedResult.value : [];
  const examples = examplesResult.status === "fulfilled" ? examplesResult.value : [];
  if (definition || related.length || examples.length) {
    state.onlineCache[word] = { definition, related, examples, updatedAt: new Date().toISOString() };
    persist();
    $("#sourceStatus").textContent = `${word} 在线资料已更新`;
  } else {
    $("#sourceStatus").textContent = "在线资料暂时不可用";
  }
  state.onlineLoading = false;
  renderSentences();
  refreshIcons();
}

async function fetchDefinition(word) {
  const response = await fetchWithTimeout(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`);
  if (!response.ok) return "";
  const payload = await response.json();
  const meanings = payload?.[0]?.meanings || [];
  const first = meanings.flatMap((item) => item.definitions || [])[0];
  const audio = payload?.[0]?.phonetics?.find((item) => item.audio)?.audio;
  if (audio) new Audio(audio).preload = "none";
  return first?.definition || "";
}

async function fetchRelated(word) {
  const response = await fetchWithTimeout(`https://api.datamuse.com/words?ml=${encodeURIComponent(word)}&max=6`);
  if (!response.ok) return [];
  const payload = await response.json();
  return payload.map((item) => item.word).filter(Boolean).slice(0, 6);
}

async function fetchExamples(word) {
  const url = new URL("https://api.tatoeba.org/v1/sentences");
  url.searchParams.set("lang", "eng");
  url.searchParams.set("q", word);
  url.searchParams.set("word_count", "4-18");
  url.searchParams.set("sort", "relevance");
  url.searchParams.set("limit", "4");
  url.searchParams.set("showtrans", "none");
  url.searchParams.set("is_unapproved", "no");
  const response = await fetchWithTimeout(url.toString());
  if (!response.ok) return [];
  const payload = await response.json();
  return (payload.data || []).map((item) => ({
    text: item.text,
    license: item.license,
    owner: item.owner
  }));
}

function reviewWrong() {
  const last = state.wrongbook[state.wrongbook.length - 1];
  state.tab = "quiz";
  makeQuiz(last?.word);
  renderAll();
}

function speak(word) {
  if (!("speechSynthesis" in window)) return;
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-US";
  utterance.rate = 0.9;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
}

function shuffle(items) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

async function fetchWithTimeout(resource, options = {}, timeoutMs = 9000) {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(resource, { ...options, signal: controller.signal });
  } finally {
    window.clearTimeout(timer);
  }
}

function clearSprintTimer() {
  if (!sprintTimer) return;
  window.clearTimeout(sprintTimer);
  sprintTimer = null;
}

function refreshIcons() {
  if (window.lucide) window.lucide.createIcons();
}

document.addEventListener("DOMContentLoaded", boot);
