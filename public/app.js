// ---------- データ ----------
const GH = "https://github.com/LawrenceTurnerW/";

const CATEGORIES = [
  { id: "all", label: "すべて", icon: "🗂️" },
  { id: "work", label: "仕事", icon: "💼" },
  { id: "arvr", label: "AR / VR", icon: "🥽" },
  { id: "web", label: "Web・クラウド", icon: "☁️" },
  { id: "hw", label: "ハードウェア", icon: "🔌" },
  { id: "game", label: "ゲーム", icon: "🎮" },
  { id: "tool", label: "AI・ツール", icon: "🛠️" },
];

const PROJECTS = [
  { cat: "work", name: "SABERA スマート眼鏡", icon: "👓", desc: "jig.jp の新規事業として、鯖江発の日常使いできる AR グラスを開発中。プロダクトオーナーを担当。", tech: "AR グラス / プロダクトオーナー", url: "https://note.com/jigjp_recruit/n/nc13e1d2517e9", urlLabel: "インタビュー記事を読む" },
  { cat: "work", name: "ふわっち", icon: "📡", desc: "ライブ配信サービス。サーバグループで機能開発と運用を担当（2〜4 年目）。", tech: "Java / バックエンド" },
  { cat: "arvr", name: "AR-HANABI-project", icon: "🎆", desc: "Pico 4 で現実の空に花火を打ち上げる AR 体験。Web アプリから花火の形を指定して打ち上げられる。", tech: "Unity / AR Foundation / Pico SDK" },
  { cat: "arvr", name: "HalloweenBattle", icon: "🎃", desc: "Quest 3 の空間メッシュを使い、現実の壁や机でオブジェクトが跳ね返るハロウィンバトル。", tech: "Unity / C# / Quest 3" },
  { cat: "arvr", name: "ar-oni-hunt", icon: "👹", desc: "現実世界が舞台の AR 鬼ごっこ。スマホをかざすと鬼が見える。", tech: "JavaScript / WebAR" },
  { cat: "arvr", name: "MultiWorld", icon: "🌐", desc: "WebXR（Android）とカメラ＋ジャイロ（iOS）で動く AR マルチプレイの試作。", tech: "A-Frame / WebXR / Cloudflare Pages / Durable Objects" },
  { cat: "arvr", name: "AR-position-sync", icon: "🔄", desc: "AR マルチプレイ向けのワンクリック位置同期システム。作った後に公式から同等機能が出た。", tech: "Unity / AR Foundation" },
  { cat: "arvr", name: "ARCameraToModelV2", icon: "📷", desc: "ヘッドセットのパススルー映像から 3D モデルを作る。", tech: "Unity / Passthrough API" },
  { cat: "arvr", name: "transform-character-in-AR", icon: "🪞", desc: "Pico 4 の AR で自分がキャラクターに変身する。", tech: "Unity / ShaderLab / Pico 4" },
  { cat: "arvr", name: "VRSteelBeamCrossing", icon: "🏗️", desc: "VR 鉄骨渡り。高所の鉄骨を渡るスリル体験。", tech: "Unity / C#" },
  { cat: "arvr", name: "LGG_Drive", icon: "🚗", desc: "Looking Glass Go で画面から飛び出して見えるドライブゲーム。", tech: "Unity / Looking Glass" },
  { cat: "arvr", name: "ARBusinessCard", icon: "💳", desc: "A-Frame で作った AR 名刺。", tech: "A-Frame / HTML" },
  { cat: "hw", name: "m5-stopwatch-face", icon: "⏱️", desc: "M5Stack StopWatch を、ブラウザから文字盤を着せ替えられる時計にする。作った文字盤やアプリの投稿、AI での生成、効果音選びもできる。", tech: "C / Web Bluetooth / QuickJS / Cloudflare Workers / D1", demo: "https://m5stopwatch.lawrenceturnerw.com/" },
  { cat: "hw", name: "DigitalPinBadge", icon: "📛", desc: "デジタルピンバッジを作るプロジェクト。", tech: "C++" },
  { cat: "web", name: "gift-reactor", icon: "🎁", desc: "配信で投げられたギフトを Plinko 台に落として眺めるローカル Web ページ。アダプタを 1 つ書けばどの配信サービスでも動く。", tech: "JavaScript" },
  { cat: "web", name: "SDPromptStudio", icon: "🎨", desc: "AI 画像生成のプロンプトを、AI の助けを借りながら GUI で調整するツール。", tech: "JavaScript / LLM" },
  { cat: "game", name: "acrylic-stage", icon: "🎤", desc: "机に置いたアクスタが魔法アイドルとしてライブ（＝戦闘）に出撃する自動進行型 RPG（ファン制作物）。", tech: "TypeScript" },
  { cat: "game", name: "GAW_01_FishEater", icon: "🐟", desc: "Unity で作った小さなゲーム。", tech: "Unity / C#" },
  { cat: "tool", name: "unity-mcp-playbook", icon: "🤖", desc: "Claude Code に Unity でゲームを自走で作らせるためのスキルと知見集。", tech: "Claude Code / Unity MCP" },
  { cat: "tool", name: "free-3d-models", icon: "🧊", desc: "ゲーム・映像・Web・VR/AR などに個人・商用で使える無料 3D モデル集。", tech: "3D モデル" },
  { cat: "tool", name: "UnityQuest3Template", icon: "📦", desc: "Unity で Quest 3 開発を始めるときのテンプレート。", tech: "Unity" },
];

