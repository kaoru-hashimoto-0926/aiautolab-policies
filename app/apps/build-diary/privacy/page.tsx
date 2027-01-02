import type { Metadata } from "next";
import Link from "next/link";
import { LegalNav, PageHero } from "../../../components";
import { LegalLanguage } from "../../../legal-language";

const canonical = "/apps/build-diary/privacy/";
const title = "Build Diaryのプライバシーポリシー";
const titleEn = "Build Diary Privacy Policy";

export const metadata: Metadata = {
  title,
  description: "Build Diary における情報の取り扱いについて定めたプライバシーポリシーです。Build Diary Privacy Policy.",
  alternates: { canonical },
  openGraph: {
    title,
    description: "Build Diary における情報の取り扱いについてご案内します。",
    url: canonical,
  },
};

const contactEmail = "support@aiautolab.net";

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} rel="noreferrer" target="_blank">
      {children} <span aria-hidden="true">↗</span>
    </a>
  );
}

const scopesJa = [
  ["メールアドレス（openid、userinfo.email）", "接続した Google アカウントのメールアドレス", "どのアカウントを接続しているかの表示"],
  [
    "Cloud Storage の読み取り（devstorage.read_only）",
    "利用者が入力した Play Console のアカウントのレポート用バケットにある、インストール統計と売上レポートのファイル（stats/installs/・sales/）",
    "ダウンロード数・国別ダウンロード数・売上の表示",
  ],
  ["Play Developer Reporting（playdeveloperreporting）", "利用者が Play Console で見られるアプリの一覧とアプリ名、配布中のトラックの種類", "表示するアプリを選ぶため（内部テストだけのアプリと未配布のアプリには、そう表示する）"],
  ["AdMob の読み取り（admob.readonly、任意）", "AdMob のアカウント、アプリ、見込み収益", "広告収益の表示"],
  [
    "Google アナリティクスの読み取り（analytics.readonly、任意）",
    "GA4 のプロパティとアプリのデータストリーム、アクティブユーザー数・新規ユーザー数の集計値",
    "アクティブユーザーの表示",
  ],
];

const scopesEn = [
  ["Your email address (openid, userinfo.email)", "The email address of the connected Google account", "To show which account is connected"],
  [
    "Cloud Storage, read-only (devstorage.read_only)",
    "The install statistics and sales report files (stats/installs/, sales/) in the Google Play Console report bucket of the developer account you enter",
    "To show downloads, downloads by country and sales",
  ],
  ["Play Developer Reporting (playdeveloperreporting)", "The list of apps you can access in Play Console, their names, and which release tracks they are on", "So you can choose which apps to show, with apps that are only in internal testing or not released labeled"],
  ["AdMob, read-only (admob.readonly) — optional", "Your AdMob publisher account, its apps and estimated earnings", "To show ad earnings"],
  [
    "Google Analytics, read-only (analytics.readonly) — optional",
    "Your GA4 properties and app data streams, and the aggregated number of active users and new users",
    "To show active users",
  ],
];

