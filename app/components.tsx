import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { hasDetailPage, type AppInfo } from "./data";
import { FooterLead } from "./footer-lead";

export type BreadcrumbItem = {
  label: string;
  href?: string;
};

export function Header() {
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link className="wordmark" href="/" aria-label="AIAutoLab ホーム">
          <span className="wordmark-mark" aria-hidden="true">
            <i />
          </span>
          <span>AIAutoLab</span>
        </Link>
        <nav className="desktop-nav" aria-label="メインナビゲーション">
          <Link href="/#products">Apps</Link>
          <Link href="/about/">About</Link>
          <Link href="/legal/">Legal</Link>
          <Link className="nav-contact" href="/contact/">
            Contact <span aria-hidden="true">↗</span>
          </Link>
        </nav>
        <details className="mobile-menu">
          <summary aria-label="メニューを開く">
            <span />
            <span />
          </summary>
          <nav aria-label="モバイルナビゲーション">
            <Link href="/">Home</Link>
            <Link href="/#products">Apps</Link>
            <Link href="/about/">About</Link>
            <Link href="/legal/">Legal</Link>
            <Link href="/contact/">Contact</Link>
          </nav>
        </details>
      </div>
    </header>
  );
}

/** ふだんは日本語。英語版の法務ページ（`LegalLanguage`）でだけ英語を出す。 */
function FooterText({ ja, en }: { ja: ReactNode; en: string }) {
  return (
    <>
      <span className="footer-ja">{ja}</span>
      <span className="footer-en" lang="en">
        {en}
      </span>
    </>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-top">
        <div>
          <FooterLead
            current={
              <>
                  <p className="footer-kicker">LEARN, LOOK, FLY.</p>
                  <p className="footer-statement">
                    <FooterText
                      ja={
                        <>
                          小さなスタジオの、<br />
                          いろいろなアプリ。
                        </>
                      }
                      en="Many kinds of apps from a small studio."
                    />
                  </p>
              </>
            }
            reviewed={
              <>
                  <p className="footer-kicker">USEFUL APPS.</p>
                  <p className="footer-statement">
                    <FooterText
                      ja={
                        <>
                          日常の用事を、<br />
                          もう少し軽やかに。
                        </>
                      }
                      en="Many kinds of apps from a small studio."
                    />
                  </p>
              </>
            }
          />
        </div>
        <div className="footer-nav">
          <div>
            <p className="footer-label">Explore</p>
            <Link href="/#products">
              <FooterText ja="アプリ一覧" en="All apps" />
            </Link>
            <Link href="/about/">
              <FooterText ja="AIAutoLabについて" en="About AIAutoLab" />
            </Link>
            <Link href="/contact/">
              <FooterText ja="お問い合わせ" en="Contact" />
            </Link>
          </div>
          <div>
            <p className="footer-label">Legal</p>
            <Link href="/legal/">
              <FooterText ja="法的情報一覧" en="Legal information" />
            </Link>
            <Link href="/legal/privacy/">
              <FooterText ja="Webサイトのプライバシーポリシー" en="Website Privacy Policy" />
            </Link>
            <Link href="/legal/terms/">
              <FooterText ja="Webサイト利用規約" en="Website Terms" />
            </Link>
          </div>
        </div>
      </div>
      <div className="shell footer-bottom">
        <div className="wordmark wordmark-light">
          <span className="wordmark-mark" aria-hidden="true">
            <i />
          </span>
          <span>AIAutoLab</span>
        </div>
        <p>© 2026 AIAutoLab</p>
        <p>JIMBOCHO, TOKYO</p>
      </div>
    </footer>
  );
}

export function PageHero({
  eyebrow,
  title,
  lead,
  breadcrumbs,
}: {
  eyebrow: string;
  title: ReactNode;
  lead: string;
  breadcrumbs?: BreadcrumbItem[];
}) {
  return (
    <header className="page-hero">
      {breadcrumbs && <Breadcrumbs items={breadcrumbs} tone="dark" />}
      <div className="shell page-hero-grid">
        <p className="eyebrow light">{eyebrow}</p>
        <div>
          <h1>{title}</h1>
          <p>{lead}</p>
        </div>
      </div>
      <span className="page-orbit orbit-a" aria-hidden="true" />
      <span className="page-orbit orbit-b" aria-hidden="true" />
    </header>
  );
}