// jig.jp などで書いた記事。{ title, url, date: "YYYY-MM-DD", site, summary }
const ARTICLES = [
  {
    title: "jig.jpで働いているエンジニアってどんな人？#3",
    url: "https://note.com/jigjp_recruit/n/nc13e1d2517e9",
    date: "2026-02-20",
    site: "jig.jp 採用情報（note）",
    summary: "エンジニアから新規事業（AR グラス）のプロダクトオーナーになるまでのインタビュー。",
  },
];

const TRASH = [
  { name: "ARTowerDefense", icon: "🛡️", desc: "AR 空間のタワーディフェンス（作りかけ）" },
  { name: "AR_GOLF", icon: "⛳", desc: "AR でゴルフやりたい" },
  { name: "ARMoneyThrowing", icon: "💸", desc: "お金無限に欲しい" },
  { name: "AR_SUIKAWARI", icon: "🍉", desc: "AR でスイカ割りやるぞ" },
];

// ---------- ユーティリティ ----------
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const isMobile = () => matchMedia("(max-width: 700px)").matches;

function h(tag, attrs = {}, ...children) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k === "class") el.className = v;
    else if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, v === true ? "" : v);
  }
  for (const c of children.flat()) {
    if (c == null || c === false) continue;
    el.append(c instanceof Node ? c : document.createTextNode(String(c)));
  }
  return el;
}

// ---------- ウィンドウ管理 ----------
let zTop = 100;
const tasks = $("#tasks");

function win(id) { return document.getElementById(`win-${id}`); }

function focusWin(w) {
  w.style.zIndex = ++zTop;
  $$(".win").forEach((x) => x.classList.toggle("active", x === w));
  $$(".task").forEach((t) => t.classList.toggle("active", t.dataset.win === w.id && !w.hidden));
}

function placeWin(w) {
  if (w.dataset.placed) return;
  w.dataset.placed = "1";
  const deskW = innerWidth;
  const width = Math.min(w.offsetWidth || 400, deskW - 16);
  const fx = parseFloat(w.dataset.x || "0.3");
  const x = Math.max(100, Math.min(deskW - width - 8, Math.round(deskW * fx)));
  const y = parseInt(w.dataset.y || "60", 10);
  w.style.left = `${x}px`;
  w.style.top = `${y}px`;
}

function openWin(id) {
  const w = win(id);
  if (!w) return;
  const wasHidden = w.hidden;
  w.hidden = false;
  placeWin(w);
  if (wasHidden) {
    w.classList.remove("opening");
    void w.offsetWidth;
    w.classList.add("opening");
  }
  let t = $(`.task[data-win="${w.id}"]`);
  if (!t) {
    t = h("button", { class: "task open", "data-win": w.id, title: w.dataset.title, "aria-label": w.dataset.title }, w.dataset.icon);
    t.addEventListener("click", () => {
      if (w.hidden) { w.hidden = false; focusWin(w); }
      else if (w.classList.contains("active")) { minimizeWin(w); }
      else focusWin(w);
    });
    tasks.append(t);
  }
  focusWin(w);
  onOpen[id]?.();
}