function ScopeTable({ rows, head }: { rows: string[][]; head: [string, string, string] }) {
  return (
    <div className="legal-table-wrap">
      <table className="legal-table">
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h} scope="col">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]}>
              {row.map((cell) => (
                <td key={cell}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function BuildDiaryPrivacyPage() {
  return (
    <LegalLanguage
      titleJa={title}
      titleEn={titleEn}
      ja={
        <>
          <PageHero
            eyebrow="PRIVACY / APP POLICY"
            title={title}
            lead="Build Diary における情報の取り扱いについてご案内します。"
            breadcrumbs={[
              { label: "ホーム", href: "/" },
              { label: "Build Diary", href: "/apps/build-diary/" },
              { label: "プライバシーポリシー" },
            ]}
          />
          <section className="legal-section">
            <div className="shell legal-layout">
              <LegalNav slug="build-diary" appName="Build Diary" active="privacy" hasHome />
              <article className="legal-article">
                <p className="legal-scope-label">対象アプリ: Build Diary</p>
                <p className="legal-intro">
                  橋本 薫（以下「運営者」）は、Android・iOS 向けアプリ「Build Diary」（以下「本アプリ」）における
                  情報の取り扱いを、以下のとおり定めます。
                </p>

                <h2>1. 概要</h2>
                <ul>
                  <li>
                    本アプリは、Google Play Console・App Store Connect・AdMob・Google アナリティクス（Firebase）から、
                    利用者自身のアプリの数字を読み取って表示します。すべて読み取り専用です。
                  </li>
                  <li>
                    アプリの数字（ダウンロード数・売上・収益・ユーザー数）は利用者の端末に直接読み込み、端末の中だけに保存します。
                    運営者のサーバーに送ったり保存したりすることはありません（利用者が参加を選んだランキング機能で使う数字を除きます。第 8 条）。
                  </li>
                  <li>
                    Google アカウントの接続のため、運営者のサーバーは、暗号化した Google のリフレッシュトークン、許可された権限、
                    Google アカウントのメールアドレスを保管します。ランキングに参加した場合（第 8 条）を除き、それ以外の Google のユーザーデータはサーバーに保存しません。
                  </li>
                  <li>利用者のデータを販売しません。Google のユーザーデータを広告に使わず、AI・機械学習モデルの学習にも使いません。</li>
                </ul>

                <h2>2. 本アプリが読み取る Google のユーザーデータ</h2>
                <p>Google の接続では、利用者が Google にログインし、読み取りの権限を選んで許可します。本アプリが求める権限は次のとおりです。</p>
                <ScopeTable rows={scopesJa} head={["権限（OAuth スコープ）", "読み取るもの", "目的"]} />
                <p>
                  これ以外の Google アカウントのデータは読み取りません。Google のサービスで何かを作成・変更・削除することもありません。
                  アナリティクスのデータは集計値だけで、利用者のアプリを使っている個々の人のデータは読み取りません。
                </p>

                <h2>3. Google のユーザーデータの利用目的</h2>
                <p>Google のユーザーデータは、本アプリの中で利用者自身に数字を表示するためと、利用者が参加を選んだ場合にランキング機能（第 8 条）を提供するためだけに使います。それ以外の目的には使いません。</p>

                <h2>4. Google のユーザーデータの保存</h2>
                <ul>
                  <li>
                    <strong>利用者の端末</strong>: Google から読み取った数字は、端末内の本アプリのデータベースに保存します。
                    アクセストークン（有効期限は約 1 時間）はメモリにだけ置きます。
                  </li>
                  <li>
                    <strong>運営者のサーバー</strong>: 毎回ログインし直さずにアクセストークンを受け取れるように、運営者のトークンサーバー
                    （Google Cloud Run と Cloud Firestore、東京リージョン）が、Google Cloud Key Management Service で暗号化した
                    リフレッシュトークンを、許可された権限・メールアドレス・作成日時・最終利用日時と一緒に保管します。
                    サーバー上の記録は Firebase Authentication の匿名 ID に紐付き、氏名は分かりません。
                    リフレッシュトークンを復号できるのはトークンサーバーだけです。レポートのファイルそのものはサーバーを通りません。
                    ランキングに参加した場合は、第 8 条の数字を、参加した利用者の端末がランキングのサーバーに送ります。
                  </li>
                </ul>

                <h2>5. 第三者への提供</h2>
                <p>
                  Google のユーザーデータを販売・貸与しません。次の場合を除き、第三者に提供しません。
                </p>
                <ul>
                  <li>利用者が同意してランキングに参加した場合に、第 8 条の情報をほかの参加者に表示するとき</li>
                  <li>法令に基づくとき</li>
                </ul>
                <p>
                  暗号化したトークンと、ランキングの情報の保管には、委託先として Google Cloud（Google LLC）を利用しています。
                </p>

                <h2>6. 保存期間と削除</h2>
                <ul>
                  <li>
                    <strong>接続の解除</strong>: 本アプリの 設定 &gt; データソース &gt; Google から「接続を解除」を押すと、
                    Google に許可の取り消しを依頼し、サーバーのトークンを削除し、端末に保存した Google Play・AdMob・Firebase のデータを削除します。
                    ランキングに送った情報は、ランキングをやめると、第 8 条に記載の範囲で削除されます。
                  </li>
                  <li>
                    <strong>自動削除</strong>: 180 日間使われなかった接続は、Google で取り消したうえでサーバーから削除します。
                  </li>
                  <li>
                    <strong>アンインストール</strong>: 端末のデータは削除されます。サーバーのトークンは 180 日後に削除されます。
                    ランキングに参加している場合は、アンインストールの前にランキングをやめてください。
                    <ExternalLink href="https://myaccount.google.com/connections">Google アカウントの接続管理（外部サイト）</ExternalLink>
                    からいつでも取り消せます。
                  </li>
                  <li>
                    <strong>端末のデータ</strong>: 端末に保存した数字は、3 年を過ぎたものから順に要約し、10 年を過ぎたものは削除します。
                  </li>
                  <li>
                    <strong>サーバーのデータの削除</strong>: 本アプリの設定 &gt; このアプリについて &gt;「サーバーのデータを削除」から、
                    Google の接続（端末に保存した Google Play・AdMob・Firebase のデータを含む）、ランキングへの参加と記録、
                    匿名 ID をまとめて削除できます。
                  </li>
                  <li>
                    <a href={`mailto:${contactEmail}`}>{contactEmail}</a> へのご連絡でも削除を承ります。
                  </li>
                </ul>

                <h2>7. Limited Use（利用の制限）</h2>
                <p>
                  本アプリが Google API から受け取った情報の利用と、他のアプリへの移転は、
                  <ExternalLink href="https://developers.google.com/terms/api-services-user-data-policy">
                    Google API サービスのユーザーデータに関するポリシー（外部サイト）
                  </ExternalLink>
                  （Limited Use の要件を含む）に従います。
                </p>

                <h2>8. ランキング機能（参加は任意）</h2>
                <p>
                  ランキングは、同じくらいの規模のアプリどうしでダウンロード数と伸び率を比べる機能です。参加は任意で、
                  本アプリの参加画面で、公開される内容を確かめてから参加します。参加しなければ、次の情報は送信されません。
                </p>
                <p>参加した場合に、運営者のサーバー（Google Cloud / Firebase）に送信・保存し、ほかの参加者に公開する情報:</p>
                <ul>
                  <li>ニックネーム</li>
                  <li>ランキングに登録したアプリの名前・紹介文・ストアへのリンク（ストアのアプリ ID）</li>
                  <li>
                    登録したアプリの週・月ごとのダウンロード数と伸び率、順位、リーグ名。Google Play のアプリの数字は、
                    Google の接続で読み取ったレポート（devstorage.read_only）から端末で計算します。App Store のアプリの数字は
                    App Store Connect のレポートから計算し、両方のストアに出しているアプリは合算します
                  </li>
                </ul>
                <p>
                  登録したアプリの累計ダウンロード数は、リーグを決めるためにサーバーに送りますが、保存も公開もしません。
                  3 位以内に入った記録はサーバーに保存し、本人にだけ表示します。
                </p>
                <p>
                  売上・広告収益の金額、アナリティクスのデータ、Google アカウントのメールアドレス、ストアや Google の接続情報、
                  登録していないアプリの情報は、ランキングには送信も公開もしません。
                  ランキングの情報を広告に使ったり、販売したりすることはありません。
                </p>
                <p>
                  本アプリからいつでもランキングをやめられます。やめると、ニックネーム、登録したアプリ、記録と、
                  今の期間と 1 つ前の期間の成績をサーバーから削除します。
                  それより前の期間の成績はだれにも表示されず、参加中かどうかにかかわらず、毎日の処理で自動的に削除します。
                  ランキングへの送信が 180 日間ない場合は、参加をやめたときと同じ情報を自動的に削除します。
                  不適切なニックネームや紹介文は、自動のチェックや運営者の判断により、表示しない、または削除することがあります。
                </p>
                <p>
                  ほかの参加者のアプリを通報したり、その参加者を表示しないようにしたりできます。そのとき、次の情報をサーバーに保存します。
                  ほかの参加者には公開しません。
                </p>
                <ul>
                  <li>
                    <strong>通報</strong>: 通報されたアプリとその登録者の匿名 ID、通報の理由、日時、そのときのニックネーム・アプリ名・紹介文。
                    運営者が内容を確かめるために使います。通報した人の匿名 ID はそのままでは保存せず、同じ通報の重複を防ぐための、
                    元に戻せない形に変換した値だけを使います。通報された人がランキングをやめたとき、または 180 日後に削除します
                  </li>
                  <li>
                    <strong>表示しない人</strong>: 表示しないことにした参加者の匿名 ID と日時。その参加者のアプリを表示しないために使います。
                    「また表示する」を選んだとき、またはランキングをやめたときに削除します
                  </li>
                </ul>

                <h2>9. その他の情報</h2>
                <ul>
                  <li>
                    <strong>App Store Connect</strong>: API キー・キー ID・Issuer ID は端末（Keychain / Android Keystore）にだけ保存し、
                    Apple にだけ送ります。運営者のサーバーには送りません。App Store Connect から読み込む売上・ダウンロードのレポートと、
                    カスタマーレビュー（レビュー本文とレビュアーのニックネーム）は、端末に直接読み込んで表示するためのもので、
                    運営者のサーバーには送りません（ランキングに参加した場合の第 8 条の数字を除きます）。
                  </li>
                  <li>
                    <strong>アプリの確認と匿名 ID</strong>: 正規のアプリだけがトークンサーバーを使えるように、
                    Firebase App Check（Play Integrity / App Attest）と Firebase 匿名認証（Google LLC）を使います。
                  </li>
                  <li>
                    <strong>公開情報の取得</strong>: アプリのアイコンやストアの評価を表示するため、Apple（itunes.apple.com）と
                    Google Play（play.google.com）の公開ページから情報を取得します。また、表示用のフォントを Google Fonts から取得します。
                    これらの通信では、通常の通信と同様に IP アドレス等が各社に送られます。
                  </li>
                  <li>
                    <strong>共有</strong>: 共有ボタンを押したときに限り、数字をまとめた画像を端末の共有機能に渡します。共有先は利用者が選びます。
                  </li>
                  <li>
                    <strong>広告</strong>: 無料版では Google AdMob（Google LLC）の広告を表示します。Google Mobile Ads SDK は、
                    広告の表示と効果測定のため、端末の識別子（広告 ID など）、IP アドレス、おおよその位置、端末とアプリの情報、
                    広告の表示・クリックの情報を収集することがあります。必要な地域では事前に同意をお願いします。
                    広告のパーソナライズや広告 ID は、端末の設定から制限・リセットできます。
                  </li>
                  <li>
                    <strong>購入</strong>: チップ・有料スキン・広告なしプラン（サブスクリプション）などアプリ内の購入は、Google Play または App Store が処理します。
                    運営者は支払い情報を受け取りません。購入済みのスキンと、残りの更新回数は端末の中だけで管理します。
                  </li>
                </ul>

                <h2>10. 安全管理</h2>
                <p>
                  通信は HTTPS で暗号化します。リフレッシュトークンは Cloud KMS で暗号化し、サーバーのデータにはサーバー専用の
                  サービスアカウントだけがアクセスできます。セキュリティ上の問題が発生し、またはそのおそれがある場合は、
                  情報を守るため、予告なくサービスの全部または一部を停止し、保管しているトークンを失効・削除することがあります
                  （詳しくは<Link href="/apps/build-diary/terms/">Build Diaryの利用規約</Link>第 9 条）。
                </p>

                <h2>11. 子どもの利用</h2>
                <p>本アプリはアプリ開発者向けで、13 歳未満の子どもを対象としていません。</p>

                <h2>12. 変更</h2>
                <p>
                  本ポリシーを変更するときは、このページに掲載し、最終更新日を更新します。
                  Google のユーザーデータを新しい方法で使う場合は、事前に同意をお願いします。
                </p>

                <h2>13. お問い合わせ</h2>
                <dl>
                  <div>
                    <dt>アプリ名</dt>
                    <dd>Build Diary</dd>
                  </div>
                  <div>
                    <dt>運営者</dt>
                    <dd>橋本 薫</dd>
                  </div>
                  <div>
                    <dt>メールアドレス</dt>
                    <dd>
                      <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
                    </dd>
                  </div>
                </dl>
                <p className="updated">施行日: 2026年12月3日　最終更新日: 2027年1月2日</p>
              </article>
            </div>
          </section>
        </>
      }
      en={
        <>
          <PageHero
            eyebrow="PRIVACY / APP POLICY"
            title={titleEn}
            lead="How Build Diary handles your information."
            breadcrumbs={[
              { label: "Home", href: "/" },
              { label: "Build Diary", href: "/apps/build-diary/#english" },
              { label: "Privacy Policy" },
            ]}
          />
          <section className="legal-section">
            <div className="shell legal-layout">
              <LegalNav slug="build-diary" appName="Build Diary" active="privacy" hasHome language="en" />
              <article className="legal-article">
                <p className="legal-scope-label">App: Build Diary</p>
                <p className="legal-intro">
                  This Privacy Policy explains how Kaoru Hashimoto (&quot;we&quot;, &quot;us&quot;) handles information in the
                  Build Diary mobile app for Android and iOS (the &quot;App&quot;).
                </p>

                <h2>1. Summary</h2>
                <ul>
                  <li>
                    The App shows metrics of your own apps from Google Play Console, App Store Connect, AdMob and Google Analytics
                    for Firebase. All access is read-only.
                  </li>
                  <li>
                    Your app metrics (downloads, sales, earnings, users) are downloaded directly to your device and stored only on
                    your device. They are never sent to or stored on our servers, except the figures used for Rankings if you
                    choose to join (Section 8).
                  </li>
                  <li>
                    To connect your Google account, our server keeps an encrypted Google refresh token, the permissions you granted
                    and your Google account email address. Unless you join Rankings
                    (Section 8), no other Google user data is stored on our servers.
                  </li>
                  <li>
                    We do not sell your data, do not use Google user data for advertising, and do not use it to train AI or
                    machine-learning models.
                  </li>
                </ul>

                <h2>2. Google user data we access</h2>
                <p>
                  When you connect Google, you sign in with Google and choose which read-only permissions to grant. The App
                  requests:
                </p>
                <ScopeTable rows={scopesEn} head={["Permission (OAuth scope)", "What the App reads", "Why"]} />
                <p>
                  The App does not read any other data in your Google account, and it never creates, changes or deletes anything
                  in your Google services. The Analytics data is aggregated counts only; the App does not access data about
                  individual users of your apps.
                </p>

                <h2>3. How we use Google user data</h2>
                <p>
                  Google user data is used only to show your own metrics to you inside the App and, if you choose to join, to provide
                  the Rankings feature (Section 8). We do not use it for any other purpose.
                </p>

                <h2>4. How Google user data is stored</h2>
                <ul>
                  <li>
                    <strong>On your device</strong>: the metrics read from Google are stored in the App&apos;s local database on
                    your device. Access tokens (valid for about one hour) are kept in memory only.
                  </li>
                  <li>
                    <strong>On our server</strong>: to let the App get access tokens without asking you to sign in again, our token
                    server (Google Cloud Run and Cloud Firestore, Tokyo region) stores your Google refresh token encrypted with
                    Google Cloud Key Management Service, together with the granted scopes, your Google account email address, and
                    the times it was created and last used. The server is linked to an anonymous ID created by Firebase
                    Authentication; it does not know your name. Only the token server can decrypt the refresh token. The report files
                    themselves never pass through our server. If you join Rankings, your device sends the figures listed in
                    Section 8 to our Rankings server.
                  </li>
                </ul>

                <h2>5. Sharing</h2>
                <p>
                  We do not sell or rent Google user data. We do not share it with or transfer it to third parties, except:
                </p>
                <ul>
                  <li>with your consent, when you join Rankings: the information in Section 8 is shown to other participants</li>
                  <li>to the extent required by law</li>
                </ul>
                <p>
                  Our servers use Google Cloud (Google LLC) as a service provider to store the encrypted token and the Rankings
                  information.
                </p>

                <h2>6. Retention and deletion</h2>
                <ul>
                  <li>
                    <strong>Disconnect</strong>: In the App, go to Settings &gt; Data sources &gt; Google and tap Disconnect. The
                    App asks Google to revoke the permission, deletes the token from our server, and deletes the Google Play, AdMob
                    and Firebase data stored on your device. Information sent to Rankings is deleted when you leave Rankings, to the extent described in Section 8.
                  </li>
                  <li>
                    <strong>Automatic deletion</strong>: If a connection is not used for 180 days, we revoke it with Google and
                    delete it from our server.
                  </li>
                  <li>
                    <strong>Uninstalling</strong> the App deletes the data stored on your device. The token on our server is then
                    deleted after 180 days. If you joined Rankings, leave Rankings before uninstalling. You can also revoke access at any time at{" "}
                    <ExternalLink href="https://myaccount.google.com/connections">myaccount.google.com/connections</ExternalLink>.
                  </li>
                  <li>
                    <strong>Data on your device</strong>: metrics older than 3 years are summarized, and metrics older than 10 years
                    are deleted.
                  </li>
                  <li>
                    <strong>Delete server data</strong>: In the App, go to Settings &gt; About &gt; Delete server data to
                    delete all of the following at once: your Google connection (including the Google Play, AdMob and Firebase data
                    stored on your device), your participation and records in Rankings, and your anonymous ID.
                  </li>
                  <li>
                    You can also ask us to delete your data by emailing <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.
                  </li>
                </ul>

                <h2>7. Limited Use</h2>
                <p>
                  Build Diary&apos;s use and transfer to any other app of information received from Google APIs will adhere to the{" "}
                  <ExternalLink href="https://developers.google.com/terms/api-services-user-data-policy">
                    Google API Services User Data Policy
                  </ExternalLink>
                  , including the Limited Use requirements.
                </p>

                <h2>8. Rankings (optional)</h2>
                <p>
                  Rankings lets you compare the downloads and growth of your apps with apps of about the same size. Joining is
                  optional: you join on a screen in the App that lists what will be shown. If you do not join, none of the
                  information below is sent.
                </p>
                <p>
                  If you join, the following is sent to and stored on our server (Google Cloud / Firebase) and shown to other
                  participants:
                </p>
                <ul>
                  <li>Your nickname</li>
                  <li>The names, introductions and store links (store app IDs) of the apps you enter</li>
                  <li>
                    The weekly and monthly downloads and growth rate of the apps you enter, with their rank and league name. For
                    Google Play apps, your device calculates these from the reports read with your Google connection
                    (devstorage.read_only). For App Store apps, they come from your App Store Connect reports. An app on both
                    stores is counted as one, with both added together
                  </li>
                </ul>
                <p>
                  The lifetime downloads of the apps you enter are sent to our server only to choose the league. They are not
                  stored or shown to anyone. Your top 3 finishes are stored on our server and shown only to you.
                </p>
                <p>
                  Sales and ad-earnings amounts, Analytics data, your Google account email address, your store and Google
                  connection details, and apps you did not enter are never sent to or shown in Rankings. We do not use Rankings
                  information for advertising and do not sell it.
                </p>
                <p>
                  You can leave Rankings in the App at any time. We then delete from our server your nickname, the apps you
                  entered, your records, and your results for the current and previous periods. Results for older periods are not
                  shown to anyone and are deleted automatically by a daily process, whether or not you are still in Rankings. If
                  nothing is sent to Rankings for 180 days, we automatically delete the same information as when you leave.
                  Inappropriate nicknames or introductions may be hidden or removed by automatic checks or at our discretion.
                </p>
                <p>
                  You can report another participant&apos;s app or hide a participant. When you do, we store the following on our
                  server. It is not shown to other participants.
                </p>
                <ul>
                  <li>
                    <strong>Reports</strong>: the reported app and the anonymous ID of the participant who entered it, the reason,
                    the time, and the nickname, app name and introduction as they were at that time. We use this to review the
                    report. We do not store the anonymous ID of the person who reported as it is; to avoid duplicate reports, we
                    only use a value converted from it that cannot be turned back. A report is deleted when the reported
                    participant leaves Rankings, or after 180 days
                  </li>
                  <li>
                    <strong>Hidden people</strong>: the anonymous ID of each participant you hide, and the time. We use this to keep
                    their apps out of your view. It is deleted when you choose &quot;Show again&quot; or leave Rankings
                  </li>
                </ul>

                <h2>9. Other information</h2>
                <ul>
                  <li>
                    <strong>App Store Connect</strong>: Your App Store Connect API key, Key ID and Issuer ID are stored only on your
                    device (Keychain / Android Keystore) and sent only to Apple. They are never sent to our server. Sales and download
                    reports and customer reviews (review text and reviewer nicknames) are downloaded directly to your device for
                    display and are not sent to our server, except the figures in Section 8 if you join Rankings.
                  </li>
                  <li>
                    <strong>App integrity and anonymous ID</strong>: The App uses Firebase App Check (Play Integrity / App Attest) and
                    Firebase Anonymous Authentication (Google LLC) so that only the genuine App can use our token server.
                  </li>
                  <li>
                    <strong>Public information</strong>: To show app icons and store ratings, the App fetches public pages from Apple
                    (itunes.apple.com) and Google Play (play.google.com). It also downloads display fonts from Google Fonts. As with any
                    connection, your IP address and similar information are sent to these companies.
                  </li>
                  <li>
                    <strong>Sharing</strong>: Only when you tap Share, an image of your metrics is passed to your device&apos;s share
                    sheet. You choose where it goes.
                  </li>
                  <li>
                    <strong>Ads</strong>: The free version shows ads from Google AdMob (Google LLC). The Google Mobile Ads SDK may
                    collect device identifiers (such as the advertising ID), IP address, approximate location, device and app
                    information, and ad interaction data to show and measure ads. Where required, we ask for your consent first. You
                    can limit ad personalization or reset your advertising ID in your device settings.
                  </li>
                  <li>
                    <strong>Purchases</strong>: In-app purchases, such as tips, paid skins and the ad-free plan (subscription), are
                    processed by Google Play or the App Store. We do not receive your payment information. The skins you own and the number of refreshes you have left
                    are managed only on your device.
                  </li>
                </ul>

                <h2>10. Security</h2>
                <p>
                  Communication is encrypted with HTTPS. Refresh tokens are encrypted with Cloud KMS, and access to the server&apos;s
                  data is limited to the server&apos;s own service account. If a security problem occurs or is suspected, we may
                  suspend all or part of the service and revoke or delete stored tokens without prior notice to protect your
                  information (see Article 9 of the <Link href="/apps/build-diary/terms/#english">Terms of Service</Link>).
                </p>

                <h2>11. Children</h2>
                <p>The App is intended for app developers and is not directed at children under 13.</p>

                <h2>12. Changes</h2>
                <p>
                  If we change this policy, we will post the new version on this page and update the date below. If we start using
                  Google user data in a new way, we will ask for your consent first.
                </p>

                <h2>13. Contact</h2>
                <dl>
                  <div>
                    <dt>App</dt>
                    <dd>Build Diary</dd>
                  </div>
                  <div>
                    <dt>Operator</dt>
                    <dd>Kaoru Hashimoto</dd>
                  </div>
                  <div>
                    <dt>Email</dt>
                    <dd>
                      <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
                    </dd>
                  </div>
                </dl>
                <p className="updated">Effective date: December 3, 2026. Last updated: January 2, 2027</p>
              </article>
            </div>
          </section>
        </>
      }
    />
  );
}
