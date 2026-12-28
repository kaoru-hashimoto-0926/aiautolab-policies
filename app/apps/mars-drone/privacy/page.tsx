import type { Metadata } from "next";
import { LegalNav, PageHero } from "../../../components";

const canonical = "/apps/mars-drone/privacy/";
const title = "火星ドローン（仮称）のプライバシーポリシー";

// 下書き。正式名称と【 】の所が決まり、公開するときに robots の指定を外す。
export const metadata: Metadata = {
  title,
  description: "火星ドローン（仮称）における情報の取り扱いについてご案内します。",
  alternates: { canonical },
  robots: { index: false, follow: false },
  openGraph: { title, description: "火星ドローン（仮称）における情報の取り扱いについてご案内します。", url: canonical },
};

/** 広告 SDK が送信する情報（送信される情報、利用目的）。SDK の版を変えたら見直す */
const externalData = [
  ["広告識別子（Android の広告 ID、iOS の IDFA）その他の端末の識別子", "広告の表示とパーソナライズ、広告の効果測定、分析、不正の防止"],
  ["IP アドレスと、そこから推定されるおおよその地域", "広告の表示とパーソナライズ、広告の効果測定、分析、不正の防止"],
  ["アプリの起動、タップ、動画広告の視聴などの操作と、表示した広告の情報", "広告の表示とパーソナライズ、広告の効果測定、分析、不正の防止"],
  ["端末とアプリの情報、動作の速さ、クラッシュなどの診断情報", "広告配信用プログラムの不具合の調査と改善、広告、分析"],
];

export default function MarsDronePrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="PRIVACY / APP POLICY"
        title={title}
        lead="火星ドローン（仮称）における情報の取り扱いについてご案内します。"
        breadcrumbs={[
          { label: "ホーム", href: "/" },
          { label: "火星ドローン（仮称）", href: "/#products" },
          { label: "プライバシーポリシー" },
        ]}
      />
      <section className="legal-section">
        <div className="shell legal-layout">
          <LegalNav slug="mars-drone" appName="火星ドローン（仮称）" active="privacy" />
          <article className="legal-article">
            <p className="legal-scope-label">対象アプリ: 火星ドローン（仮称）</p>
            <p className="legal-intro">
              橋本 薫（以下「開発者」）は、Android・iOS 向けアプリ「火星ドローン（仮称）」（以下「本アプリ」）における利用者の情報の取り扱いを、以下のとおり定めます。
            </p>
            <p className="legal-notice">
              <strong>下書き</strong>
              このページは公開前の下書きです。【 】は未定の所です。
            </p>
            <h2>1. 概要</h2>
            <ul>
              <li>本アプリに、アカウントの作成やログインの機能はありません。氏名やメールアドレスの入力を求めることもありません。</li>
              <li>飛行の記録や設定は、利用者の端末の中だけに保存します。開発者には送信されません。</li>
              <li>本アプリは広告を表示します。広告の表示のため、第3条の情報が広告配信事業者に送信されます。</li>
              <li>開発者は、利用状況を分析するための仕組みを本アプリに組み込んでいません。</li>
            </ul>
            <h2>2. 端末の中に保存する情報</h2>
            <p>本アプリは、達成した記録、見つけた解説、選んだ機体、設定などを端末の中に保存します。これらは本アプリの機能のためだけに使います。</p>
            <p>端末のバックアップ機能を利用している場合、これらの情報が、Apple または Google のバックアップに含まれることがあります。</p>
            <h2>3. 外部に送信される情報</h2>
            <p>本アプリに組み込まれた広告配信用のプログラム（Google Mobile Ads SDK）は、次の情報を自動的に収集し、送信することがあります。</p>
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
            <p>開発者は、広告の表示回数や収益などの集計された情報を Google から受け取り、広告の管理と本アプリの運営に使います。この情報から個人を特定することはありません。</p>
            <p>送信された情報は、Google のプライバシーポリシーに従って取り扱われます。</p>
            <ul className="external-document-links">
              <li>
                <a href="https://policies.google.com/privacy" rel="noreferrer" target="_blank">Google プライバシーポリシー（外部サイト） <span aria-hidden="true">↗</span></a>
              </li>
              <li>
                <a href="https://policies.google.com/technologies/ads" rel="noreferrer" target="_blank">Google の広告に関する情報（外部サイト） <span aria-hidden="true">↗</span></a>
              </li>
            </ul>
            <p>本アプリの「クレジット」などの画面にあるリンクを押すと、ブラウザで外部のサイトが開きます。外部のサイトでの情報の取り扱いは、そのサイトの定めに従います。</p>
            <h2>4. 取得しない情報</h2>
            <ul>
              <li>氏名、住所、電話番号、メールアドレス（利用者が開発者にメールで問い合わせた場合を除きます）</li>
              <li>GPS などによる正確な位置情報</li>
              <li>連絡先、写真、マイクの音声、カメラの映像</li>
              <li>支払いに関する情報</li>
            </ul>
            <h2>5. 広告に関する利用者の選択</h2>
            <ul>
              <li>iOS では、広告識別子を使う前に、端末の画面で許可をお願いします。許可しなくても、本アプリのすべての機能を利用できます。</li>
              <li>iOS の許可は、「設定」の「プライバシーとセキュリティ」にある「トラッキング」から、いつでも変更できます。</li>
              <li>Android では、端末の設定から広告 ID をリセットまたは削除できます。</li>
              <li>法令により同意が必要な地域では、広告のための情報を使う前に、同意を確認する画面を表示します。同意は、本アプリの設定からいつでも変更できます。</li>
            </ul>
            <h2>6. 第三者への提供</h2>
            <p>開発者は、第3条に定める広告配信のための送信と、法令に基づく場合を除き、利用者の情報を第三者に提供しません。Google LLC は米国の法人で、送信された情報は日本国外で取り扱われることがあります。</p>
            <h2>7. お問い合わせの情報</h2>
            <p>利用者が開発者にメールで問い合わせた場合、メールアドレスと問い合わせの内容を、返信と不具合の調査のために使います。対応に必要な期間が過ぎたあと、削除します。</p>
            <h2>8. 保存期間と削除</h2>
            <ul>
              <li>端末の中の情報は、本アプリを削除すると消えます。バックアップに含まれる情報は、Apple または Google の設定から削除できます。</li>
              <li>広告配信事業者に送信された情報の保存期間は、その事業者の定めに従います。</li>
              <li>問い合わせの情報の削除、開示、訂正などを希望する場合は、第12条の連絡先にご連絡ください。</li>
            </ul>
            <h2>9. 安全管理</h2>
            <p>開発者は、本アプリの利用者の情報を保存するサーバーを持っていません。広告配信用のプログラムによる通信は暗号化されます。問い合わせの情報には、開発者だけがアクセスします。</p>
            <h2>10. 子どもの利用</h2>
            <p>本アプリは13歳以上の方を対象としており、13歳未満の子どもに向けたものではありません。13歳未満の子どもの情報が送信されたことに気づいた保護者の方は、第12条の連絡先にご連絡ください。</p>
            <h2>11. 変更</h2>
            <p>本ポリシーを変更するときは、このページに掲載し、最終更新日を更新します。送信する情報や送信先が増えるなどの重要な変更は、本アプリの中でもお知らせします。</p>
            <h2>12. お問い合わせ</h2>
            <dl>
              <div><dt>アプリ名</dt><dd>火星ドローン（仮称）</dd></div>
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
