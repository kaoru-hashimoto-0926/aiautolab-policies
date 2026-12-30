import type { Metadata } from "next";
import Link from "next/link";
import { LegalNav, PageHero } from "../../../components";

const canonical = "/apps/droneworlds/privacy/";
const title = "星めぐりのプライバシーポリシー";

export const metadata: Metadata = {
  title,
  description: "星めぐりにおける情報の取り扱いについてご案内します。",
  alternates: { canonical },
  openGraph: { title, description: "星めぐりにおける情報の取り扱いについてご案内します。", url: canonical },
};

export default function DroneWorldsPrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="PRIVACY / APP POLICY"
        title={title}
        lead="星めぐりにおける情報の取り扱いについてご案内します。"
        breadcrumbs={[
          { label: "ホーム", href: "/" },
          { label: "星めぐり", href: "/#products" },
          { label: "プライバシーポリシー" },
        ]}
      />
      <section className="legal-section">
        <div className="shell legal-layout">
          <LegalNav slug="droneworlds" appName="星めぐり" active="privacy" hasTokushoho />
          <article className="legal-article">
            <p className="legal-scope-label">対象アプリ: 星めぐり</p>
            <p className="legal-intro">
              橋本 薫（以下「開発者」）は、Android・iOS 向けアプリ「星めぐり」（以下「本アプリ」）における利用者の情報の取り扱いを、以下のとおり定めます。
            </p>
            <h2>1. 本アプリの中の情報</h2>
            <ul>
              <li>アカウントの作成やログインの機能はなく、氏名やメールアドレスの入力も求めません。</li>
              <li>飛行の記録、設定、購入の状態は端末の中に保存し、開発者のサーバーには送信しません。本アプリを削除すると消えます。端末のバックアップを利用している場合は、Apple または Google のバックアップに含まれることがあります。</li>
              <li>正確な位置情報、連絡先、写真、マイク、カメラの情報は取得しません。</li>
              <li>結果の画像は、利用者が選んだときだけ、写真への保存や共有を行います。</li>
              <li>広告や、利用状況を分析する部品は組み込んでいません。</li>
            </ul>
            <h2>2. 購入の情報</h2>
            <p>アプリ内の購入は、App Store または Google Play が処理します。購入の履歴は各ストアに残り、取り扱いは各ストアの定めに従います。</p>
            <p>開発者は、カード番号などの支払い情報を受け取りません。売上の集計や、払い戻しなどの対応に必要な注文の情報を、各ストアから受け取ることがあります。</p>
            <p>購入の処理に必要な情報は、次の仕組みを通じて、端末と Apple または Google の間でやり取りされます。開発者のサーバーには送信しません。</p>
            <ul>
              <li>iPhone・iPad 版: Apple の StoreKit</li>
              <li>Android 版: Google の Google Play Billing Library。この部品は、購入の処理に加えて、部品の動作の記録（診断情報）を Google へ送ることがあります。</li>
            </ul>
            <ul className="external-document-links">
              <li>
                <a href="https://www.apple.com/legal/privacy/" rel="noreferrer" target="_blank">Apple のプライバシーポリシー（外部サイト） <span aria-hidden="true">↗</span></a>
              </li>
              <li>
                <a href="https://policies.google.com/privacy" rel="noreferrer" target="_blank">Google プライバシーポリシー（外部サイト） <span aria-hidden="true">↗</span></a>
              </li>
            </ul>
            <h2>3. 第三者への提供</h2>
            <p>法令に基づく場合を除き、開発者が受け取った利用者の情報を第三者に提供しません。</p>
            <h2>4. お問い合わせの情報</h2>
            <p>メールでお問い合わせいただいた場合、メールアドレスと内容を、返信と不具合の調査のために使い、必要がなくなったあとに削除します。開示、訂正、削除を希望する場合は、第7条の連絡先にご連絡ください。</p>
            <h2>5. 子どもの利用</h2>
            <p>本アプリは13歳以上の方を対象としており、13歳未満の子どもに向けたものではありません。</p>
            <h2>6. 変更</h2>
            <p>本ポリシーを変更するときは、このページに掲載します。重要な変更は、本アプリの中でもお知らせします。</p>
            <h2>7. お問い合わせ</h2>
            <dl>
              <div><dt>アプリ名</dt><dd>星めぐり</dd></div>
              <div><dt>開発者</dt><dd>橋本 薫（活動名、屋号: AIAutoLab）</dd></div>
              <div><dt>メールアドレス</dt><dd><a href="mailto:info@aiautolab.net">info@aiautolab.net</a></dd></div>
            </dl>
            <p>所在地は、<Link href="/apps/droneworlds/tokushoho/">特定商取引法に基づく表示</Link>に示します。開発者の氏名は、ご請求があれば、遅滞なく電子メールでお知らせします。</p>
            <p className="updated">施行日: 2026年12月30日　最終更新日: 2026年12月31日</p>
          </article>
        </div>
      </section>
    </>
  );
}
