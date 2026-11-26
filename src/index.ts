// 静的ファイル（public/）は Workers Static Assets が先に返す。
// ここに来るのはファイルに一致しなかったリクエストだけ。

const GITHUB_USER = "LawrenceTurnerW";
// ポートフォリオに載せたくないリポジトリ
const EXCLUDE = new Set([GITHUB_USER, "genkan-key-android"]);

type Repo = {
	name: string;
	description: string | null;
	html_url: string;
	language: string | null;
	pushed_at: string;
	fork: boolean;
	archived: boolean;
};

async function recentRepos(env: Env & { GITHUB_TOKEN?: string }, ctx: ExecutionContext): Promise<Response> {
	const cache = caches.default;
	const key = new Request("https://cache.internal/api/repos");
	const hit = await cache.match(key);
	if (hit) return hit;

	const res = await fetch(
		`https://api.github.com/users/${GITHUB_USER}/repos?sort=pushed&per_page=30`,
		{
			headers: {
				"User-Agent": "lawrenceturnerw-portfolio",
				Accept: "application/vnd.github+json",
				// 未認証だと Cloudflare の共有 IP 単位で 60 回/時の制限に当たるので、あればトークンを使う
				...(env.GITHUB_TOKEN ? { Authorization: `Bearer ${env.GITHUB_TOKEN}` } : {}),
			},
		},
	);
	if (!res.ok) {
		return Response.json({ error: `github ${res.status}` }, { status: 502 });
	}
	const repos = (await res.json()) as Repo[];
	const body = repos
		.filter((r) => !r.fork && !r.archived && !EXCLUDE.has(r.name))
		.slice(0, 12)
		.map((r) => ({
			name: r.name,
			description: r.description,
			url: r.html_url,
			language: r.language,
			pushedAt: r.pushed_at,
		}));

	const out = Response.json(body, {
		headers: { "Cache-Control": "public, max-age=10800" },
	});
	ctx.waitUntil(cache.put(key, out.clone()));
	return out;
}

export default {
	async fetch(request, env, ctx): Promise<Response> {
		const url = new URL(request.url);
		if (url.pathname === "/api/repos") return recentRepos(env, ctx);
		return new Response("Not Found", { status: 404 });
	},
} satisfies ExportedHandler<Env & { GITHUB_TOKEN?: string }>;
