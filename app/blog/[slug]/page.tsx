import { notFound } from "next/navigation";
import { blogPostPath, getJournalPost, journalPosts } from "@/lib/journal";
import { pageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import JournalArticleView from "@/components/JournalArticleView";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return journalPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = getJournalPost(slug);
  if (!post) return {};
  return pageMetadata(
    blogPostPath(slug),
    post.seoTitle ?? post.title,
    post.metaDescription ?? post.excerpt
  );
}

export default async function BlogArticlePage({ params }: Props) {
  const { slug } = await params;
  const post = getJournalPost(slug);
  if (!post) notFound();

  const faq = post.body.flatMap((block, index, blocks) => {
    if (block.type !== "h3") return [];
    const answer = blocks[index + 1];
    if (!answer || answer.type !== "p") return [];
    const text = answer.content.map((part) => (typeof part === "string" ? part : part.text)).join("");
    return [{ question: block.text, answer: text }];
  });

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.metaDescription ?? post.excerpt,
    datePublished: post.publishedAt,
    image: `${SITE_URL}${post.image}`,
    author: { "@type": "Organization", name: "1311 Events" },
    publisher: { "@type": "Organization", name: "1311 Events", url: SITE_URL },
    mainEntityOfPage: `${SITE_URL}${blogPostPath(post.slug)}`,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {faq.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: faq.map((item) => ({
                "@type": "Question",
                name: item.question,
                acceptedAnswer: { "@type": "Answer", text: item.answer },
              })),
            }),
          }}
        />
      )}
      <JournalArticleView post={post} />
    </>
  );
}
