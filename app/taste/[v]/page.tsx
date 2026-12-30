import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "../../components";
import { apps } from "../../data";
import "./taste.css";

// 見た目の試作。本番には入れない。
export const metadata: Metadata = { title: "見た目の試作", robots: { index: false, follow: false } };
export const dynamicParams = false;
export function generateStaticParams() {
  return [{ v: "a" }, { v: "b" }, { v: "c" }];
}

const picks = [
  { slug: "genai-passport", category: "資格", word: "学ぶも、" },
  { slug: "tableclock", category: "時計", word: "眺めるも、" },
  { slug: "droneworlds", category: "ゲーム", word: "飛ぶも。" },
  { slug: "build-diary", category: "開発者向け", word: "" },
].map((pick) => ({ ...pick, app: apps.find((app) => app.slug === pick.slug)! }));

function Icon({ src, size }: { src?: string; size: number }) {
  return src ? <Image src={src} alt="" width={size} height={size} /> : null;
}

export default async function TastePage({ params }: { params: Promise<{ v: string }> }) {
  const { v } = await params;
  const shown = apps.filter((app) => app.status !== "準備中");
  const lead = (
    <p className="t-lead">
      資格の学習アプリ、卓上時計、星を飛ぶゲーム。
      <br />
      AIAutoLabがつくるモバイルアプリです。
    </p>
  );
  const more = (
    <Link className="t-button" href="#products">
      アプリを見る <span aria-hidden="true">↓</span>
    </Link>
  );
  return (
    <div className={`taste taste-${v}`}>
      {v === "b" ? (
        <section className="t-hero shell">
          <h1 className="b-words">
            {picks.slice(0, 3).map(({ app, category, word }) => (
              <span className="b-row" key={app.slug}>
                <span className="b-word">
                  {word.slice(0, -1)}
                  <i>{word.slice(-1)}</i>
                </span>
                <span className="b-side">
                  <Icon src={app.icon} size={72} />
                  <small>{category}</small>
                </span>
              </span>
            ))}
          </h1>
          <div className="b-extra">
            <Icon src={picks[3].app.icon} size={44} />
            <p>
              <small>{picks[3].category}</small>
              {picks[3].app.shortName}
            </p>
            <em>{picks[3].app.status}</em>
          </div>
          {lead}
          {more}
        </section>
      ) : (
        <section className="t-hero">
          <div className="shell t-top">
            <h1>
              <span>学ぶも、</span>
              <span>眺めるも、</span>
              <span className="t-accent">飛ぶも。</span>
            </h1>
            {lead}
            {more}
          </div>
          <div className="t-grid">
            {picks.map(({ app, category }, index) => (
              <div className={`t-tile tile-${index + 1}`} key={app.slug}>
                <span className="t-shape" aria-hidden="true" />
                <p className="t-cat">{category}</p>
                <Icon src={app.icon} size={104} />
                <p className="t-name">
                  {app.shortName}
                  <small>{app.status}</small>
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="t-belief shell">
        <h2>
          ジャンルを問わず、
          <br />
          ていねいにつくる。
        </h2>
        <p>資格の学習アプリも、卓上時計も、星を飛ぶゲームも。目的に対してまっすぐ使えることを大切にしています。</p>
      </section>

      <section className="t-apps shell" id="products">
        <h2>アプリ一覧</h2>
        {v === "b" ? (
          <ul className="b-list">
            {shown.map((app) => (
              <li key={app.slug}>
                <Icon src={app.icon} size={56} />
                <div>
                  <strong>{app.shortName}</strong>
                  <p>{app.description}</p>
                </div>
                <em>{app.status}</em>
              </li>
            ))}
          </ul>
        ) : (
          <div className="featured-products">
            {shown.map((app) => (
              <ProductCard app={app} featured key={app.slug} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
