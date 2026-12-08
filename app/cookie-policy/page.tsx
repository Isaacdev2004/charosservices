import type { Metadata } from "next";
import { StitchPage } from "@/components/StitchPage";
import { getPage } from "@/lib/pages";

const page = getPage("cookie-policy");

export const metadata: Metadata = {
  title: { absolute: page.title },
  description: page.description,
};

export default function CookiePolicyPage() {
  return <StitchPage html={page.html} />;
}
