// demo.lawrenceturnerw.com
// 「demo.exe」：この Worker がどこで動いているかを Windows 7 風のウィンドウで見せるだけのデモ。

const esc = (v: unknown) =>
	String(v ?? "不明").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function page(rows: [string, unknown][]): string {
	const table = rows.map(([k, v]) => `<tr><td>${esc(k)}</td><td>${esc(v)}</td></tr>`).join("");
	return `<!doctype html>
<html lang="ja">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>demo.exe</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/7.css@0.21.1/dist/7.css">
<style>
  :root { --font: "Segoe UI", "Meiryo UI", Meiryo, "Hiragino Sans", sans-serif; }
  * { box-sizing: border-box; }
  html, body { margin: 0; min-height: 100%; }
  body {
    min-height: 100dvh; display: grid; place-items: center; padding: 16px;
    font-family: var(--font); font-size: 12px;
    background-color: #0e5aa7;
    background-image:
      radial-gradient(ellipse 60% 45% at 62% 48%, rgba(140, 220, 255, .55), transparent 70%),
      radial-gradient(ellipse 30% 80% at 30% 110%, rgba(110, 230, 160, .45), transparent 70%),
      linear-gradient(160deg, #0a3f86 0%, #1475c9 45%, #0c5bb0 70%, #06306b 100%);
  }
  .window, .window button, table { font-family: var(--font); }
  .window { width: min(460px, 100%); }
  .title-bar { cursor: default; user-select: none; touch-action: none; }
  .title-bar-text { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-width: 0; }
  h1 { font-size: 15px; font-weight: normal; color: #1e3287; margin: 0 0 8px; }
  table { width: 100%; border-collapse: collapse; background: #fff; border: 1px solid #b6c6d8; }
  td { padding: 4px 8px; border-bottom: 1px solid #eef2f7; }
  td:first-child { color: #555; width: 42%; }
  .row { display: flex; gap: 8px; justify-content: flex-end; margin-top: 12px; flex-wrap: wrap; }
  .muted { color: #666; }
  a { text-decoration: none; }
  /* 応答なし */
  #main.hung .window-body { filter: brightness(1.35) grayscale(.6) opacity(.7); pointer-events: none; transition: filter 1.2s; }
  #main.hung { cursor: progress; }
  #crash { position: fixed; inset: 0; display: grid; place-items: center; padding: 16px; }
  #crash[hidden] { display: none; }
  #crash .window { width: min(400px, 100%); }
  .crash-body { display: flex; gap: 12px; align-items: flex-start; }
  .crash-body .big { font-size: 32px; line-height: 1; }
</style>
</head>
<body>
<section class="window active glass" id="main">
  <div class="title-bar">
    <div class="title-bar-text" id="title">demo.exe</div>
    <div class="title-bar-controls">
      <button aria-label="Minimize" disabled></button><button aria-label="Maximize" disabled></button><button aria-label="Close" onclick="location.href='https://lawrenceturnerw.com/#network'"></button>
    </div>
  </div>
  <div class="window-body has-space">
    <h1>このデモは正常に動作しています</h1>
    <p class="muted">最寄りのサーバーから産地直送でお届けしています。</p>
    <table>${table}</table>
    <div class="row">
      <button id="hang">応答なしにする</button>
      <a href="https://lawrenceturnerw.com/#network"><button>ネットワークに戻る</button></a>
    </div>
  </div>
</section>

<div id="crash" hidden>
  <section class="window active" role="dialog" aria-labelledby="crash-title">
    <div class="title-bar"><div class="title-bar-text">demo.exe</div></div>
    <div class="window-body has-space">
      <div class="crash-body">
        <span class="big">⚠️</span>
        <div>
          <p class="instruction instruction-primary" id="crash-title">demo.exe は動作を停止しました</p>
          <p>問題が発生したため、プログラムが正しく動作しなくなりました。<br>押すなと書いていないボタンを押したことが原因と考えられます。</p>
        </div>
      </div>
      <div class="row">
        <a href="https://lawrenceturnerw.com/#network"><button>オンラインで解決策を確認する</button></a>
        <button onclick="location.reload()">プログラムを再起動する</button>
      </div>
    </div>
  </section>
</div>

<script>
  // タイトルバーを掴んでウィンドウを移動できるようにする
  function draggable(win) {
    const bar = win.querySelector(".title-bar");
    bar.addEventListener("pointerdown", (e) => {
      if (e.target.closest("button")) return;
      const r = win.getBoundingClientRect();
      Object.assign(win.style, { position: "fixed", left: r.left + "px", top: r.top + "px", margin: "0" });
      const dx = e.clientX - r.left, dy = e.clientY - r.top;
      bar.setPointerCapture(e.pointerId);
      const move = (ev) => {
        const x = Math.min(innerWidth - 60, Math.max(60 - r.width, ev.clientX - dx));
        const y = Math.min(innerHeight - 30, Math.max(0, ev.clientY - dy));
        win.style.left = x + "px";
        win.style.top = y + "px";
      };
      const up = () => { bar.removeEventListener("pointermove", move); bar.removeEventListener("pointerup", up); };
      bar.addEventListener("pointermove", move);
      bar.addEventListener("pointerup", up);
    });
  }
  document.querySelectorAll(".window").forEach(draggable);

  document.getElementById("hang").addEventListener("click", () => {
    document.getElementById("main").classList.add("hung");
    document.getElementById("title").textContent = "demo.exe (応答なし)";
    setTimeout(() => { document.getElementById("crash").hidden = false; }, 2500);
  });
</script>
</body>
</html>`;
}

export default {
	async fetch(request): Promise<Response> {
		const url = new URL(request.url);
		if (url.pathname !== "/") return new Response("Not Found", { status: 404 });

		const cf = request.cf;
		const rows: [string, unknown][] = [
			["Cloudflare データセンター", cf?.colo],
			["あなたの国・地域", cf?.country],
			["あなたの都市（推定）", cf?.city],
			["HTTP プロトコル", cf?.httpProtocol],
			["TLS バージョン", cf?.tlsVersion],
			["サーバー時刻（日本時間）", new Date().toLocaleString("ja-JP", { timeZone: "Asia/Tokyo" })],
		];
		return new Response(page(rows), {
			headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" },
		});
	},
} satisfies ExportedHandler;
