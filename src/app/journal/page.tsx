import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { JournalIndexClient } from "@/components/JournalIndexClient";
import { getJournalPosts } from "@/data/journal";

export const metadata: Metadata = {
  title: "Journal",
  description:
    "Editorial stories, textile notes, and lookbook essays from Akwelora Couture in Lagos.",
};

export default function JournalPage() {
  const posts = getJournalPosts();

  return (
    <div className="w-full">
      <JournalIndexClient posts={posts} />
      <CtaBand />
    </div>
  );
}
