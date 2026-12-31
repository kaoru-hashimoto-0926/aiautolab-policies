import Image from "next/image";
import Link from "next/link";
import { apps, hasDetailPage, type AppInfo } from "./data";
import { buildHomeJsonLd } from "./site-facts";
import "./home.css";

const principles = [
  {
    number: "01",
    ja: "用事を軽くする",
    text: "毎日の小さな手間を見つけ、少ない操作で目的に届くツールにします。",
  },
  {
    number: "02",
    ja: "迷わせない",
    text: "できることを増やすだけでなく、必要な機能を見つけやすく整理します。",
  },
  {
    number: "03",
    ja: "小さく育てる",
    text: "利用者の声と実際の使われ方から、意味のある改善を積み重ねます。",
  },
];

const bySlug = (slug: string) => apps.filter((app) => app.slug === slug);
const shownApps = apps.filter((app) => app.status !== "準備中");
const preparingApps = apps.filter((app) => app.status === "準備中");

/** Build Diary は Google の OAuth 審査中なので、「近日公開」を出さない。公開したら外してよい */
const showsStatus = (app: AppInfo) => app.slug !== "build-diary";

/** 見出しの言葉と、その言葉に当たるアプリ。アイコンは最初のアプリのものを出す */
const words = [
  { id: "learn", word: "学ぶも", mark: "、", category: "資格", kind: "資格の学習アプリ", apps: shownApps.filter((app) => app.kind === "learning") },
  { id: "look", word: "眺めるも", mark: "、", category: "時計", kind: "卓上時計", apps: bySlug("tableclock") },
  { id: "fly", word: "飛ぶも", mark: "。", category: "ゲーム", kind: "星を飛ぶゲーム", apps: bySlug("droneworlds") },
];
const developer = { id: "build", category: "開発者向け", apps: bySlug("build-diary") };
const groups = [...words, developer];

function AppIcon({ app, size, priority = false }: { app: AppInfo; size: number; priority?: boolean }) {
  return app.icon ? <Image src={app.icon} alt="" width={size} height={size} priority={priority} /> : null;
}

function AppRow({ app }: { app: AppInfo }) {
  return (
    <li className="home-app">
      <AppIcon app={app} size={64} />
      <div>
        <div className="home-app-head">
          <h4>{app.name}</h4>
          {showsStatus(app) && <span className={app.status === "公開中" ? "is-live" : undefined}>{app.status}</span>}
        </div>
        <p>{app.description}</p>
        {app.releaseNote && <p>{app.releaseNote}</p>}
        <div className="home-links" aria-label={`${app.name}のリンク`}>
          {app.stores?.map((store) => (
            <a className="home-store" href={store.href} key={store.href} rel="noreferrer" target="_blank">
              {store.label} <span aria-hidden="true">↗</span>
            </a>
          ))}
          {(hasDetailPage(app) || app.slug === "build-diary") && <Link href={`/apps/${app.slug}/`}>アプリの紹介</Link>}
          <Link href={`/apps/${app.slug}/privacy/`}>プライバシーポリシー</Link>
          <Link href={`/apps/${app.slug}/terms/`}>利用規約</Link>
          {app.slug === "droneworlds" && (
            <Link href={`/apps/${app.slug}/tokushoho/`}>特定商取引法に基づく表示</Link>
          )}
        </div>
      </div>
    </li>
  );
}

export default function Home() {
  // 検索エンジン・AI 向けの構造化データ（< を逃がして script の閉じタグ混入を防ぐ）
  const jsonLd = JSON.stringify(buildHomeJsonLd()).replace(/</g, "\\u003c");

  return (
    <div className="home">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />

      <section className="shell home-hero">
        <h1 aria-label="学ぶも、眺めるも、飛ぶも。">
          {words.map(({ id, word, mark, category, kind, apps: [app, ...others] }) => (
            <Link className={`home-word word-${id}`} href={`#${id}`} key={id} aria-label={`${category}のアプリへ`}>
              <span className="home-word-text">
                {word}
                <i>{mark}</i>
              </span>
              {/* パソコンの幅だけで出す説明 */}
              <span className="home-word-about">
                <b>{kind}</b>
                <span>
                  {app.shortName}
                  {others.length > 0 && `など${others.length + 1}つ`}
                  {app.status !== "公開中" && `（${app.status}）`}
                </span>
              </span>
              <span className="home-word-side">
                <AppIcon app={app} size={112} priority />
                <small>{category}</small>
              </span>
            </Link>
          ))}
        </h1>
        {developer.apps.map((app) => (
          <Link className="home-dev" href={`#${developer.id}`} key={app.slug}>
            <AppIcon app={app} size={48} />
            <span>
              <small>{developer.category}</small>
              {app.shortName}
            </span>
            {showsStatus(app) && <em>{app.status}</em>}
          </Link>
        ))}
        <div className="home-intro">
          <p>
            資格の学習アプリ、卓上時計、星を飛ぶゲーム。
            <br />
            AIAutoLabがつくるモバイルアプリです。
          </p>
          <Link className="home-more" href="#products">
            アプリを見る <span aria-hidden="true">↓</span>
          </Link>
        </div>
      </section>

      <section className="shell home-belief">
        <h2>
          ジャンルを問わず、
          <br />
          ていねいにつくる。
        </h2>
        <div>
          <p>資格の学習アプリも、卓上時計も、星を飛ぶゲームも。目的に対してまっすぐ使えることを大切にしています。</p>
          <Link className="home-more" href="/about/">
            AIAutoLabの考え方 <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>

      <section className="shell home-apps" id="products">
        <span className="anchor-alias" id="apps" aria-hidden="true" />
        <h2>アプリ一覧</h2>
        {groups.map((group) => (
          <div className="home-group" id={group.id} key={group.id}>
            <h3>{group.category}</h3>
            <ul>
              {group.apps.map((app) => (
                <AppRow app={app} key={app.slug} />
              ))}
            </ul>
          </div>
        ))}
        <div className="home-group">
          <h3>準備中</h3>
          <ul className="home-preparing">
            {preparingApps.map((app) => (
              <li key={app.slug}>
                <strong>{app.name}</strong>
                <span className="home-links">
                  <Link href={`/apps/${app.slug}/privacy/`}>プライバシーポリシー</Link>
                  <Link href={`/apps/${app.slug}/terms/`}>利用規約</Link>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="shell home-principles">
        <h2>
          つくるときに、
          <br />
          大切にしていること。
        </h2>
        <ol>
          {principles.map((principle) => (
            <li key={principle.number}>
              <h3>{principle.ja}</h3>
              <p>{principle.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="shell home-contact">
        <h2>
          アプリについて、
          <br />
          お気軽にどうぞ。
        </h2>
        <Link className="home-more" href="/contact/">
          お問い合わせ <span aria-hidden="true">↗</span>
        </Link>
      </section>
    </div>
  );
}
