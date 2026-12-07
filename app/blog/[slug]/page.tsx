import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { articles } from "../../lib/articles";
import { articleContent, type ArticleBlock } from "../../lib/article-content";
import { ButtonLink, CallToAction, Media } from "../../components/site-ui";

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

export function generateStaticParams() { return articles.map((article) => ({ slug: article.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  return { title: article ? `${article.title} | GMFB` : "Article not found | GMFB", description: article?.copy };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) notFound();
  return <main className="inner-page article-page"><article className="article-content"><Link className="article-back" href="/blog">Back to the blog</Link><span className="article-category">{article.category}</span><h1>{article.prefix} <span>{article.accent}</span></h1><Media src={article.image} alt={article.title} /><p>{article.copy}</p><ArticleBody blocks={articleContent[article.slug] ?? []} /><div className="page-actions"><ButtonLink href={`/services#${article.service}`}>Explore this service</ButtonLink><ButtonLink href="/contact-us#enquiry">Talk to us</ButtonLink></div></article><CallToAction /></main>;
}
