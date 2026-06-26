const translations = {
  zh: {
    brandName: "林奕辰",
    navAbout: "關於",
    navWork: "事蹟",
    navLab: "實驗室",
    navContact: "聯絡",
    heroEyebrow: "創意工程師 / 互動設計者 / 生成藝術玩家",
    heroName: "林奕辰",
    heroTagline: "把想像力編譯成會發光的產品。",
    heroIntro: "我是一位虛構的台北數位創作者，專長是把資料視覺化、聲音互動、AI 原型與精緻介面揉成一個流暢體驗。",
    heroCta: "開始交流",
    heroCtaAlt: "觀看事蹟",
    chipPrototypes: "互動原型",
    chipRating: "合作評分",
    statYears: "年跨域創作",
    statTalks: "場分享與工作坊",
    statCommits: "個夜間提交",
    statAwards: "項虛構獎項",
    aboutEyebrow: "About",
    aboutTitle: "一個喜歡把複雜變漂亮的人。",
    aboutCardTitle: "關於我",
    aboutBody: "奕辰相信好產品像一首節奏精準的歌：資訊要清楚，動線要自然，細節要讓人想多停留一秒。他曾替博物館、音樂節、永續品牌與教育新創打造沉浸式網站與資料儀表板。",
    interestTitle: "興趣",
    interestA: "城市夜拍",
    interestB: "合成器",
    interestC: "咖啡沖煮",
    interestD: "生成藝術",
    skillTitle: "技能",
    workEyebrow: "Milestones",
    workTitle: "事蹟像晶片核心一樣，越多越快。",
    milestoneOneTitle: "霓虹資料劇場 Neon Data Theater",
    milestoneOneBody: "替虛構城市藝術節打造即時人流視覺化，將 18 個展區轉成會呼吸的光點地圖。",
    milestoneTwoTitle: "AI 共創筆記 Lumina Notes",
    milestoneTwoBody: "設計一套 bilingual AI 筆記原型，支援靈感摘要、語氣轉換與可視化心智圖。",
    milestoneThreeTitle: "海風永續儀表板",
    milestoneThreeBody: "把能源、天氣與社群回饋整理成適合董事會與民眾一起閱讀的互動報告。",
    labEyebrow: "Studio Signals",
    labTitle: "工作室裡永遠有新的實驗正在閃爍。",
    labOneTitle: "聲音驅動介面",
    labOneBody: "把鍵盤敲擊、環境音與互動節奏轉成微動畫，讓工具更有回饋感。",
    labTwoTitle: "可感知資料故事",
    labTwoBody: "用資料不是為了塞滿圖表，而是讓觀眾感覺到趨勢、重量與方向。",
    labThreeTitle: "輕量 AI 原型",
    labThreeBody: "用小而準的模型流程驗證產品想法，快速、清楚、容易被團隊接住。",
    contactEyebrow: "Contact",
    contactTitle: "想做一個會讓人停下來看的東西嗎？",
    contactBody: "歡迎寄信、追蹤社群，或約一杯虛構但香氣十足的手沖咖啡。",
    footerText: "© 2026 林奕辰 Ethan Lin. 虛構人物，真實靈感。"
  },
  en: {
    brandName: "Ethan Lin",
    navAbout: "About",
    navWork: "Milestones",
    navLab: "Lab",
    navContact: "Contact",
    heroEyebrow: "Creative engineer / Interaction designer / Generative art maker",
    heroName: "Ethan Lin",
    heroTagline: "Compiling imagination into luminous products.",
    heroIntro: "I am a fictional Taipei-based digital creator blending data visualization, sound interaction, AI prototypes, and refined interfaces into polished experiences.",
    heroCta: "Start a conversation",
    heroCtaAlt: "View milestones",
    chipPrototypes: "Prototypes",
    chipRating: "Partner score",
    statYears: "years across fields",
    statTalks: "talks and workshops",
    statCommits: "midnight commits",
    statAwards: "fictional awards",
    aboutEyebrow: "About",
    aboutTitle: "I make complicated things feel beautiful.",
    aboutCardTitle: "Profile",
    aboutBody: "Ethan believes a great product behaves like a song with perfect timing: clear information, natural flow, and details that invite people to stay one second longer. He has created immersive sites and data dashboards for museums, music festivals, sustainable brands, and education startups.",
    interestTitle: "Interests",
    interestA: "City nights",
    interestB: "Synths",
    interestC: "Pour-over coffee",
    interestD: "Generative art",
    skillTitle: "Skills",
    workEyebrow: "Milestones",
    workTitle: "More cores, more stories, more momentum.",
    milestoneOneTitle: "Neon Data Theater",
    milestoneOneBody: "Built a real-time crowd visualization for a fictional city arts festival, turning 18 venues into a breathing map of light.",
    milestoneTwoTitle: "Lumina Notes",
    milestoneTwoBody: "Designed a bilingual AI notes prototype for idea summaries, tone shifting, and visual mind maps.",
    milestoneThreeTitle: "Sea Breeze Sustainability Dashboard",
    milestoneThreeBody: "Translated energy, weather, and community feedback into an interactive report for boards and the public.",
    labEyebrow: "Studio Signals",
    labTitle: "There is always another experiment glowing in the studio.",
    labOneTitle: "Sound-driven interfaces",
    labOneBody: "Turns keystrokes, ambience, and interaction rhythm into micro-motions that make tools feel alive.",
    labTwoTitle: "Felt data stories",
    labTwoBody: "Data is not there to crowd charts; it should help audiences sense trend, weight, and direction.",
    labThreeTitle: "Lean AI prototypes",
    labThreeBody: "Uses small, precise model flows to test product ideas quickly, clearly, and collaboratively.",
    contactEyebrow: "Contact",
    contactTitle: "Want to build something that makes people stop scrolling?",
    contactBody: "Send a note, follow the socials, or schedule an entirely fictional but beautifully aromatic pour-over.",
    footerText: "© 2026 Ethan Lin. Fictional person, real inspiration."
  }
};

