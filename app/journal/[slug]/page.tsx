import { permanentRedirect } from "next/navigation";

type Props = { params: Promise<{ slug: string }> };

export default async function JournalArticlePage({ params }: Props) {
  const { slug } = await params;
  permanentRedirect(`/blog/${slug}`);
}