function minimizeWin(w) {
  w.hidden = true;
  w.classList.remove("active");
  $(`.task[data-win="${w.id}"]`)?.classList.remove("active");
}

function closeWin(w) {
  w.hidden = true;
  w.classList.remove("active", "maximized");
  $(`.task[data-win="${w.id}"]`)?.remove();
}

function toggleMax(w) {
  const max = w.classList.toggle("maximized");
  const btn = $('.title-bar-controls button[aria-label="Maximize"], .title-bar-controls button[aria-label="Restore"]', w);
  if (btn) btn.setAttribute("aria-label", max ? "Restore" : "Maximize");
}

for (const w of $$(".win")) {
  w.addEventListener("pointerdown", () => focusWin(w));
  w.querySelector('[aria-label="Minimize"]').addEventListener("click", () => minimizeWin(w));
  w.querySelector('[aria-label="Maximize"]').addEventListener("click", () => toggleMax(w));
  w.querySelector('[aria-label="Close"]').addEventListener("click", () => closeWin(w));

  const bar = w.querySelector(".title-bar");
  bar.addEventListener("dblclick", (e) => { if (!e.target.closest("button")) toggleMax(w); });
  bar.addEventListener("pointerdown", (e) => {
    if (e.target.closest("button") || isMobile() || w.classList.contains("maximized")) return;
    const sx = e.clientX - w.offsetLeft;
    const sy = e.clientY - w.offsetTop;
    bar.setPointerCapture(e.pointerId);
    const move = (ev) => {
      const x = Math.min(innerWidth - 60, Math.max(60 - w.offsetWidth, ev.clientX - sx));
      const y = Math.min(innerHeight - 80, Math.max(0, ev.clientY - sy));
      w.style.left = `${x}px`;
      w.style.top = `${y}px`;
    };
    const up = () => { bar.removeEventListener("pointermove", move); bar.removeEventListener("pointerup", up); };
    bar.addEventListener("pointermove", move);
    bar.addEventListener("pointerup", up);
  });
}

// [data-open] を持つボタン（スタートメニュー内など）は 1 クリックで開く
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-open]:not(.icon)");
  if (!b) return;
  openWin(b.dataset.open);
  closeStart();
});

// デスクトップアイコン：PC はダブルクリック、スマホはタップ
for (const icon of $$(".icon")) {
  icon.addEventListener("click", (e) => {
    $$(".icon").forEach((i) => i.classList.toggle("selected", i === icon));
    if (icon.tagName === "A" && !isMobile()) e.preventDefault();
    if (isMobile() && icon.dataset.open) openWin(icon.dataset.open);
  });
  icon.addEventListener("dblclick", () => {
    if (icon.dataset.open) openWin(icon.dataset.open);
    else if (icon.href) window.open(icon.href, "_blank", "noopener");
  });
  icon.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && icon.dataset.open) { e.preventDefault(); openWin(icon.dataset.open); }
  });
}
$("#desktop").addEventListener("pointerdown", (e) => {
  if (e.target === $("#desktop") || e.target === $("#icons")) $$(".icon").forEach((i) => i.classList.remove("selected"));
});

// ---------- スタートメニュー ----------
const startBtn = $("#start");
const startMenu = $("#startmenu");
function closeStart() { startMenu.hidden = true; startBtn.setAttribute("aria-expanded", "false"); }
startBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  const open = startMenu.hidden;
  startMenu.hidden = !open;
  startBtn.setAttribute("aria-expanded", String(open));
  if (open && !isMobile()) $("#sm-search").focus();
});
document.addEventListener("pointerdown", (e) => {
  if (!startMenu.hidden && !startMenu.contains(e.target) && !startBtn.contains(e.target)) closeStart();
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeStart(); });
$("#sm-search").addEventListener("input", (e) => {
  const q = e.target.value.trim().toLowerCase();
  $$("#sm-programs li").forEach((li) => { li.hidden = q && !li.textContent.toLowerCase().includes(q); });
});
$("#sm-search").addEventListener("keydown", (e) => {
  if (e.key !== "Enter") return;
  const first = $$("#sm-programs li").find((li) => !li.hidden);
  first?.querySelector("button")?.click();
});
$("#shutdown").addEventListener("click", () => {
  closeStart();
  $$(".win").forEach(closeWin);
  const wel = $("#welcome");
  $("span", wel).textContent = "シャットダウンしています…";
  wel.classList.remove("gone");
  setTimeout(() => {
    $("span", wel).textContent = "ようこそ";
    setTimeout(() => { wel.classList.add("gone"); openWin("readme"); }, 900);
  }, 1300);
});

