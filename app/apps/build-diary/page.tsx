import type { Metadata } from "next";
import Link from "next/link";
import { LegalNav, PageHero, ProductVisual } from "../../components";
import { getApp } from "../../data";

const canonical = "/apps/build-diary/";

export const metadata: Metadata = {
  title: "Build Diary",
  description: "Build Diary は、アプリのダウンロード数・売上・広告収益・ユーザー数をひとつの画面で確認できる、個人開発者向けのアプリです。",
  alternates: { canonical },
  openGraph: {
    title: "Build Diary — アプリの数字を、ひとつの画面で",
    description: "Google Play・App Store・AdMob・Google アナリティクスの数字をまとめて表示する個人開発者向けアプリ。",
    url: canonical,
  },
};

const contactEmail = "support@aiautolab.net";

export default function BuildDiaryHomePage() {
  const app = getApp("build-diary")!;
  return (
    <>
      <PageHero
        eyebrow="DEVELOPER TOOL / 近日公開"
        title="Build Diary"
        lead="アプリの数字を、ひとつの画面で。"
        breadcrumbs={[{ label: "ホーム", href: "/" }, { label: "Build Diary" }]}
      />
      <section className="legal-section">
        <div className="shell legal-layout">
          <LegalNav slug="build-diary" appName="Build Diary" active="home" hasHome />
          <article className="legal-article">
            <ProductVisual app={app} />
            <p className="legal-lang-switch">
              <a href="#english">English version is below.</a>
            </p>
            <p className="legal-intro">
              Build Diary は、個人でアプリを作っている人のためのアプリです。毎日確かめるダウンロード数・売上・広告収益・
              アクティブユーザーを、いつも使っているサービスからまとめて表示します。
            </p>
            <ul>
              <li><strong>Google Play Console</strong>: 日ごとのダウンロード数、国別のダウンロード数、売上</li>
              <li><strong>App Store Connect</strong>: ダウンロード数、売上、レビュー</li>
              <li><strong>AdMob</strong>: 広告の見込み収益</li>
              <li><strong>Google アナリティクス（Firebase）</strong>: アクティブユーザー、新規ユーザー</li>
            </ul>
            <p>参加を選ぶと、同じくらいの規模のアプリとダウンロード数・伸び率を比べるランキングも使えます。</p>
            <p>すべて読み取り専用です。Build Diary があなたのアカウントの設定やデータを変えることはありません。</p>

            <h2>データの扱い</h2>
            <p>
              レポートは Google と Apple からあなたの端末に直接読み込み、端末の中に保存します。
              任意のランキング機能に参加した場合だけ、登録したアプリのダウンロード数と伸び率を運営者のサーバーに送り、ほかの参加者に表示します。
              参加しなければ、運営者がアプリの数字を受け取ることはありません。Google の接続では、1 回ログインして読み取りを
              許可していただきます。その許可は、アプリが短時間だけ使える鍵を受け取るためだけに、運営者のサーバーで暗号化して保管します。
              詳しくは<Link href="/apps/build-diary/privacy/">Build Diaryのプライバシーポリシー</Link>をご覧ください。
            </p>
            <dl>
              <div><dt>対応OS</dt><dd>Android・iOS（近日公開）</dd></div>
              <div><dt>運営者</dt><dd>橋本 薫</dd></div>
              <div><dt>お問い合わせ</dt><dd><a href={`mailto:${contactEmail}`}>{contactEmail}</a></dd></div>
              <div>
                <dt>規約</dt>
                <dd>
                  <Link href="/apps/build-diary/privacy/">プライバシーポリシー</Link>・
                  <Link href="/apps/build-diary/terms/">利用規約</Link>
                </dd>
              </div>
            </dl>

            <div className="legal-lang-divider" id="english" lang="en">
              <p className="legal-intro">
                <strong>Build Diary — your app metrics, in one place</strong>
                <br />
                Build Diary is a mobile app for independent app developers. It brings together the numbers you check every day —
                downloads, sales, ad earnings and active users — from the stores and services you already use:
              </p>
              <ul>
                <li><strong>Google Play Console</strong>: daily downloads, downloads by country, and sales</li>
                <li><strong>App Store Connect</strong>: downloads, sales and reviews</li>
                <li><strong>AdMob</strong>: estimated ad earnings</li>
                <li><strong>Google Analytics for Firebase</strong>: active users and new users</li>
              </ul>
              <p>You can also choose to join Rankings, which compares downloads and growth among apps of about the same size.</p>
              <p>All access is read-only. Build Diary never changes anything in your accounts.</p>

              <h2>How your data is handled</h2>
              <p>
                Your reports are downloaded directly from Google and Apple to your device and stored there. Only if you
                choose to join the optional Rankings feature, the downloads and growth of the apps you enter are sent to our
                server and shown to other participants. If you do not join, we do not receive your app metrics. To
                connect Google, you sign in with Google once; the permission is
                encrypted and kept by our server only so that the app can get short-lived access tokens. See the{" "}
                <Link href="/apps/build-diary/privacy/#english">Privacy Policy</Link> and{" "}
                <Link href="/apps/build-diary/terms/#english">Terms of Service</Link> for details.
              </p>
              <p>
                Android and iOS (coming soon). Operator: Kaoru Hashimoto. Contact:{" "}
                <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
              </p>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
