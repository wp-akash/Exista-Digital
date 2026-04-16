"use client";
import React, { useState, useRef } from "react";
import Link from "next/link";

const BlogCard = ({ author, title, date, excerpt, image, slug }: any) => {
  return (
    <div className="themed-blog-card">
      <div className="card-image-wrapper">
        <img src={image} alt={title} className="card-image" />
      </div>
      <div className="card-body">
        <div className="card-meta text-sm text-gray-500 mb-2">
          <span className="author-name">{author}</span>
          <span className="meta-sep">/</span>
          <span className="publish-date">{date}</span>
        </div>
        <h3 className="card-title"><Link href={`/blog/${slug}`} className="read-more-link">{title}</Link></h3>
        <p className="card-excerpt">{excerpt}</p>
        <div className="card-footer">
          {/* Navigate to the folder /[slug] */}
          <Link href={`/blog/${slug}`} className="read-more-link">
            Read More <span className="arrow-icons">»</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default function BlogSection() {
  const themeColor = "#0044cc";
  
  // Data with slugs added
  const allPosts = Array.from({ length: 6 }).map((_, i) => {
    const title = [
      "Effective Product Listings for Furniture",
      "Instagram Ad Agency Secrets",
      "PPC Advertising Guide"
    ][i % 3];
    
    return {
      author: "Zubaer Ahammed ",
      date: " Dec 30, 2025",
      image: `https://picsum.photos/seed/${i + 10}/800/600`,
      title: title,
      excerpt: "Learn the professional process of digital marketing...",
      slug: title.toLowerCase().replace(/ /g, "-") // Creates "ppc-advertising-guide"
    };
  });

  return (
    <section className="blog-grid-section">
      <div className="max-w-7xl mx-auto ">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-6">Our Insights</h2>
        <div className="blog-grid">
          {allPosts.map((post, idx) => <BlogCard key={idx} {...post} />)}
        </div>
      </div>
      <style>{`
        .blog-grid-section { background: #FAFCFD; padding: 80px 20px; font-family: 'Inter', sans-serif; }
        .blog-container { max-width: 1200px; margin: 0 auto; }
        .section-title { text-align: center; margin-bottom: 50px; font-size: 32px; color: #111; }
        .blog-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 30px; }
        .themed-blog-card { background: #fff; border: 1px solid ${themeColor}; border-radius: 8px; overflow: hidden; display: flex; flex-direction: column; }
        .card-image { width: 100%; height: 200px; object-fit: cover; }
        .card-body { padding: 20px; }
        .card-title { font-size: 18px; margin: 10px 0; color: #111; }
        .card-excerpt { font-size: 14px; color: #666; border-top: 2px solid ${themeColor}; padding-top: 10px; }
        .read-more-link { color: #111; font-weight: 700; text-decoration: none; font-size: 13px; }
        @media (max-width: 768px) { .blog-grid { grid-template-columns: 1fr; } }
      `}</style>
    </section>
  );
}