// デスクトップの表示
$("#show-desktop").addEventListener("click", () => {
  const visible = $$(".win").filter((w) => !w.hidden);
  if (visible.length) visible.forEach(minimizeWin);
  else $$(".task").forEach((t) => { const w = document.getElementById(t.dataset.win); w.hidden = false; });
});

// ---------- 時計 ----------
function tick() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, "0");
  $("#clock").innerHTML = "";
  $("#clock").append(`${d.getHours()}:${p(d.getMinutes())}`, h("br"), `${d.getFullYear()}/${p(d.getMonth() + 1)}/${p(d.getDate())}`);
  $("#clock").dateTime = d.toISOString();
}
tick();
setInterval(tick, 10_000);

// ---------- プロジェクト（エクスプローラー） ----------
let currentCat = "all";
let selected = null;

function renderCats() {
  const ul = $("#project-cats");
  ul.innerHTML = "";
  for (const c of CATEGORIES) {
    const n = c.id === "all" ? PROJECTS.length : PROJECTS.filter((p) => p.cat === c.id).length;
    ul.append(h("li", {}, h("button", {
      "aria-current": String(c.id === currentCat),
      onclick: () => { currentCat = c.id; selected = null; $("#project-search").value = ""; renderCats(); renderProjects(); },
    }, `${c.icon} ${c.label} (${n})`)));
  }
}

function renderProjects() {
  const q = $("#project-search").value.trim().toLowerCase();
  const list = PROJECTS.filter((p) =>
    (currentCat === "all" || p.cat === currentCat) &&
    (!q || `${p.name} ${p.desc} ${p.tech}`.toLowerCase().includes(q)));
  const grid = $("#project-grid");
  grid.innerHTML = "";
  for (const p of list) {
    const el = h("button", { class: "item", "aria-pressed": String(selected === p), title: p.desc },
      h("span", { class: "glyph" }, p.icon), h("span", { class: "label" }, p.name));
    el.addEventListener("click", () => { selected = p; renderProjects(); });
    el.addEventListener("dblclick", () => { const u = projectUrl(p); if (u) window.open(u, "_blank", "noopener"); });
    grid.append(el);
  }
  const cat = CATEGORIES.find((c) => c.id === currentCat);
  $("#crumbs").textContent = `コンピューター ▸ プロジェクト ▸ ${cat.label}${q ? ` ▸ 「${q}」の検索結果` : ""}`;
  $("#project-count").textContent = `${list.length} 個の項目${selected ? "（1 個選択）" : ""}`;
  renderDetails();
}

// 仕事のものは GitHub ではなく個別 URL（なければリンクなし）
function projectUrl(p) { return p.cat === "work" ? p.url : GH + p.name; }

function renderDetails() {
  const d = $("#project-details");
  d.innerHTML = "";
  if (!selected) {
    d.append(h("span", { class: "glyph" }, "📁"),
      h("div", {}, h("div", { class: "d-name" }, "プロジェクト"),
        h("div", { class: "d-desc muted" }, "項目をクリックすると詳細を表示します。ダブルクリックで GitHub を開きます。")));
    return;
  }
  const p = selected;
  d.append(
    h("span", { class: "glyph" }, p.icon),
    h("div", {},
      h("div", { class: "d-name" }, p.name),
      h("div", { class: "d-desc" }, p.desc),
      h("div", { class: "d-tech" }, `技術: ${p.tech}`)),
    h("div", { class: "d-actions" },
      projectUrl(p) && h("a", { href: projectUrl(p), target: "_blank", rel: "noopener" }, h("button", {}, p.urlLabel || "GitHub で開く")),
      p.demo && h("a", { href: p.demo, target: "_blank", rel: "noopener" }, h("button", {}, "デモを開く"))),
  );
}

$("#project-search").addEventListener("input", () => { selected = null; renderProjects(); });
renderCats();
renderProjects();

