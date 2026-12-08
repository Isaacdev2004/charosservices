import type { Metadata } from "next";
import { StitchPage } from "@/components/StitchPage";
import { getPage } from "@/lib/pages";

const page = getPage("home");

export const metadata: Metadata = {
  title: { absolute: page.title },
  description: page.description,
};

export default function HomePage() {
  return <StitchPage html={page.html} />;
}