export function Breadcrumbs({
  items,
  tone = "light",
}: {
  items: BreadcrumbItem[];
  tone?: "light" | "dark";
}) {
  return (
    <nav className={`breadcrumbs breadcrumbs-${tone}`} aria-label="パンくず">
      <ol className="shell">
        {items.map((item, index) => (
          <li key={`${item.label}-${index}`}>
            {item.href ? <Link href={item.href}>{item.label}</Link> : <span aria-current="page">{item.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function StaticRedirect({ href, label }: { href: string; label: string }) {
  return (
    <section className="redirect-page">
      <meta httpEquiv="refresh" content={`0;url=${href}`} />
      <div className="shell">
        <p>{label}へ移動します。</p>
        <Link href={href}>{label}を開く</Link>
      </div>
    </section>
  );
}

export function Status({ value }: { value: AppInfo["status"] }) {
  return <span className={`status ${value === "公開中" ? "is-live" : ""}`}>{value}</span>;
}

export function ProductVisual({
  app,
  size = "card",
}: {
  app: AppInfo;
  size?: "card" | "hero";
}) {
  return (
    <div className={`product-visual accent-${app.accent} visual-${size}`}>
      {app.icon ? (
        <Image src={app.icon} alt="" width={size === "hero" ? 180 : 92} height={size === "hero" ? 180 : 92} />
      ) : (
        <>
          <span className="visual-grid" aria-hidden="true" />
          <span className="visual-code" aria-hidden="true">
            {app.shortName.slice(0, 2)}
          </span>
          <span className="visual-dot" aria-hidden="true" />
        </>
      )}
    </div>
  );
}

export function ProductCard({ app, featured = false }: { app: AppInfo; featured?: boolean }) {
  return (
    <article className={`product-card ${featured ? "featured-card" : ""}`}>
      <div className="card-meta">
        <p>{app.eyebrow}</p>
        <Status value={app.status} />
      </div>
      <ProductVisual app={app} />
      <div className="card-copy">
        <h3>{app.name}</h3>
        <p>{app.description}</p>
        {app.releaseNote && <p className="release-note">{app.releaseNote}</p>}
        <div className="card-actions" aria-label={`${app.name}のリンク`}>
          {app.stores?.map((store) => (
            <a className="store-link" href={store.href} key={store.href} rel="noreferrer" target="_blank">
              {store.label} <span aria-hidden="true">↗</span>
            </a>
          ))}
          <div className="policy-links">
            {hasDetailPage(app) && <Link href={`/apps/${app.slug}/`}>アプリの紹介</Link>}
            <Link href={`/apps/${app.slug}/privacy/`}>プライバシーポリシー</Link>
            <Link href={`/apps/${app.slug}/terms/`}>利用規約</Link>
            {app.slug === "droneworlds" && (
              <Link href={`/apps/${app.slug}/tokushoho/`}>特定商取引法に基づく表示</Link>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export function LegalNav({
  slug,
  appName,
  active,
  hasHome = false,
  hasTokushoho = false,
  language = "ja",
}: {
  slug: string;
  appName: string;
  active: "home" | "privacy" | "terms" | "tokushoho";
  hasHome?: boolean;
  hasTokushoho?: boolean;
  language?: "ja" | "en";
}) {
  const en = language === "en";
  // 英語版からは、リンク先も英語版を開く。
  const hash = en ? "#english" : "";
  return (
    <nav className="legal-nav" aria-label={en ? `${appName} pages` : `${appName}の案内`}>
      <p className="legal-nav-label">{appName}</p>
      {hasHome && (
        <Link aria-current={active === "home" ? "page" : undefined} href={`/apps/${slug}/${hash}`}>
          {en ? "About this app" : "このアプリの紹介"}
        </Link>
      )}
      <Link aria-current={active === "privacy" ? "page" : undefined} href={`/apps/${slug}/privacy/${hash}`}>
        {en ? "Privacy Policy" : "このアプリのプライバシーポリシー"}
      </Link>
      <Link aria-current={active === "terms" ? "page" : undefined} href={`/apps/${slug}/terms/${hash}`}>
        {en ? "Terms of Service" : "このアプリの利用規約"}
      </Link>
      {hasTokushoho && (
        <Link aria-current={active === "tokushoho" ? "page" : undefined} href={`/apps/${slug}/tokushoho/`}>
          特定商取引法に基づく表示
        </Link>
      )}
      <Link href="/#products">{en ? "All AIAutoLab apps" : "AIAutoLabのアプリ一覧へ戻る"}</Link>
    </nav>
  );
}
