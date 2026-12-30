import type { Metadata } from "next";
import Link from "next/link";
import { LegalNav, PageHero } from "../../../components";

const canonical = "/apps/droneworlds/tokushoho/";
const title = "星めぐりの特定商取引法に基づく表示";
const description = "星めぐりのアプリ内の購入について、販売業者と販売条件をご案内します。";

// 下書き。公開するときに robots の指定と「下書き」の表示を外す。
// 氏名と電話番号の省略は、請求に遅滞なく応じる旨の表示と、実際に応じる体制が条件（特定商取引法第11条ただし書）。
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical },
  robots: { index: false, follow: false },
  openGraph: { title, description, url: canonical },
};

export default function DroneWorldsTokushohoPage() {
  return (
    <>
      <PageHero
        eyebrow="LEGAL / APP POLICY"
        title={title}
        lead={description}
        breadcrumbs={[
          { label: "ホーム", href: "/" },
          { label: "星めぐり", href: "/#products" },
          { label: "特定商取引法に基づく表示" },
        ]}
      />
      <section className="legal-section">
        <div className="shell legal-layout">
          <LegalNav slug="droneworlds" appName="星めぐり" active="tokushoho" hasTokushoho />
          <article className="legal-article">
            <p className="legal-scope-label">対象アプリ: 星めぐり</p>
            <p className="legal-notice">
              <strong>下書き</strong>
              このページは公開前の下書きです。
            </p>
            <h2>販売業者</h2>
            <dl>
              <div><dt>販売業者</dt><dd>AIAutoLab（個人事業、運営者の活動名: 橋本 薫）</dd></div>
              <div><dt>氏名</dt><dd>ご請求があれば、遅滞なく電子メールで開示します。下のメールアドレスへご連絡ください</dd></div>
              <div><dt>所在地</dt><dd>〒101-0051 東京都千代田区神田神保町3丁目11番6号 神保町ビル10階</dd></div>
              <div><dt>電話番号</dt><dd>ご請求があれば、遅滞なく電子メールで開示します。下のメールアドレスへご連絡ください</dd></div>
              <div><dt>メールアドレス</dt><dd><a href="mailto:info@aiautolab.net">info@aiautolab.net</a></dd></div>
            </dl>
            <p>Google Play に表示されるデベロッパの名前「AI自動化研究所」は、同じ事業者の屋号です。App Store に表示される販売元の名前は、このページの表示と異なることがあります。本アプリについてのお問い合わせは、上のメールアドレスで受け付けます。</p>
            <h2>販売条件</h2>
            <dl>
              <div><dt>販売価格</dt><dd>アプリの購入画面に、消費税を含む価格を表示します</dd></div>
              <div><dt>価格のほかにかかる費用</dt><dd>アプリや追加のデータのダウンロードなどにかかる通信料は、お客様の負担です</dd></div>
              <div><dt>支払いの方法と時期</dt><dd>App Store または Google Play の定めによります</dd></div>
              <div><dt>提供の時期</dt><dd>購入の手続きが終わったあと、すぐに利用できます。追加のデータが必要な場合は、ダウンロードのあとに利用できます</dd></div>
              <div><dt>返品とキャンセル</dt><dd>デジタルの商品のため、お客様の都合による返品とキャンセルはお受けしていません。不具合がある場合や、法令で取り消しなどが認められる場合は、上のメールアドレスへご連絡ください。ストアでの払い戻しの申請は、App Store または Google Play の手続きによります</dd></div>
              <div><dt>特別な販売条件</dt><dd>行き先を4つ買うと、その時点で本アプリにある残りの行き先もすべて開きます。行き先をまとめて買えるのは、行き先をまだ1つも買っていないときだけです</dd></div>
              <div><dt>動作環境</dt><dd>Android 12 以降、iOS 27 以降、iPadOS 27 以降。購入、購入の復元、追加のデータのダウンロードには、インターネット接続が必要です</dd></div>
            </dl>
            <p>購入の内容は、<Link href="/apps/droneworlds/terms/">星めぐりの利用規約</Link>の第5条に定めます。</p>
          </article>
        </div>
      </section>
    </>
  );
}
