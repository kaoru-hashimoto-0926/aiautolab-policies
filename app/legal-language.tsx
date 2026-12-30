"use client";

import { useLayoutEffect, type ReactNode } from "react";

/**
 * 日本語版と英語版を持つ法務ページで、見る人の言語の版だけを表示する。
 *
 * - `#japanese` / `#english` 付きの URL は、その言語を出す。
 * - それ以外は、ブラウザの第1言語が日本語なら日本語、ほかは英語。
 * - 両方の文章は HTML に残るので、JavaScript が動かない環境では両方見える。
 *
 * 隠すのは globals.css の `html[data-legal-lang]` の規則。
 */
const applyLanguage = `(function(){
  var d=document.documentElement,h=location.hash;
  var l=h==="#english"?"en":h==="#japanese"?"ja":
    (((navigator.languages&&navigator.languages[0])||navigator.language||"en").toLowerCase().indexOf("ja")===0?"ja":"en");
  d.setAttribute("data-legal-lang",l);d.lang=l;
})();`;

function currentLanguage(): "ja" | "en" {
  const { hash } = window.location;
  if (hash === "#english") return "en";
  if (hash === "#japanese") return "ja";
  const first = navigator.languages?.[0] ?? navigator.language ?? "en";
  return first.toLowerCase().startsWith("ja") ? "ja" : "en";
}

export function LegalLanguage({
  ja,
  en,
  titleJa,
  titleEn,
}: {
  ja: ReactNode;
  en: ReactNode;
  titleJa: string;
  titleEn: string;
}) {
  useLayoutEffect(() => {
    const root = document.documentElement;
    const apply = () => {
      const language = currentLanguage();
      root.dataset.legalLang = language;
      root.lang = language;
      const title = `${language === "en" ? titleEn : titleJa} | AIAutoLab`;
      if (document.title !== title) document.title = title;
    };
    // 言語を切り替えるリンクは、切り替えた版の先頭から読めるようにする。
    const onHashChange = () => {
      const { hash } = window.location;
      if (hash !== "#english" && hash !== "#japanese") return;
      apply();
      document.getElementById(hash.slice(1))?.scrollIntoView();
    };
    apply();
    // Next.js が後から <title> を日本語の題名に書き戻すので、そのたびに合わせ直す。
    const titleObserver = new MutationObserver(apply);
    titleObserver.observe(document.head, { childList: true, characterData: true, subtree: true });
    window.addEventListener("hashchange", onHashChange);
    return () => {
      titleObserver.disconnect();
      window.removeEventListener("hashchange", onHashChange);
      delete root.dataset.legalLang;
      root.lang = "ja";
    };
  }, [titleJa, titleEn]);

  return (
    <>
      {/* 最初の描画の前に言語を決め、両方の版が一瞬見えるのを防ぐ */}
      <script dangerouslySetInnerHTML={{ __html: applyLanguage }} />
      <div data-legal-version="ja" id="japanese" lang="ja">
        {ja}
      </div>
      <div data-legal-version="en" id="english" lang="en">
        {en}
      </div>
    </>
  );
}
