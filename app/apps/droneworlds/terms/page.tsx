import type { Metadata } from "next";
import Link from "next/link";
import { LegalNav, PageHero } from "../../../components";

const canonical = "/apps/droneworlds/terms/";
const title = "惑星さんぽの利用規約";

// 下書き。【 】の所が決まり、公開するときに robots の指定を外す。
export const metadata: Metadata = {
  title,
  description: "惑星さんぽの利用条件をご案内します。",
  alternates: { canonical },
  robots: { index: false, follow: false },
  openGraph: { title, description: "惑星さんぽの利用条件をご案内します。", url: canonical },
};

export default function DroneWorldsTermsPage() {
  return (
    <>
      <PageHero
        eyebrow="TERMS / APP POLICY"
        title={title}
        lead="惑星さんぽの利用条件をご案内します。"
        breadcrumbs={[
          { label: "ホーム", href: "/" },
          { label: "惑星さんぽ", href: "/#products" },
          { label: "利用規約" },
        ]}
      />
      <section className="legal-section">
        <div className="shell legal-layout">
          <LegalNav slug="droneworlds" appName="惑星さんぽ" active="terms" />
          <article className="legal-article">
            <p className="legal-scope-label">対象アプリ: 惑星さんぽ</p>
            <p className="legal-intro">
              この利用規約（以下「本規約」）は、橋本 薫（以下「開発者」）が提供するアプリ「惑星さんぽ」（以下「本アプリ」）の利用条件を定めるものです。本アプリを利用する方は、本規約に同意したものとみなします。
            </p>
            <p className="legal-notice">
              <strong>下書き</strong>
              このページは公開前の下書きです。【 】は未定の所です。
            </p>
            <h2>第1条（アプリの概要）</h2>
            <p>本アプリは、実際の観測データなどをもとに再現した火星などの景色の中を、ドローンなどの機体で飛ぶゲームです。NASA その他の宇宙機関や研究機関が提供、後援、承認するものではありません。</p>
            <h2>第2条（利用資格）</h2>
            <p>本アプリは13歳以上の方を対象としています。未成年の方は、保護者の同意を得たうえで利用してください。</p>
            <h2>第3条（動作環境）</h2>
            <ul>
              <li>対応 OS：Android 12 以降、iOS 27 以降、iPadOS 27 以降</li>
              <li>インターネット接続：広告の表示に必要です</li>
            </ul>
            <h2>第4条（内容の正確さ）</h2>
            <p>景色や解説は、公開された観測データや資料をもとにしていますが、ゲームとして一部を補い、または変えています。正確であることや最新であることは保証しません。</p>
            <h2>第5条（広告）</h2>
            <p>本アプリは Google AdMob の広告を表示します。広告の内容は第三者が提供するもので、開発者はその正確さや有用性を保証しません。不適切な広告を見つけた場合は、<a href="mailto:info@aiautolab.net">info@aiautolab.net</a> にご連絡ください。</p>
            <p>動画広告を視聴すると、本アプリの中だけで使える特典を受け取れることがあります。視聴は任意です。特典は、現金や商品との交換も、他人への譲渡もできません。</p>
            <h2>第6条（知的財産権）</h2>
            <p>本アプリに関する権利は、開発者または正当な権利者に帰属します。第三者のデータ、画像、ソフトウェアには、本アプリの「クレジット」の画面に示す利用条件が適用されます。</p>
            <p>本アプリの画面を撮影した画像や動画は、個人のブログ、SNS、動画サイトなどに投稿できます。</p>
            <h2>第7条（禁止行為）</h2>
            <ul>
              <li>法令または公序良俗に違反する行為</li>
              <li>本アプリのプログラムやデータを、権利者の許可なく改ざん、複製、配布する行為</li>
              <li>不正な方法で広告を表示、視聴、クリックする行為</li>
              <li>開発者または第三者の権利や利益を侵害する行為</li>
            </ul>
            <h2>第8条（免責と責任の範囲）</h2>
            <ul>
              <li>開発者は、本アプリに不具合がないことや、保存した記録が失われないことを保証しません。</li>
              <li>開発者の故意または重大な過失によって生じた損害について、開発者は法令に従って責任を負います。</li>
              <li>開発者の軽過失（重大な過失にあたらない過失）によって生じた損害について、開発者は、通常生じる直接の損害に限り責任を負います。</li>
            </ul>
            <h2>第9条（変更と終了）</h2>
            <p>開発者は、本アプリの内容を変更し、または提供を終了することがあります。本規約を変更するときは、効力が生じる日と変更後の内容を、あらかじめ本ページに掲載します。</p>
            <h2>第10条（準拠法と裁判所）</h2>
            <p>本規約は日本法に準拠します。本アプリに関する紛争は、東京地方裁判所を第一審の専属的合意管轄裁判所とします。</p>
            <h2>第11条（お問い合わせ）</h2>
            <dl>
              <div><dt>アプリ名</dt><dd>惑星さんぽ</dd></div>
              <div><dt>開発者</dt><dd>橋本 薫</dd></div>
              <div><dt>メールアドレス</dt><dd><a href="mailto:info@aiautolab.net">info@aiautolab.net</a></dd></div>
            </dl>
            <p>個人情報の取り扱いは、<Link href="/apps/droneworlds/privacy/">惑星さんぽのプライバシーポリシー</Link>に定めます。</p>
            <p className="updated">施行日: 【公開日】</p>
          </article>
        </div>
      </section>
    </>
  );
}
