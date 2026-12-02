import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import BlogsDirectoryClient, {
  type NewsArticleItem,
} from "@/components/blogs/BlogsDirectoryClient";
import achievements from "@/content/achievements.json";
import newsData from "@/content/news.json";

export const metadata: Metadata = {
  title: "Blogs & News | Bangalore Super Strikers FC",
  description:
    "Latest news, tournament match reports, match highlights and blog updates from Bangalore Super Strikers FC.",
  alternates: { canonical: "https://www.bangaloresuperstrikersfc.com/blogs" },
};

export default function BlogsPage() {
  const allArticles = (
    newsData && newsData.length > 0 ? newsData : achievements
  ) as NewsArticleItem[];

  return (
    <>
      <PageHero title="Blogs & News" crumbs={[{ label: "Blogs" }]} />
      <BlogsDirectoryClient initialArticles={allArticles} />
    </>
  );
}
