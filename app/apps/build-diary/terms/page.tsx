import type { Metadata } from "next";
import Link from "next/link";
import { LegalNav, PageHero } from "../../../components";

const canonical = "/apps/build-diary/terms/";
const title = "Build Diaryの利用規約";

export const metadata: Metadata = {
  title,
  description: "Build Diary の利用条件を定めた利用規約です。Build Diary Terms of Service.",
  alternates: { canonical },
  openGraph: {
    title,
    description: "Build Diary の利用条件をご案内します。",
    url: canonical,
  },
};

const contactEmail = "support@aiautolab.net";

export default function BuildDiaryTermsPage() {
  return (
    <>
      <PageHero
        eyebrow="TERMS / APP POLICY"
        title={title}
        lead="Build Diary の利用条件をご案内します。"
        breadcrumbs={[
          { label: "ホーム", href: "/" },
          { label: "Build Diary", href: "/apps/build-diary/" },
          { label: "利用規約" },
        ]}
      />
      <section className="legal-section">
        <div className="shell legal-layout">
          <LegalNav slug="build-diary" appName="Build Diary" active="terms" hasHome />
          <article className="legal-article">
            <p className="legal-scope-label">対象アプリ: Build Diary</p>
            <p className="legal-lang-switch">
              <a href="#english">English version is below.</a>
            </p>
            <p className="legal-intro">
              この利用規約（以下「本規約」）は、橋本 薫（以下「運営者」）が提供するアプリ「Build Diary」および
              これに付随するサーバー等のサービス（以下あわせて「本サービス」）の利用条件を定めるものです。
              本サービスをインストール、起動、または使用した時点で、本規約に同意したものとみなします。
            </p>

            <h2>第1条（適用）</h2>
            <p>
              本規約は、本サービスの利用に関する運営者と利用者との間の一切の関係に適用されます。
              本サービスの個人情報の取り扱いは、
              <Link href="/apps/build-diary/privacy/">Build Diaryのプライバシーポリシー</Link>に定めます。
            </p>

            <h2>第2条（サービスの内容）</h2>
            <p>
              本サービスは、Google Play Console、App Store Connect、AdMob、Google アナリティクス（Firebase）から、
              利用者自身のアプリのダウンロード数・売上・広告収益・ユーザー数等を読み取り専用で取得し、表示するものです。
              本サービスが利用者のアカウントの設定やデータを変更することはありません。
            </p>

            <h2>第3条（利用資格）</h2>
            <p>
              本サービスは 13 歳以上の方を対象としています。未成年者が本サービスを利用する場合、
              有料機能の購入を含め、保護者の同意を得たうえでご利用ください。
            </p>

            <h2>第4条（外部サービスとの連携）</h2>
            <ul>
              <li>利用者は、自らが正当な閲覧権限を持つ Google アカウント、App Store Connect のアカウントおよびデータに限り接続できます。</li>
              <li>
                App Store Connect の API キー等の認証情報は、利用者の端末に保存されます。利用者は自らの責任でこれらを管理し、
                発行元の規約に従って使用するものとします。端末の紛失・譲渡等により生じた損害について、運営者は責任を負いません。
              </li>
              <li>利用者は、Apple・Google その他連携先の利用規約・ポリシーを遵守するものとします。</li>
              <li>
                本サービスに表示される数値は、各連携先から取得したデータに基づくもので、集計時期・方法の違い、
                連携先の仕様変更・障害等により、各社の公式画面の数値と異なったり、遅れて反映されたりすることがあります。
                正式な数値は各社の公式画面でご確認ください。
              </li>
              <li>連携先の仕様変更、提供終了、審査の結果等により、本サービスの一部機能が利用できなくなることがあります。</li>
            </ul>

            <h2>第5条（有料機能）</h2>
            <ul>
              <li>有料機能の決済は Apple（App Store）または Google（Google Play）が行い、各ストアの規約が適用されます。</li>
              <li>
                <strong>投げ銭</strong>: 都度課金の購入で、自動更新されません。何度でも購入でき、1 回の購入ごとに
                更新チケットが付与されます（付与数はアプリ内に表示します）。更新チケットは端末の中だけに保存されるため、
                アプリの削除、端末の変更・初期化等により失われ、復元できません。
              </li>
              <li>
                <strong>サブスクリプション（ライト・プロ等）</strong>: アプリ内に表示する期間ごとに自動で更新され、
                各ストアのサブスクリプション設定からいつでも解約できます。解約は次回更新日の前日までに行ってください。
                期間の途中で解約しても、日割りでの返金は行いません。価格・期間・内容は購入画面に表示します。
              </li>
              <li>返金の可否および手続きは、各ストアの規定に従います。運営者が直接返金を行うことはありません。</li>
              <li>運営者は、有料機能の内容・価格を変更することがあります。価格の変更は、各ストアの規定に従って案内します。</li>
            </ul>

            <h2>第6条（広告）</h2>
            <p>
              本サービスの無料版では、Google LLC が提供する Google AdMob の広告を表示します。
              広告の内容は第三者により提供されるため、運営者はその正確性、適法性、有用性について保証しません。
            </p>

            <h2>第7条（ランキングと投稿内容）</h2>
            <ul>
              <li>
                ランキングへの参加は任意です。参加した場合、利用者が設定したニックネーム、登録したアプリの名前と
                ダウンロード数・伸び率・ストアの評価、作成したコミュニティの名前・説明は、他の利用者に公開されます。
                公開してよい情報かどうかは、利用者の責任で判断してください。
              </li>
              <li>
                ニックネーム、コミュニティの名前・説明等（以下「投稿内容」）に、次の内容を含めてはなりません。
                <ul>
                  <li>他人または他の団体へのなりすまし、運営者や公式を装う表現</li>
                  <li>URL、メールアドレス、電話番号その他の連絡先</li>
                  <li>差別的・性的・暴力的な表現、他人を誹謗中傷する表現</li>
                  <li>第三者の権利を侵害する内容、法令に違反する内容</li>
                </ul>
              </li>
              <li>投稿内容に関する権利・責任は、投稿した利用者に帰属します。</li>
              <li>
                運営者は、投稿内容が本規約に反する、またはそのおそれがあると判断した場合、事前の通知なく、
                投稿内容の非表示・削除、コミュニティの削除、ランキングへの参加の停止を行うことができます。
              </li>
              <li>ランキングの内容は、連携先から取得した数値に基づく参考情報であり、その正確性を保証しません。</li>
            </ul>

            <h2>第8条（禁止行為）</h2>
            <ul>
              <li>法令または公序良俗に違反する行為</li>
              <li>自らが閲覧権限を持たないアカウント・データに接続し、またはこれを取得する行為</li>
              <li>本サービスのサーバーやネットワークに過度な負荷をかける行為、自動化された手段による大量のアクセス</li>
              <li>不正アクセス、リバースエンジニアリング、脆弱性の探索または悪用、改ざんしたアプリによる利用</li>
              <li>本サービスの認証の仕組みを回避し、または他人の認証情報を使用する行為</li>
              <li>ランキングの数値を不正に操作する行為</li>
              <li>本サービスの運営を妨害する行為</li>
              <li>その他、運営者が不適切と判断する行為</li>
            </ul>
            <p>運営者は、利用者がこれらの行為を行った、またはそのおそれがあると判断した場合、事前の通知なく、当該利用者による本サービスの全部または一部の利用を停止できます。</p>

            <h2>第9条（セキュリティ上の理由による停止）</h2>
            <p className="legal-notice">
              <strong>重要なお知らせ</strong>
              運営者は、不正アクセス、脆弱性の発見、情報漏えいもしくはそのおそれ、Google・Apple の API 認証情報の不正利用、
              異常な通信量その他セキュリティ上の問題が発生し、またはそのおそれがあると判断した場合、
              <strong>利用者への事前の通知なく、直ちに</strong>本サービスの全部または一部（Google 連携、トークンサーバー、
              ランキング、購入機能を含みます）を停止または制限することがあります。
            </p>
            <ul>
              <li>この場合、利用者の情報を守るため、運営者のサーバーに保管している認証情報（Google のリフレッシュトークン等）を失効・削除することがあります。再開後は、Google の再接続が必要となる場合があります。</li>
              <li>この停止は、サブスクリプションの有効期間中や、購入済みの更新チケットがある場合も行うことがあります。返金の可否は各ストアの規定に従います。</li>
              <li>停止・制限の事実と再開の見込みは、可能な範囲で本サービス内または本ウェブサイトでお知らせします。</li>
              <li>本条による停止・制限により利用者に生じた損害について、運営者は第11条に定める場合を除き責任を負いません。</li>
            </ul>

            <h2>第10条（その他のサービスの停止・変更・終了）</h2>
            <p>
              運営者は、システムの保守・点検、通信回線や連携先の障害、天災その他やむを得ない事由がある場合、
              事前の通知なく本サービスの全部または一部を停止できます。また、運営者は本サービスの内容を変更し、
              または提供を終了することがあります。提供を終了する場合は、可能な範囲で事前に本サービス内または本ウェブサイトでお知らせします。
            </p>

            <h2>第11条（免責および責任の制限）</h2>
            <ul>
              <li>運営者は、本サービスの正確性、完全性、有用性、特定の目的への適合性、継続的な提供について保証しません。</li>
              <li>本サービスに表示される数値を利用した判断・取引等の結果について、運営者は責任を負いません。</li>
              <li>
                運営者は、本サービスに関して利用者に生じた損害について、運営者の故意または重大な過失による場合を除き、
                責任を負いません。運営者が責任を負う場合（消費者契約法の適用により免責が認められない場合を含みます）でも、
                運営者の故意または重大な過失による場合を除き、賠償額は、損害の原因となった事由が生じた月から遡って
                過去 12 か月間に利用者が本サービスの有料機能に支払った金額を上限とします。
              </li>
            </ul>

            <h2>第12条（知的財産権）</h2>
            <p>本サービスに関する著作権その他一切の知的財産権は、運営者または正当な権利者に帰属します。</p>

            <h2>第13条（規約の変更）</h2>
            <p>
              運営者は、必要に応じて本規約を変更できます。変更後の本規約は、本ページに掲載した時点から効力を生じます。
              利用者に不利益となる重要な変更を行う場合は、効力発生日の前に本サービス内または本ページでお知らせします。
            </p>

            <h2>第14条（準拠法および管轄裁判所）</h2>
            <p>
              本規約は日本法に準拠します。本規約または本サービスに関連する紛争については、
              東京地方裁判所を第一審の専属的合意管轄裁判所とします。
            </p>

            <h2>第15条（お問い合わせ）</h2>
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
            <p className="updated">施行日・最終更新日: 2026年12月3日</p>

            {/* ---------------- English ---------------- */}
            <div className="legal-lang-divider" id="english" lang="en">
              <p className="legal-intro">
                <strong>Build Diary Terms of Service</strong>
                <br />
                These Terms of Service (the &quot;Terms&quot;) set out the conditions for using the Build Diary app and the
                related server services (together, the &quot;Service&quot;) provided by Kaoru Hashimoto (&quot;we&quot;,
                &quot;us&quot;). By installing, launching or using the Service, you agree to these Terms. The Japanese version
                above prevails if the two versions differ.
              </p>

              <h2>Article 1 (Scope)</h2>
              <p>
                These Terms apply to all matters relating to your use of the Service. How we handle personal information is set
                out in the <Link href="/apps/build-diary/privacy/#english">Build Diary Privacy Policy</Link>.
              </p>

              <h2>Article 2 (The Service)</h2>
              <p>
                The Service reads, on a read-only basis, the downloads, sales, ad earnings, users and similar metrics of your own
                apps from Google Play Console, App Store Connect, AdMob and Google Analytics for Firebase, and shows them to you.
                The Service never changes settings or data in your accounts.
              </p>

              <h2>Article 3 (Eligibility)</h2>
              <p>
                The Service is intended for people aged 13 or older. If you are a minor, please get your parent&apos;s or
                guardian&apos;s consent before using the Service, including before making any purchase.
              </p>

              <h2>Article 4 (Connected services)</h2>
              <ul>
                <li>You may connect only Google accounts, App Store Connect accounts and data that you are authorized to view.</li>
                <li>
                  App Store Connect API keys and other credentials are stored on your device. You are responsible for managing
                  them and using them in line with the issuer&apos;s terms. We are not liable for damage caused by the loss or
                  transfer of your device.
                </li>
                <li>You must comply with the terms and policies of Apple, Google and other connected services.</li>
                <li>
                  Figures shown in the Service are based on data from the connected services and may differ from, or appear later
                  than, those in the official consoles because of differences in timing or method, or changes or outages at those
                  services. Please check official figures in each company&apos;s console.
                </li>
                <li>
                  Some features may become unavailable because of changes, discontinuation or review decisions by the connected
                  services.
                </li>
              </ul>

              <h2>Article 5 (Paid features)</h2>
              <ul>
                <li>Payments are processed by Apple (App Store) or Google (Google Play), and their terms apply.</li>
                <li>
                  <strong>Tips</strong> are one-time purchases and never renew automatically. You can buy them any number of
                  times, and each purchase gives you refresh tickets (the number is shown in the App). Refresh tickets are stored
                  only on your device, so they are lost and cannot be restored if you delete the App or change or reset your
                  device.
                </li>
                <li>
                  <strong>Subscriptions (such as Lite and Pro)</strong> renew automatically for each period shown in the App, and
                  you can cancel at any time in your store&apos;s subscription settings. Please cancel at least one day before
                  the next renewal date. No prorated refunds are given for cancellation during a period. Price, period and
                  contents are shown on the purchase screen.
                </li>
                <li>Refunds are subject to each store&apos;s rules. We do not issue refunds directly.</li>
                <li>We may change the contents or prices of paid features. Price changes are notified according to each store&apos;s rules.</li>
              </ul>

              <h2>Article 6 (Ads)</h2>
              <p>
                The free version of the Service shows ads from Google AdMob, provided by Google LLC. Ads are provided by third
                parties, and we do not guarantee their accuracy, legality or usefulness.
              </p>

              <h2>Article 7 (Rankings and user content)</h2>
              <ul>
                <li>
                  Joining Rankings is optional. If you join, your nickname, the names of the apps you add with their downloads,
                  growth rate and store rating, and the names and descriptions of communities you create are shown to other users.
                  You are responsible for deciding whether this information may be published.
                </li>
                <li>
                  Nicknames, community names, descriptions and similar content (&quot;User Content&quot;) must not include:
                  <ul>
                    <li>impersonation of another person or organization, or wording that pretends to be us or an official account</li>
                    <li>URLs, email addresses, phone numbers or other contact details</li>
                    <li>discriminatory, sexual or violent expressions, or defamation of others</li>
                    <li>content that infringes third-party rights or violates the law</li>
                  </ul>
                </li>
                <li>You retain the rights to, and are responsible for, your User Content.</li>
                <li>
                  If we determine that User Content violates or may violate these Terms, we may hide or delete it, delete the
                  community, or suspend your participation in Rankings without prior notice.
                </li>
                <li>Rankings are for reference only, based on figures from connected services, and we do not guarantee their accuracy.</li>
              </ul>

              <h2>Article 8 (Prohibited conduct)</h2>
              <ul>
                <li>Violating laws or public order and morals</li>
                <li>Connecting to or obtaining accounts or data you are not authorized to view</li>
                <li>Placing excessive load on our servers or network, or mass access by automated means</li>
                <li>Unauthorized access, reverse engineering, probing for or exploiting vulnerabilities, or using a modified app</li>
                <li>Circumventing the Service&apos;s authentication or using another person&apos;s credentials</li>
                <li>Manipulating Rankings figures</li>
                <li>Interfering with the operation of the Service</li>
                <li>Any other conduct we deem inappropriate</li>
              </ul>
              <p>
                If we determine that you have engaged, or may engage, in such conduct, we may suspend all or part of your use of
                the Service without prior notice.
              </p>

              <h2>Article 9 (Suspension for security reasons)</h2>
              <p className="legal-notice">
                <strong>Important</strong>
                If we determine that unauthorized access, a discovered vulnerability, a data leak or risk of one, misuse of Google
                or Apple API credentials, abnormal traffic or any other security problem has occurred or may occur, we may{" "}
                <strong>immediately suspend or restrict all or part of the Service without prior notice</strong>, including the
                Google connection, the token server, Rankings and purchase features.
              </p>
              <ul>
                <li>
                  In that case, to protect your information, we may revoke or delete credentials stored on our servers (such as
                  Google refresh tokens). You may need to reconnect Google after the Service resumes.
                </li>
                <li>
                  Such suspension may take place even during an active subscription period or while you hold purchased refresh
                  tickets. Refunds are subject to each store&apos;s rules.
                </li>
                <li>Where possible, we will announce the suspension and expected resumption in the App or on this website.</li>
                <li>Except as provided in Article 11, we are not liable for damage caused by suspension or restriction under this Article.</li>
              </ul>

              <h2>Article 10 (Other suspension, changes and termination)</h2>
              <p>
                We may suspend all or part of the Service without prior notice for system maintenance, outages of networks or
                connected services, natural disasters or other unavoidable reasons. We may also change the Service or stop
                providing it. If we stop providing the Service, we will announce it in advance in the App or on this website
                where possible.
              </p>

              <h2>Article 11 (Disclaimer and limitation of liability)</h2>
              <ul>
                <li>
                  We do not guarantee the accuracy, completeness, usefulness, fitness for a particular purpose or continued
                  availability of the Service.
                </li>
                <li>We are not responsible for the results of decisions or transactions made using figures shown in the Service.</li>
                <li>
                  We are not liable for damage arising in connection with the Service except in cases of our willful misconduct or
                  gross negligence. Where we are liable (including where an exemption is not permitted under the Consumer Contract
                  Act of Japan), except in cases of willful misconduct or gross negligence, our liability is limited to the total
                  amount you paid for paid features of the Service in the 12 months before the month in which the cause of the
                  damage occurred.
                </li>
              </ul>

              <h2>Article 12 (Intellectual property)</h2>
              <p>All copyrights and other intellectual property rights in the Service belong to us or the rightful owners.</p>

              <h2>Article 13 (Changes to these Terms)</h2>
              <p>
                We may change these Terms when necessary. The revised Terms take effect when posted on this page. For important
                changes that are unfavorable to you, we will notify you in the App or on this page before they take effect.
              </p>

              <h2>Article 14 (Governing law and jurisdiction)</h2>
              <p>
                These Terms are governed by the laws of Japan. The Tokyo District Court has exclusive jurisdiction as the court of
                first instance over any dispute relating to these Terms or the Service.
              </p>

              <h2>Article 15 (Contact)</h2>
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
              <p className="updated">Effective date / Last updated: December 3, 2026</p>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
