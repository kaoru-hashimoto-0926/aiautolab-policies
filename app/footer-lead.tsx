"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/**
 * フッターの言葉。Build Diary のページだけ、Google の OAuth 審査に出した時の表示を保つ。
 * 審査が終わったら `reviewed` を外してよい。
 */
export function FooterLead({ current, reviewed }: { current: ReactNode; reviewed: ReactNode }) {
  return usePathname()?.startsWith("/apps/build-diary") ? reviewed : current;
}
