// 「ネットワーク」ウィンドウに並ぶサイト一覧。
// 新しいプロダクトを *.lawrenceturnerw.com に載せたらここに足して deploy する。
//   group: "domain" … lawrenceturnerw.com 配下 / "neighbor" … それ以外（workers.dev など）

export type Site = {
	url: string;
	name: string;
	icon: string;
	desc: string;
	group: "domain" | "neighbor";
	/** このポートフォリオ自身。死活確認を自分に投げない */
	self?: boolean;
};

export const SITES: Site[] = [
	{
		url: "https://lawrenceturnerw.com/",
		name: "ポートフォリオ",
		icon: "🖥️",
		desc: "今見ているこのページ。サポート期限は自分で決めます。",
		group: "domain",
		self: true,
	},
	{
		url: "https://demo.lawrenceturnerw.com/",
		name: "デモ.exe",
		icon: "🧪",
		desc: "このページを返した Cloudflare のサーバーがどこにあるかを見せるだけのデモ。押してはいけないボタンがあります。",
		group: "domain",
	},
	{
		url: "https://m5-stopwatch-face.lawrenceturnerw.workers.dev/",
		name: "M5 StopWatch 着せ替え",
		icon: "⏱️",
		desc: "M5Stack StopWatch の文字盤をブラウザから着せ替える。Web Bluetooth なので Chrome 系でどうぞ。",
		group: "neighbor",
	},
];
