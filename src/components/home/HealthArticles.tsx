import Link from "next/link";
import { blogPosts } from "@/data/blog-posts";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function HealthArticles() {
  const latest = blogPosts.slice(0, 3);

  return (
    <section className="section-padding" aria-labelledby="articles-heading">
      <div className="container-custom">
        <SectionHeading
          badge="Health Articles"
          title="Stay Informed, Stay Healthy"
          subtitle="Expert-written articles on preventive care, nutrition, lifestyle, and the latest in medical science."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {latest.map((post, i) => (
            <ScrollReveal key={post.id} delay={i * 0.08}>
              <Link href={`/blog/${post.slug}`} className="card-base card-interactive group h-full flex flex-col transition-all duration-300 hover:border-primary/20 hover:shadow-lg relative overflow-hidden">
                <div className="aspect-[16/9] rounded-xl bg-muted-light/60 overflow-hidden mb-4 relative">
                  {post.image ? (
                    <img 
                      src={post.image} 
                      alt={post.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 will-change-transform"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-primary/5 to-secondary/5 flex items-center justify-center">
                      <span className="text-4xl opacity-30 group-hover:scale-110 transition-transform duration-300">📰</span>
                    </div>
                  )}
                </div>
                <span className="inline-block px-2.5 py-1 rounded-md bg-primary-light text-primary text-xs font-semibold mb-2 self-start">
                  {post.category}
                </span>
                <h3 className="font-heading font-bold text-foreground mb-2 leading-snug group-hover:text-primary transition-colors line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed flex-1 mb-4 line-clamp-2">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between text-xs text-muted pt-3 border-t border-border/50">
                  <span>{post.author}</span>
                  <span>{post.readTime} min read</span>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link href="/blog" className="inline-flex items-center gap-2 text-primary font-semibold text-sm hover:gap-3 transition-all">
            View All Articles
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
