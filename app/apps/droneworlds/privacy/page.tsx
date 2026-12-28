import type { Metadata } from "next";
import { LegalNav, PageHero } from "../../../components";

const canonical = "/apps/droneworlds/privacy/";
const title = "惑星さんぽのプライバシーポリシー";

// 下書き。【 】の所が決まり、公開するときに robots の指定を外す。
export const metadata: Metadata = {
  title,
  description: "惑星さんぽにおける情報の取り扱いについてご案内します。",
  alternates: { canonical },
  robots: { index: false, follow: false },
  openGraph: { title, description: "惑星さんぽにおける情報の取り扱いについてご案内します。", url: canonical },
};

/** 広告 SDK が送信する情報（送信される情報、利用目的）。SDK の版を変えたら見直す */
const externalData = [
  ["広告識別子（Android の広告 ID、iOS の IDFA）その他の端末の識別子", "広告の表示とパーソナライズ、広告の効果測定、分析、不正の防止"],
  ["IP アドレスと、そこから推定されるおおよその地域", "広告の表示とパーソナライズ、広告の効果測定、分析、不正の防止"],
  ["アプリの起動、タップ、動画広告の視聴などの操作と、表示した広告の情報", "広告の表示とパーソナライズ、広告の効果測定、分析、不正の防止"],
  ["端末とアプリの情報、動作の速さ、クラッシュなどの診断情報", "広告配信用プログラムの不具合の調査と改善、広告、分析"],
];

export default function DroneWorldsPrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="PRIVACY / APP POLICY"
        title={title}
        lead="惑星さんぽにおける情報の取り扱いについてご案内します。"
        breadcrumbs={[
          { label: "ホーム", href: "/" },
          { label: "惑星さんぽ", href: "/#products" },
          { label: "プライバシーポリシー" },
        ]}
      />
      <section className="legal-section">
        <div className="shell legal-layout">
          <LegalNav slug="droneworlds" appName="惑星さんぽ" active="privacy" />
          <article className="legal-article">
            <p className="legal-scope-label">対象アプリ: 惑星さんぽ</p>
            <p className="legal-intro">
              橋本 薫（以下「開発者」）は、Android・iOS 向けアプリ「惑星さんぽ」（以下「本アプリ」）における利用者の情報の取り扱いを、以下のとおり定めます。
            </p>
            <p className="legal-notice">
              <strong>下書き</strong>
              このページは公開前の下書きです。【 】は未定の所です。
            </p>
            <h2>1. 本アプリの中の情報</h2>
            <ul>
              <li>アカウントの作成やログインの機能はなく、氏名やメールアドレスの入力も求めません。</li>
              <li>飛行の記録や設定は端末の中だけに保存し、開発者には送信しません。本アプリを削除すると消えます。端末のバックアップを利用している場合は、Apple または Google のバックアップに含まれることがあります。</li>
              <li>正確な位置情報、連絡先、写真、マイク、カメラの情報は取得しません。</li>
            </ul>
            <h2>2. 広告のために送信される情報</h2>
            <p>本アプリは Google AdMob の広告を表示します。広告配信用のプログラム（Google Mobile Ads SDK）が、次の情報を自動的に収集し、送信することがあります。</p>
            <div className="legal-table-wrap">
              <table className="legal-table">
                <thead>
                  <tr><th scope="col">送信先</th><th scope="col">送信される情報</th><th scope="col">利用目的</th></tr>
                </thead>
                <tbody>
                  {externalData.map(([info, purpose]) => (
                    <tr key={info}><td>Google LLC（Google AdMob）</td><td>{info}</td><td>{purpose}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>通信は暗号化されます。情報は日本国外で取り扱われることがあり、取り扱いと保存期間は Google の定めに従います。</p>
            <ul className="external-document-links">
              <li>
                <a href="https://policies.google.com/privacy" rel="noreferrer" target="_blank">Google プライバシーポリシー（外部サイト） <span aria-hidden="true">↗</span></a>
              </li>
              <li>
                <a href="https://policies.google.com/technologies/ads" rel="noreferrer" target="_blank">Google の広告に関する情報（外部サイト） <span aria-hidden="true">↗</span></a>
              </li>
            </ul>
            <h2>3. 広告に関する選択</h2>
            <ul>
              <li>iOS では、広告識別子を使う前に許可をお願いします。許可しなくても、すべての機能を利用できます。許可は端末の設定からいつでも変更できます。</li>
              <li>Android では、端末の設定から広告 ID をリセットまたは削除できます。</li>
            </ul>
            <h2>4. 第三者への提供</h2>
            <p>第2条の送信と、法令に基づく場合を除き、利用者の情報を第三者に提供しません。</p>
            <h2>5. お問い合わせの情報</h2>
            <p>メールでお問い合わせいただいた場合、メールアドレスと内容を、返信と不具合の調査のために使い、必要がなくなったあとに削除します。開示、訂正、削除を希望する場合は、第8条の連絡先にご連絡ください。</p>
            <h2>6. 子どもの利用</h2>
            <p>本アプリは13歳以上の方を対象としており、13歳未満の子どもに向けたものではありません。</p>
            <h2>7. 変更</h2>
            <p>本ポリシーを変更するときは、このページに掲載します。重要な変更は、本アプリの中でもお知らせします。</p>
            <h2>8. お問い合わせ</h2>
            <dl>
              <div><dt>アプリ名</dt><dd>惑星さんぽ</dd></div>
              <div><dt>開発者</dt><dd>橋本 薫</dd></div>
              <div><dt>メールアドレス</dt><dd><a href="mailto:info@aiautolab.net">info@aiautolab.net</a></dd></div>
            </dl>
            <p className="updated">施行日: 【公開日】</p>
          </article>
        </div>
      </section>
    </>
  );
}