const root = document.documentElement;
const langToggle = document.querySelector("#langToggle");
const themeToggle = document.querySelector("#themeToggle");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let currentLang = localStorage.getItem("ecard-lang") || "zh";
let currentTheme = localStorage.getItem("ecard-theme") || "dark";

function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang === "zh" ? "zh-Hant" : "en";
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    node.textContent = translations[lang][key] || node.textContent;
  });
  langToggle.textContent = lang === "zh" ? "EN" : "中";
  localStorage.setItem("ecard-lang", lang);

  if (window.gsap && !reduceMotion) {
    gsap.fromTo("[data-i18n]", { opacity: 0.35, y: 8 }, {
      opacity: 1,
      y: 0,
      duration: 0.42,
      stagger: 0.006,
      ease: "power2.out"
    });
  }
}

function applyTheme(theme) {
  currentTheme = theme;
  root.dataset.theme = theme;
  localStorage.setItem("ecard-theme", theme);
}

langToggle.addEventListener("click", () => applyLanguage(currentLang === "zh" ? "en" : "zh"));
themeToggle.addEventListener("click", () => applyTheme(currentTheme === "dark" ? "light" : "dark"));

applyTheme(currentTheme);
applyLanguage(currentLang);

function initAnimations() {
  if (!window.gsap || !window.ScrollTrigger || reduceMotion) {
    document.querySelectorAll(".reveal").forEach((node) => {
      node.style.opacity = 1;
      node.style.transform = "none";
    });
    return;
  }

  gsap.registerPlugin(ScrollTrigger);
  gsap.to(".signature-orb", { y: -18, scale: 1.025, duration: 2.8, repeat: -1, yoyo: true, ease: "sine.inOut" });
  gsap.to(".ring", { rotate: "+=360", duration: 12, stagger: 1.1, repeat: -1, ease: "none" });
  gsap.to(".light-ray", { scaleY: 1.25, opacity: 0.85, duration: 1.4, repeat: -1, yoyo: true, stagger: 0.24, ease: "sine.inOut" });
  gsap.to(".signal-lines span", { x: 28, opacity: 0.18, duration: 1.1, repeat: -1, yoyo: true, stagger: 0.16, ease: "power1.inOut" });
  gsap.to(".metric-chip", { y: -18, duration: 1.8, repeat: -1, yoyo: true, stagger: 0.35, ease: "sine.inOut" });

  gsap.utils.toArray(".reveal").forEach((element) => {
    gsap.to(element, {
      opacity: 1,
      y: 0,
      duration: 0.9,
      ease: "power3.out",
      scrollTrigger: { trigger: element, start: "top 86%" }
    });
  });

  document.querySelectorAll(".skill-bars span").forEach((bar) => {
    ScrollTrigger.create({ trigger: bar, start: "top 88%", onEnter: () => bar.classList.add("bar-filled") });
  });

  document.querySelectorAll(".stat-value").forEach((node) => {
    const target = Number(node.dataset.count);
    const state = { value: 0 };
    gsap.to(state, {
      value: target,
      duration: 1.8,
      ease: "power2.out",
      scrollTrigger: { trigger: node, start: "top 88%" },
      onUpdate: () => { node.textContent = Math.round(state.value); }
    });
  });

  gsap.utils.toArray(".feature-tile, .timeline-item, .glass-card, .device-frame").forEach((card) => {
    card.addEventListener("mousemove", (event) => {
      const rect = card.getBoundingClientRect();
      gsap.to(card, {
        rotateY: ((event.clientX - rect.left) / rect.width - 0.5) * 8,
        rotateX: ((event.clientY - rect.top) / rect.height - 0.5) * -8,
        transformPerspective: 900,
        duration: 0.35,
        ease: "power2.out"
      });
    });
    card.addEventListener("mouseleave", () => gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.45, ease: "power2.out" }));
  });

  document.querySelectorAll(".magnetic").forEach((item) => {
    item.addEventListener("mousemove", (event) => {
      const rect = item.getBoundingClientRect();
      gsap.to(item, {
        x: (event.clientX - rect.left - rect.width / 2) * 0.12,
        y: (event.clientY - rect.top - rect.height / 2) * 0.18,
        duration: 0.28,
        ease: "power2.out"
      });
    });
    item.addEventListener("mouseleave", () => gsap.to(item, { x: 0, y: 0, duration: 0.35, ease: "elastic.out(1, 0.45)" }));
  });
}

