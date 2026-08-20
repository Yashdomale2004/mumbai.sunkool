import type { Metadata } from "next";
import Journal from "@/components/Journal";

export const metadata: Metadata = {
  title: "The Journal | SUNKOOL",
  description:
    "Materials science, ownership guides and industry perspective — written by the people who engineer SUNKOOL window film.",
};

export default function JournalPage() {
  return <Journal />;
}
