import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { blogPosts } from "@/data/blog-posts";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  const related = blogPosts.filter((p) => p.id !== post.id).slice(0, 3);

  return (
    <div className="pt-[var(--header-height)]">
      {/* Breadcrumb */}
      <div className="bg-muted-light/50 border-b border-border/50">
        <div className="container-custom py-3">
          <nav aria-label="Breadcrumb" className="text-sm text-muted">
            <ol className="flex items-center gap-2">
              <li><Link href="/" className="hover:text-foreground transition-colors">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/blog" className="hover:text-foreground transition-colors">Blog</Link></li>
              <li aria-hidden="true">/</li>
              <li className="text-foreground font-medium line-clamp-1">{post.title}</li>
            </ol>
          </nav>
        </div>
      </div>

      <article className="section-padding">
        <div className="container-custom max-w-3xl">
          <ScrollReveal>
            <header className="mb-10">
              <span className="inline-block px-3 py-1 bg-primary-light text-primary text-xs font-semibold rounded-md mb-4">{post.category}</span>
              <h1 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-4 leading-tight">{post.title}</h1>
              <div className="flex flex-wrap items-center gap-3 text-sm text-muted">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center">
                    <span className="text-[10px] font-bold text-primary/50">{post.author.split(" ").map(w => w[0]).join("").slice(0, 2)}</span>
                  </div>
                  <div>
                    <div className="text-foreground font-medium text-sm">{post.author}</div>
                    <div className="text-xs text-muted">{post.authorRole}</div>
                  </div>
                </div>
                <span>•</span>
                <span>{new Date(post.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</span>
                <span>•</span>
                <span>{post.readTime} min read</span>
              </div>
            </header>

            <div className="prose-custom">{
              post.content.split("\n\n").map((paragraph, i) => {
                if (paragraph.startsWith("## ")) {
                  return <h2 key={i}>{paragraph.replace("## ", "")}</h2>;
                }
                if (paragraph.startsWith("### ")) {
                  return <h3 key={i}>{paragraph.replace("### ", "")}</h3>;
                }
                if (paragraph.startsWith("- ")) {
                  const items = paragraph.split("\n").filter(l => l.startsWith("- "));
                  return <ul key={i}>{items.map((item, j) => <li key={j}>{item.replace("- ", "")}</li>)}</ul>;
                }
                if (paragraph.startsWith("| ")) {
                  const rows = paragraph.split("\n").filter(r => r.trim() && !r.startsWith("|---"));
                  if (rows.length < 2) return <p key={i}>{paragraph}</p>;
                  const headers = rows[0].split("|").filter(Boolean).map(h => h.trim());
                  const data = rows.slice(1).map(r => r.split("|").filter(Boolean).map(c => c.trim()));
                  return (
                    <table key={i}>
                      <thead><tr>{headers.map((h, j) => <th key={j}>{h}</th>)}</tr></thead>
                      <tbody>{data.map((row, j) => <tr key={j}>{row.map((cell, k) => <td key={k}>{cell}</td>)}</tr>)}</tbody>
                    </table>
                  );
                }
                return <p key={i}>{paragraph}</p>;
              })
            }</div>
          </ScrollReveal>
        </div>
      </article>

      {/* Related Articles */}
      <section className="section-padding bg-muted-light/40">
        <div className="container-custom max-w-3xl">
          <h2 className="font-heading text-2xl font-bold text-foreground mb-6">Related Articles</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {related.map((r) => (
              <Link key={r.id} href={`/blog/${r.slug}`} className="card-base card-interactive block group">
                <span className="inline-block px-2 py-0.5 bg-primary-light text-primary text-[10px] font-semibold rounded mb-2">{r.category}</span>
                <h3 className="font-semibold text-foreground text-sm leading-snug group-hover:text-primary transition-colors line-clamp-2">{r.title}</h3>
                <p className="text-xs text-muted mt-1">{r.readTime} min read</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