// ---------- 記事 ----------
function renderArticles() {
  const ul = $("#article-list");
  ul.innerHTML = "";
  if (!ARTICLES.length) {
    ul.append(h("li", { class: "muted" }, "記事は準備中です。"));
    return;
  }
  for (const a of [...ARTICLES].sort((x, y) => (y.date || "").localeCompare(x.date || ""))) {
    ul.append(h("li", {},
      h("a", { href: a.url, target: "_blank", rel: "noopener" }, a.title),
      a.summary && h("div", { class: "desc" }, a.summary),
      h("div", { class: "meta" }, [a.date, a.site].filter(Boolean).join(" ・ "))));
  }
}
renderArticles();

// ---------- ごみ箱 ----------
function renderTrash() {
  const ul = $("#trash-list");
  ul.innerHTML = "";
  for (const t of TRASH) {
    ul.append(h("li", {},
      h("a", { href: GH + t.name, target: "_blank", rel: "noopener" }, `${t.icon} ${t.name}`),
      h("div", { class: "meta" }, t.desc)));
  }
}
renderTrash();
$("#empty-trash").addEventListener("click", () => {
  alert("ごみ箱を空にできませんでした。\nまだ作る気があるようです。");
});

// ---------- 最近の更新（Worker の /api/repos） ----------
let recentLoaded = false;
const rtf = new Intl.RelativeTimeFormat("ja", { numeric: "auto" });
function ago(iso) {
  const diff = (new Date(iso) - Date.now()) / 1000;
  const units = [["year", 31536000], ["month", 2592000], ["day", 86400], ["hour", 3600], ["minute", 60]];
  for (const [u, s] of units) if (Math.abs(diff) >= s) return rtf.format(Math.round(diff / s), u);
  return "たった今";
}
async function loadRecent() {
  if (recentLoaded) return;
  recentLoaded = true;
  const ul = $("#recent-list");
  try {
    const res = await fetch("/api/repos");
    if (!res.ok) throw new Error(res.status);
    const repos = await res.json();
    ul.innerHTML = "";
    for (const r of repos) {
      ul.append(h("li", {},
        h("a", { href: r.url, target: "_blank", rel: "noopener" }, r.name),
        r.description && h("div", { class: "desc" }, r.description),
        h("div", { class: "meta" }, [r.language, `${ago(r.pushedAt)}に更新`].filter(Boolean).join(" ・ "))));
    }
  } catch {
    recentLoaded = false;
    ul.innerHTML = "";
    ul.append(h("li", { class: "muted" }, "読み込めませんでした。"),
      h("li", {}, h("a", { href: "https://github.com/LawrenceTurnerW?tab=repositories", target: "_blank", rel: "noopener" }, "GitHub で見る")));
  }
}

// ---------- ネットワーク（/api/sites） ----------
const NET_GROUPS = [
  { id: "domain", label: "このドメイン（lawrenceturnerw.com）" },
  { id: "neighbor", label: "ご近所のネットワーク" },
];
// このドメインの末尾に置く「建設予定地」
const NET_PLACEHOLDER = {
  name: "（建設予定地）", icon: "🚧", host: "*.lawrenceturnerw.com",
  desc: "ここに次のプロダクトが建つ予定です。完成時期は未定です。", group: "domain", ghost: true,
};
let netSites = null;
let netSelected = null;
let netLoading = null;

function netState(s) {
  if (s.ghost) return { cls: "", text: "未接続（まだ存在しません）" };
  if (s.online === undefined) return { cls: "", text: "確認中…" };
  if (s.self) return { cls: "on", text: "オンライン（あなたが今見ています）" };
  if (s.online) return { cls: "on", text: `オンライン（応答 ${s.ms} ms）` };
  return { cls: "off", text: "応答なし（たぶん寝ています）" };
}

