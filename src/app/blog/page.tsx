"use client";

import { useState } from "react";
import Link from "next/link";
import { blogPosts, blogCategories } from "@/data/blog-posts";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export default function BlogPage() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = blogPosts.filter((post) => {
    const matchesCat = category === "All" || post.category === category;
    const matchesSearch = post.title.toLowerCase().includes(search.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const featured = blogPosts.find((p) => p.featured);

  return (
    <div className="pt-[var(--header-height)]">
      <section className="section-padding bg-gradient-to-br from-primary-light via-background to-secondary-light">
        <div className="container-custom text-center max-w-3xl">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary-light text-primary text-xs font-semibold tracking-wide uppercase mb-4">Health Blog</span>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold tracking-tight text-foreground mb-4">Stay Informed, Stay Healthy</h1>
          <p className="text-lg text-muted leading-relaxed">Expert-written articles on preventive care, nutrition, lifestyle, and the latest in medical science.</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          {/* Featured Article */}
          {featured && (
            <ScrollReveal>
              <Link href={`/blog/${featured.slug}`} className="card-base card-interactive block mb-12 group">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="aspect-[16/9] rounded-xl bg-muted-light/60 overflow-hidden relative">
                    {featured.image ? (
                      <img 
                        src={featured.image} 
                        alt={featured.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 will-change-transform"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-primary/5 to-secondary/5 flex items-center justify-center">
                        <span className="text-6xl opacity-20 group-hover:scale-110 transition-transform duration-300">📰</span>
                      </div>
                    )}
                  </div>
                  <div className="flex flex-col justify-center">
                    <span className="inline-block px-3 py-1 bg-primary-light text-primary text-xs font-semibold rounded-md mb-3 self-start">{featured.category}</span>
                    <h2 className="font-heading text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">{featured.title}</h2>
                    <p className="text-muted leading-relaxed mb-4">{featured.excerpt}</p>
                    <div className="flex items-center gap-3 text-sm text-muted">
                      <span>{featured.author}</span>
                      <span>•</span>
                      <span>{new Date(featured.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</span>
                      <span>•</span>
                      <span>{featured.readTime} min read</span>
                    </div>
                  </div>
                </div>
              </Link>
            </ScrollReveal>
          )}

          {/* Filters */}
          <div className="mb-8 space-y-4">
            <div className="max-w-md mx-auto">
              <input
                type="search"
                placeholder="Search articles..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full px-4 py-3 border border-border rounded-xl bg-white text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                aria-label="Search articles"
              />
            </div>
            <div className="flex flex-wrap justify-center gap-2">
              {blogCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    category === cat ? "bg-primary text-white" : "bg-white text-muted border border-border hover:border-primary hover:text-primary"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Articles Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            {filtered.map((post, i) => (
              <ScrollReveal key={post.id} delay={i * 0.05}>
                <Link href={`/blog/${post.slug}`} className="card-base card-interactive group h-full flex flex-col">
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
                  <span className="inline-block px-2.5 py-1 rounded-md bg-primary-light text-primary text-xs font-semibold mb-2 self-start">{post.category}</span>
                  <h2 className="font-heading font-bold text-foreground mb-2 leading-snug group-hover:text-primary transition-colors line-clamp-2">{post.title}</h2>
                  <p className="text-sm text-muted leading-relaxed flex-1 mb-4 line-clamp-2">{post.excerpt}</p>
                  <div className="flex items-center justify-between text-xs text-muted pt-3 border-t border-border/50">
                    <span>{post.author}</span>
                    <span>{post.readTime} min read</span>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted text-lg">No articles found.</p>
              <button onClick={() => { setCategory("All"); setSearch(""); }} className="text-primary font-medium mt-2">Clear filters</button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
