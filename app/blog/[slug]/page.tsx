import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { getBlogPosts } from "../../lib/blog";
import type { ArticleBlock } from "../../lib/article-content";
import { absoluteUrl, noIndex, pageMetadata } from "../../lib/site";
import { StructuredData } from "../../components/structured-data";
import { ButtonLink, CallToAction, Media } from "../../components/site-ui";

// Newly published slugs need an initial blocking render so redirects and 404s
// have the correct HTTP status. Known articles remain prerendered and cached.
export const instant = false;

function ArticleBody({ blocks }: { blocks: ArticleBlock[] }) {
  return <div className="article-body">{blocks.map((block, index) => {
    if (block.type === "heading") {
      const Heading = block.level === 2 ? "h2" : "h3";
      return <Heading key={index}>{block.text}</Heading>;
    }
    if (block.type === "list") return <ul key={index}>{block.items.map((item, itemIndex) => <li key={itemIndex}>{item.text}{item.children && <ul>{item.children.map((child, childIndex) => <li key={childIndex}>{child}</li>)}</ul>}</li>)}</ul>;
    return <p key={index}>{block.text}</p>;
  })}</div>;
}

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  // Cache Components requires a sample path even when the tenant has no posts.
  return posts.length ? posts.map(article => ({ slug: article.slug })) : [{ slug: "cms-placeholder" }];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const posts = await getBlogPosts();
  const article = posts.find(item => item.slug === slug || item.previousSlugs?.includes(slug));
  if (!article) notFound();
  if (article.slug !== slug) permanentRedirect(`/blog/${article.slug}`);
  const metadata = pageMetadata({ title: article.seo?.title || `${article.title} | GMFB`, description: article.seo?.description || article.copy, path: `/blog/${article.slug}`, image: article.image, imageAlt: article.imageAlt || article.title });
  return { ...metadata, robots: noIndex || article.seo?.noIndex ? { index: false, follow: true } : undefined,
    openGraph: { ...metadata.openGraph, type: "article", publishedTime: article.publishedAt, modifiedTime: article.updatedAt, section: article.category, authors: [article.author?.name || "GMFB"] },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const posts = await getBlogPosts();
  const article = posts.find((item) => item.slug === slug);
  if (!article) {
    const renamed = posts.find(item => item.previousSlugs?.includes(slug));
    if (renamed) permanentRedirect(`/blog/${renamed.slug}`);
  }
  if (!article) notFound();
  return <main className="inner-page article-page"><StructuredData data={[
    { "@context": "https://schema.org", "@type": "BlogPosting", "@id": absoluteUrl(`/blog/${article.slug}#article`), headline: article.title, description: article.copy, image: absoluteUrl(article.image), mainEntityOfPage: absoluteUrl(`/blog/${article.slug}`), inLanguage: "en-NZ", articleSection: article.category,
      ...(article.publishedAt ? { datePublished: article.publishedAt } : {}), ...(article.updatedAt ? { dateModified: article.updatedAt } : {}),
      author: article.author ? { "@type": "Person", name: article.author.name, ...(article.author.url ? { url: article.author.url } : {}) } : { "@id": absoluteUrl("/#organization") }, publisher: { "@id": absoluteUrl("/#organization") } },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [ { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") }, { "@type": "ListItem", position: 2, name: "Blog", item: absoluteUrl("/blog") }, { "@type": "ListItem", position: 3, name: article.title, item: absoluteUrl(`/blog/${article.slug}`) } ] },
  ]} /><article className="article-content"><Link className="article-back" href="/blog">Back to the blog</Link><span className="article-category">{article.category}</span><h1>{article.prefix} <span>{article.accent}</span></h1><Media src={article.image} alt={article.imageAlt || article.title} /><p>{article.copy}</p><ArticleBody blocks={article.content} /><div className="page-actions"><ButtonLink href={`/services#${article.service}`}>Explore this service</ButtonLink><ButtonLink href="/contact-us#enquiry">Talk to us</ButtonLink></div></article><CallToAction /></main>;
}
