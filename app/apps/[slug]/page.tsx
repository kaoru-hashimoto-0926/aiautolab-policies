import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LegalNav, PageHero, ProductVisual, StaticRedirect } from "../../components";
import { detailPageSlugs, getApp, isAppSlugAlias } from "../../data";
import { CONTACT_EMAIL, buildAppPageJsonLd, notOfficialText } from "../../site-facts";

export const dynamicParams = false;

/** 公開中の試験対策アプリ（と旧 URL の別名 slug）だけ紹介ページを作る */
export function generateStaticParams() {
  return detailPageSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const app = getApp(slug);
  if (!app) return {};
  const canonical = `/apps/${app.slug}/`;
  return {
    title: app.legalName,
    description: app.description,
    alternates: { canonical },
    robots: isAppSlugAlias(slug) ? { index: false, follow: true } : undefined,
    openGraph: {
      title: app.legalName,
      description: app.description,
      url: canonical,
    },
  };
}

/**
 * アプリの紹介ページ
 *
 * 内容はすべて data.ts（ストアの紹介文と同じ事実）から作る。
 * 人と AI の両方が、対象試験・収録問題数・機能・価格・ストアを1ページで確かめられるようにする。
 */
export default async function AppDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const app = getApp(slug);
  if (!app) notFound();
  if (isAppSlugAlias(slug)) {
    return <StaticRedirect href={`/apps/${app.slug}/`} label={`${app.shortName}の紹介`} />;
  }

  const jsonLd = JSON.stringify(buildAppPageJsonLd(app)).replace(/</g, "\\u003c");
  const notice = notOfficialText(app);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <PageHero
        eyebrow={`${app.eyebrow} / ${app.status}`}
        title={app.legalName}
        lead={app.description}
        breadcrumbs={[{ label: "ホーム", href: "/" }, { label: app.shortName }]}
      />
      <section className="legal-section">
        <div className="shell legal-layout">
          <LegalNav slug={app.slug} appName={app.shortName} active="home" hasHome />
          <article className="legal-article">
            <ProductVisual app={app} />
            <p className="legal-intro">{app.longDescription}</p>

            {app.stores && app.stores.length > 0 && (
              <div className="card-actions" aria-label={`${app.shortName}のストア`}>
                {app.stores.map((store) => (
                  <a className="store-link" href={store.href} key={store.href} rel="noreferrer" target="_blank">
                    {store.label} <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            )}

            {app.questionSummary && (
              <>
                <h2>収録問題</h2>
                <p>{app.questionSummary}</p>
                {app.coverage && app.coverage.length > 0 && (
                  <ul>
                    {app.coverage.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </>
            )}

            {app.features && app.features.length > 0 && (
              <>
                <h2>主な機能</h2>
                <ul>
                  {app.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </>
            )}

            <h2>アプリの情報</h2>
            <dl>
              {app.examName && (
                <div>
                  <dt>対象試験</dt>
                  <dd>{app.examName}</dd>
                </div>
              )}
              <div>
                <dt>対応OS</dt>
                <dd>{app.platforms}</dd>
              </div>
              <div>
                <dt>価格</dt>
                <dd>無料（広告を非表示にするアプリ内購入あり）</dd>
              </div>
              <div>
                <dt>運営者</dt>
                <dd>
                  <Link href="/about/">AIAutoLab（橋本 薫）</Link>
                </dd>
              </div>
              <div>
                <dt>お問い合わせ</dt>
                <dd>
                  <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
                </dd>
              </div>
              <div>
                <dt>規約</dt>
                <dd>
                  <Link href={`/apps/${app.slug}/privacy/`}>プライバシーポリシー</Link>・
                  <Link href={`/apps/${app.slug}/terms/`}>利用規約</Link>
                </dd>
              </div>
            </dl>

            {notice && <p>{notice}</p>}
          </article>
        </div>
      </section>
    </>
  );
}
