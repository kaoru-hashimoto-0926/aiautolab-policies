import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";

const root = path.resolve("out");
const errors = [];
const htmlFiles = [];

async function walk(directory) {
  for (const entry of await readdir(directory)) {
    const fullPath = path.join(directory, entry);
    const info = await stat(fullPath);
    if (info.isDirectory()) await walk(fullPath);
    else if (entry.endsWith(".html")) htmlFiles.push(fullPath);
  }
}

function routeForFile(file) {
  const relative = path.relative(root, file).replaceAll(path.sep, "/");
  if (relative === "index.html") return "/";
  if (relative.endsWith("/index.html")) return `/${relative.slice(0, -"index.html".length)}`;
  return `/${relative}`;
}

function targetFile(pathname) {
  const relative = decodeURIComponent(pathname).replace(/^\/+/, "");
  if (!relative) return path.join(root, "index.html");
  if (path.extname(relative)) return path.join(root, ...relative.split("/"));
  return path.join(root, ...relative.split("/"), "index.html");
}

function hasAnchor(html, hash) {
  const id = decodeURIComponent(hash.slice(1));
  if (!id) return true;
  return html.includes(`id="${id}"`) || html.includes(`id='${id}'`) ||
    html.includes(`name="${id}"`) || html.includes(`name='${id}'`);
}

await walk(root);
const cache = new Map();

for (const file of htmlFiles) {
  const html = await readFile(file, "utf8");
  cache.set(file, html);
}

for (const file of htmlFiles) {
  const html = cache.get(file);
  const sourceRoute = routeForFile(file);
  const hrefs = [...html.matchAll(/\shref=["']([^"']+)["']/g)].map((match) => match[1]);

  for (const href of hrefs) {
    if (/^(?:https?:|mailto:|tel:|data:|javascript:)/.test(href)) continue;
    const url = new URL(href, `https://local.test${sourceRoute}`);
    const destination = targetFile(url.pathname);
    let destinationHtml;
    try {
      destinationHtml = cache.get(destination) ?? (await readFile(destination, "utf8"));
    } catch {
      errors.push(`${sourceRoute} -> ${href}: 遷移先が存在しません`);
      continue;
    }
    if (url.hash && destination.endsWith(".html") && !hasAnchor(destinationHtml, url.hash)) {
      errors.push(`${sourceRoute} -> ${href}: アンカーが存在しません`);
    }
  }
}

const canonicalApps = [
  ["genai-passport", "生成AIパスポート"],
  ["itpass", "ITパスポート"],
  ["sg", "情報セキュリティ"],
  ["fe", "基本情報技術者"],
  ["fp1", "FP1級"],
  ["fp2", "FP2級"],
  ["fp3", "FP3級"],
  ["takken", "宅建士"],
  ["tableclock", "TableClock"],
  ["build-diary", "Build Diary"],
  ["droneworlds", "星めぐり"],
];

for (const [slug, name] of canonicalApps) {
  const types = slug === "droneworlds" ? ["privacy", "terms", "tokushoho"] : ["privacy", "terms"];
  for (const type of types) {
    const file = path.join(root, "apps", slug, type, "index.html");
    const html = cache.get(file);
    if (!html?.includes(name)) errors.push(`/apps/${slug}/${type}/: title・見出しに対象アプリ名がありません`);
    if (!html?.includes('aria-label="パンくず"')) errors.push(`/apps/${slug}/${type}/: パンくずがありません`);
  }
}

// アプリの紹介ページ（公開中の試験対策アプリ8本）: 問題数と構造化データがあるか
const detailFacts = [
  ["genai-passport", "全951問"],
  ["itpass", "全2,699問"],
  ["sg", "全448問"],
  ["fe", "全1,840問"],
  ["fp1", "全450問"],
  ["fp2", "全420問"],
  ["fp3", "全300問"],
  ["takken", "全943問"],
];
for (const [slug, fact] of detailFacts) {
  const html = cache.get(path.join(root, "apps", slug, "index.html"));
  if (!html) {
    errors.push(`/apps/${slug}/: 紹介ページがありません`);
    continue;
  }
  if (!html.includes(fact)) errors.push(`/apps/${slug}/: 「${fact}」がありません`);
  if (!html.includes('"@type":"MobileApplication"')) errors.push(`/apps/${slug}/: 構造化データがありません`);
}

// LLMO・検索向けのファイル（llms.txt・robots.txt・sitemap.xml・トップの構造化データ）
const expectedFacts = ["全951問", "全2,699問", "全448問", "全1,840問", "全450問", "全420問", "全300問", "全943問"];
for (const name of ["llms.txt", "robots.txt", "sitemap.xml"]) {
  try {
    const text = await readFile(path.join(root, name), "utf8");
    if (name === "llms.txt") {
      for (const fact of expectedFacts) if (!text.includes(fact)) errors.push(`/llms.txt: 「${fact}」がありません`);
    }
    if (name === "robots.txt" && !text.includes("Sitemap: https://aiautolab.net/sitemap.xml")) {
      errors.push("/robots.txt: sitemap の行がありません");
    }
  } catch {
    errors.push(`/${name}: ファイルがありません`);
  }
}
const homeHtml = cache.get(path.join(root, "index.html")) ?? "";
const jsonLdMatch = homeHtml.match(/<script type="application\/ld\+json">(.*?)<\/script>/s);
if (!jsonLdMatch) {
  errors.push("/: 構造化データ（JSON-LD）がありません");
} else {
  try {
    const graph = JSON.parse(jsonLdMatch[1])["@graph"];
    const list = graph.find((node) => node["@type"] === "ItemList");
    if (!list?.itemListElement?.length) errors.push("/: JSON-LD にアプリの一覧がありません");
  } catch (error) {
    errors.push(`/: JSON-LD を読めません（${error.message}）`);
  }
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exitCode = 1;
} else {
  console.log(
    `OK: ${htmlFiles.length}個のHTMLについて内部リンク・アンカー・アプリ規約の対象名・パンくず、` +
      "アプリの紹介ページ、llms.txt・robots.txt・sitemap.xml・トップの構造化データを確認しました。",
  );
}