function renderNetwork() {
  const list = $("#net-list");
  list.innerHTML = "";
  const sites = [...(netSites || []), NET_PLACEHOLDER];
  for (const g of NET_GROUPS) {
    const items = sites.filter((s) => s.group === g.id);
    if (!items.length) continue;
    const real = items.filter((s) => !s.ghost).length;
    list.append(h("div", { class: "net-group" }, `${g.label} (${real})`));
    const grid = h("div", { class: "net-items" });
    for (const s of items) {
      const st = netState(s);
      const el = h("button", { class: `item${s.ghost ? " ghost" : ""}`, "aria-pressed": String(netSelected === s), title: s.desc },
        h("span", { class: "glyph" }, s.icon, h("span", { class: `dot ${st.cls}` })),
        h("span", { class: "text" }, h("span", { class: "label" }, s.name), h("span", { class: "host" }, s.host)));
      el.addEventListener("click", () => { netSelected = s; renderNetwork(); });
      el.addEventListener("dblclick", () => { if (s.url && !s.self) window.open(s.url, "_blank", "noopener"); });
      grid.append(el);
    }
    list.append(grid);
  }

  const d = $("#net-details");
  d.innerHTML = "";
  const s = netSelected;
  if (!s) {
    d.append(h("span", { class: "glyph" }, "🌐"),
      h("div", {}, h("div", { class: "d-name" }, "ネットワーク"),
        h("div", { class: "d-desc muted" }, "このドメインで動いているサイトの一覧です。ダブルクリックで開きます。")));
  } else {
    d.append(h("span", { class: "glyph" }, s.icon),
      h("div", {},
        h("div", { class: "d-name" }, s.name),
        h("div", { class: "d-desc" }, s.desc),
        h("div", { class: "d-tech" }, `${s.host} ・ ${netState(s).text}`)),
      h("div", { class: "d-actions" },
        s.url && !s.self && h("a", { href: s.url, target: "_blank", rel: "noopener" }, h("button", {}, "開く"))));
  }

  if (netSites) {
    const on = netSites.filter((x) => x.online).length;
    $("#net-status").textContent = `ネットワーク探索は有効です ・ ${netSites.length} 台のコンピューター（${on} 台オンライン）`;
  }
}

function loadNetwork(force = false) {
  if (netLoading && !force) return netLoading;
  $("#net-status").textContent = "ネットワークを探索しています…";
  netLoading = fetch("/api/sites")
    .then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then((data) => {
      netSites = data.sites;
      if (netSelected) netSelected = netSites.find((x) => x.url === netSelected.url) || (netSelected.ghost ? netSelected : null);
      renderNetwork();
      return true;
    })
    .catch(() => {
      netLoading = null;
      $("#net-status").textContent = "ネットワークに接続できませんでした。ケーブルが抜けていませんか？";
      return false;
    });
  return netLoading;
}
renderNetwork();
$("#net-refresh").addEventListener("click", () => loadNetwork(true));

$("#net-diagnose").addEventListener("click", async () => {
  $("#diag-title").textContent = "問題を検出しています…";
  $("#diag-msg").textContent = "";
  $("#diag-progress").hidden = false;
  openWin("diag");
  const wait = new Promise((r) => setTimeout(r, 2200)); // 診断っぽさのための待ち時間
  const [ok] = await Promise.all([loadNetwork(true), wait]);
  $("#diag-progress").hidden = true;
  const down = (netSites || []).filter((x) => !x.online);
  if (!ok || !netSites) {
    $("#diag-title").textContent = "問題を特定できませんでした";
    $("#diag-msg").textContent = "ネットワークそのものが見つかりません。\nとりあえずルーターを再起動してみてください。";
  } else if (down.length) {
    $("#diag-title").textContent = "問題が見つかりました";
    $("#diag-msg").textContent = `${down.map((x) => x.name).join("、")} が応答しません。\n開発者に連絡しましたが、まだ寝ているようです。`;
  } else {
    $("#diag-title").textContent = "問題は検出されませんでした";
    $("#diag-msg").textContent = `${netSites.length} 台すべて元気に動いています。\n強いて言えば、開発者の睡眠時間が不足しています。`;
  }
});
$("#diag-close").addEventListener("click", () => closeWin(win("diag")));

const onOpen = { recent: loadRecent, network: () => loadNetwork() };

// ---------- 起動 ----------
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
setTimeout(() => {
  $("#welcome").classList.add("gone");
  const fromHash = location.hash.slice(1).split(",").filter((id) => win(id));
  if (fromHash.length) fromHash.forEach(openWin);
  else if (!isMobile()) { openWin("readme"); openWin("about"); }
}, reduce ? 0 : 1100);