function initCursorGlow() {
  const glow = document.querySelector(".cursor-glow");
  window.addEventListener("pointermove", (event) => {
    if (window.gsap && !reduceMotion) {
      gsap.to(glow, { x: event.clientX, y: event.clientY, duration: 0.6, ease: "power2.out" });
    } else {
      glow.style.transform = `translate(${event.clientX - 272}px, ${event.clientY - 272}px)`;
    }
  });
}

function initCanvas() {
  const canvas = document.querySelector("#heroCanvas");
  const ctx = canvas.getContext("2d");
  let width;
  let height;
  let particles = [];
  const pointer = { x: 0, y: 0 };

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    particles = Array.from({ length: Math.min(120, Math.floor(width / 10)) }, (_, index) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2.8 + 0.7,
      speed: Math.random() * 0.45 + 0.18,
      phase: Math.random() * Math.PI * 2,
      hue: index % 3
    }));
  }

  function draw(time) {
    ctx.clearRect(0, 0, width, height);
    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, currentTheme === "dark" ? "rgba(105,215,255,0.08)" : "rgba(0,122,255,0.08)");
    gradient.addColorStop(0.5, currentTheme === "dark" ? "rgba(255,122,200,0.08)" : "rgba(197,27,125,0.08)");
    gradient.addColorStop(1, currentTheme === "dark" ? "rgba(215,255,98,0.06)" : "rgba(106,141,0,0.08)");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    particles.forEach((p, index) => {
      const wave = Math.sin(time * 0.001 + p.phase) * 24;
      p.x += Math.cos(p.phase + time * 0.0004) * p.speed + (pointer.x - p.x) * 0.0008;
      p.y += Math.sin(p.phase + time * 0.0005) * p.speed + (pointer.y - p.y) * 0.0008;
      if (p.x < -20) p.x = width + 20;
      if (p.x > width + 20) p.x = -20;
      if (p.y < -20) p.y = height + 20;
      if (p.y > height + 20) p.y = -20;

      const colors = currentTheme === "dark"
        ? ["105,215,255", "255,122,200", "215,255,98"]
        : ["0,122,255", "197,27,125", "106,141,0"];
      ctx.beginPath();
      ctx.arc(p.x + wave, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${colors[p.hue]}, 0.45)`;
      ctx.fill();

      const next = particles[(index + 7) % particles.length];
      const distance = Math.hypot(next.x - p.x, next.y - p.y);
      if (distance < 150) {
        ctx.beginPath();
        ctx.moveTo(p.x + wave, p.y);
        ctx.lineTo(next.x, next.y);
        ctx.strokeStyle = `rgba(${colors[p.hue]}, ${0.16 - distance / 1200})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    });

    requestAnimationFrame(draw);
  }

  window.addEventListener("resize", resize);
  window.addEventListener("pointermove", (event) => {
    pointer.x = event.clientX;
    pointer.y = event.clientY;
  });
  resize();
  requestAnimationFrame(draw);
}

window.addEventListener("load", () => {
  initAnimations();
  initCursorGlow();
  initCanvas();
});
