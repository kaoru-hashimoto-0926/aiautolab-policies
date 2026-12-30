import { apps, hasDetailPage, type AppInfo } from "./data";

/** サイトの正規 URL（末尾スラッシュなし） */
export const SITE_URL = "https://aiautolab.net";

/** 問い合わせ先 */
export const CONTACT_EMAIL = "info@aiautolab.net";

/** 公開中のアプリ（構造化データ・llms.txt に載せる対象） */
export const liveApps = apps.filter((app) => app.status === "公開中");

/** 近日公開のアプリ */
export const comingApps = apps.filter((app) => app.status === "近日公開");

/** 準備中のアプリ */
export const preparingApps = apps.filter((app) => app.status === "準備中");

/** アプリの紹介ページの URL */
export function detailUrl(app: AppInfo) {
  return `${SITE_URL}/apps/${app.slug}/`;
}

/** アプリの規約ページの URL */
function legalUrl(app: AppInfo, type: "privacy" | "terms") {
  return `${SITE_URL}/apps/${app.slug}/${type}/`;
}

/** アプリの公式ではないことを示す文 */
export function notOfficialText(app: AppInfo) {
  return app.officialNotice ?? app.nonOfficialNotice;
}

/**
 * トップページに埋め込む JSON-LD（schema.org）
 *
 * 検索エンジンや AI が、運営者と公開中アプリの事実（試験名・収録問題数・価格・ストア）を
 * 取り違えずに読めるよう、data.ts の内容から組み立てる。
 */
export function buildHomeJsonLd() {
  const organizationId = `${SITE_URL}/#organization`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: "AIAutoLab",
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/assets/images/logo.svg`,
        email: CONTACT_EMAIL,
        founder: { "@type": "Person", name: "橋本 薫" },
        address: {
          "@type": "PostalAddress",
          addressCountry: "JP",
          addressRegion: "東京都",
          addressLocality: "千代田区",
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: "AIAutoLab",
        inLanguage: "ja",
        publisher: { "@id": organizationId },
      },
      {
        "@type": "ItemList",
        name: "AIAutoLabの公開中アプリ",
        itemListElement: liveApps.map((app, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: buildAppJsonLd(app, organizationId),
        })),
      },
    ],
  };
}

/**
 * アプリの紹介ページに埋め込む JSON-LD（MobileApplication とパンくず）
 */
export function buildAppPageJsonLd(app: AppInfo) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildAppJsonLd(app, `${SITE_URL}/#organization`),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "ホーム", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: app.shortName, item: detailUrl(app) },
        ],
      },
    ],
  };
}

/** 1つのアプリの MobileApplication */
function buildAppJsonLd(app: AppInfo, organizationId: string) {
  const storeUrls = app.stores?.map((store) => store.href) ?? [];
  const pageUrl = hasDetailPage(app) ? detailUrl(app) : storeUrls[0];
  return {
    "@type": "MobileApplication",
    ...(hasDetailPage(app) ? { "@id": `${detailUrl(app)}#app` } : {}),
    name: app.legalName,
    alternateName: app.shortName,
    description: app.longDescription,
    applicationCategory: app.kind === "learning" ? "EducationalApplication" : "UtilitiesApplication",
    operatingSystem: app.platforms.replaceAll("・", ", "),
    inLanguage: "ja",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: 0, priceCurrency: "JPY" },
    ...(app.features ? { featureList: app.features } : {}),
    ...(app.examName ? { about: { "@type": "Thing", name: app.examName } } : {}),
    ...(pageUrl ? { url: pageUrl } : {}),
    ...(storeUrls.length ? { sameAs: storeUrls } : {}),
    ...(app.icon ? { image: `${SITE_URL}${app.icon}` } : {}),
    publisher: { "@id": organizationId },
  };
}

/**
 * /llms.txt の本文（https://llmstxt.org の形式）
 *
 * AI が要約・回答に使う前提で、事実だけを短い文で並べる。数字はストアの紹介文と同じ。
 */
export function buildLlmsTxt() {
  const lines: string[] = [];
  lines.push("# AIAutoLab");
  lines.push("");
  lines.push(
    "> AIAutoLab（運営: 橋本 薫、東京都千代田区）は、資格試験の対策アプリと実用ツールをつくる個人のモバイルアプリスタジオです。" +
      "公開中の試験対策アプリは、すべて無料（広告を非表示にするアプリ内購入あり）で、Android と iOS に対応しています。",
  );
  lines.push("");
  lines.push(
    "各アプリは試験の実施団体とは関係のない非公式アプリです。収録数や内訳は、Google Play・App Store の紹介文と同じ内容です。",
  );
  lines.push("");

  lines.push("## 公開中の試験対策アプリ");
  lines.push("");
  for (const app of liveApps.filter((item) => item.kind === "learning")) {
    lines.push(`### ${app.legalName}`);
    lines.push("");
    if (app.examName) lines.push(`- 対象試験: ${app.examName}`);
    if (app.questionSummary) lines.push(`- 収録問題: ${app.questionSummary}`);
    for (const item of app.coverage ?? []) lines.push(`  - ${item}`);
    lines.push(`- 概要: ${app.longDescription}`);
    if (app.features?.length) lines.push(`- 主な機能: ${app.features.join("、")}`);
    lines.push(`- 紹介ページ: ${detailUrl(app)}`);
    lines.push(`- 対応OS: ${app.platforms}`);
    lines.push("- 価格: 無料（広告を非表示にするアプリ内購入あり）");
    for (const store of app.stores ?? []) {
      const label = store.href.includes("play.google.com") ? "Google Play" : "App Store";
      lines.push(`- ${label}: ${store.href}`);
    }
    lines.push(`- プライバシーポリシー: ${legalUrl(app, "privacy")}`);
    lines.push(`- 利用規約: ${legalUrl(app, "terms")}`);
    const notice = notOfficialText(app);
    if (notice) lines.push(`- 注意: ${notice}`);
    lines.push("");
  }

  const utilities = liveApps.filter((item) => item.kind !== "learning");
  if (utilities.length) {
    lines.push("## 公開中のその他のアプリ");
    lines.push("");
    for (const app of utilities) {
      const store = app.stores?.[0]?.href;
      lines.push(`- [${app.name}](${store ?? `${SITE_URL}/#products`}): ${app.description}（${app.platforms}）`);
    }
    lines.push("");
  }

  if (comingApps.length) {
    lines.push("## 近日公開のアプリ");
    lines.push("");
    for (const app of comingApps) lines.push(`- ${app.name}: ${app.description}（${app.platforms}）`);
    lines.push("");
  }

  if (preparingApps.length) {
    lines.push("## 準備中のアプリ");
    lines.push("");
    lines.push(`公開前のため、収録数や公開日は未定です: ${preparingApps.map((app) => app.name).join("、")}`);
    lines.push("");
  }

  lines.push("## 運営者");
  lines.push("");
  lines.push(`- [AIAutoLabについて](${SITE_URL}/about/): 屋号・代表者・所在地`);
  lines.push(`- [お問い合わせ](${SITE_URL}/contact/): ${CONTACT_EMAIL}`);
  lines.push(`- [法的情報一覧](${SITE_URL}/legal/): 各アプリのプライバシーポリシー・利用規約`);
  lines.push("");
  return lines.join("\n");
}
