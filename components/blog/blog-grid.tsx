"use client";
import React from "react";
import Link from "next/link";

// 1. Your Data Object (Keep this exported so the [slug] page can use it too)
export const allPosts = [
  {
    author: "Admin",
    date: "April 16, 2026",
    image: "https://picsum.photos/seed/10/800/600",
    title: "Why Traditional Marketing Fails When Digital Marketing Comes In",
    slug: "why-traditional-marketing-fails-when-digital-marketing-comes-in",
    excerpt: "Traditional marketing methods, such as print, radio, and TV, are losing ground to targeted digital strategies.",
    content: `How Social Media Marketing is Helping Small Businesses and Startups Level the Playing Field in Today’s Digital Landscape Small businesses and startups face a unique set of challenges when it comes to marketing their products and services. They often have limited budgets and resources, making it difficult to compete with larger businesses. However, the rise of social media marketing has changed the game, allowing small businesses and startups to reach their target audience in a cost-effective way and level the playing field.`
  },
  {
    author: "Admin",
    date: "April 16, 2026",
    image: "https://picsum.photos/seed/11/800/600",
    title: "Social Media Marketing: A Game-Changer for Small Businesses and Startups",
    slug: "social-media-marketing-a-game-changer-for-small-businesses-and-startups",
    excerpt: "How Social Media Marketing is Helping Small Businesses and Startups Level the Playing Field in Today’s Digital Landscape.",
    content: "Full article about social media growth strategies goes here..."
  },
  {
    author: "Admin",
    date: "April 16, 2026",
    image: "https://picsum.photos/seed/12/800/600",
    title: "PPC Advertising Guide",
    slug: "ppc-advertising-guide",
    excerpt: "A complete guide to Pay-Per-Click advertising for modern furniture stores and e-commerce brands.",
    content: "Detailed PPC technical guide content goes here..."
  }
];

const BlogCard = ({ author, title, date, excerpt, image, slug }: any) => {
  return (
    <div className="themed-blog-card">
      <div className="card-image-wrapper">
        <img src={image} alt={title} className="card-image" />
      </div>
      <div className="card-body">
        <div className="card-meta">
          <span className="author-name">{author}</span>
          <span className="meta-sep">/</span>
          <span className="publish-date">{date}</span>
        </div>
        <h3 className="card-title">
          <Link href={`/blog/${slug}`} className="title-link">{title}</Link>
        </h3>
        {/* Render the specific excerpt from the object */}
        <p className="card-excerpt">{excerpt}</p>
        <div className="card-footer">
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

  return (
    <section className="blog-grid-section">
      <div className="max-w-7xl mx-auto">
        <h2 className="section-title">Our Insights</h2>
        
        <div className="blog-grid">
          {/* 2. Map directly over allPosts to use the dynamic data */}
          {allPosts.map((post, idx) => (
            <BlogCard key={post.slug || idx} {...post} />
          ))}
        </div>
      </div>

      <style>{`
        .blog-grid-section { background: #FAFCFD; padding: 80px 20px; font-family: 'Inter', sans-serif; }
        .section-title { text-align: center; margin-bottom: 50px; font-size: 38px; color: #111; font-weight: 700; }
        .blog-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 30px; }
        
        .themed-blog-card { background: #fff; border: 1px solid ${themeColor}33; border-radius: 8px; overflow: hidden; display: flex; flex-direction: column; transition: 0.3s; }
        .themed-blog-card:hover { transform: translateY(-5px); box-shadow: 0 10px 20px rgba(0,0,0,0.05); }
        
        .card-image { width: 100%; height: 220px; object-fit: cover; }
        .card-body { padding: 25px; flex-grow: 1; display: flex; flex-direction: column; }
        
        .card-meta { font-size: 13px; color: #666; margin-bottom: 12px; }
        .meta-sep { margin: 0 5px; color: #ccc; }
        
        .card-title { font-size: 19px; margin-bottom: 15px; line-height: 1.4; }
        .title-link { color: #111; text-decoration: none; font-weight: 700; }
        .title-link:hover { color: ${themeColor}; }
        
        .card-excerpt { font-size: 15px; color: #555; line-height: 1.6; border-top: 2px solid ${themeColor}; padding-top: 15px; margin-bottom: 20px; flex-grow: 1; }
        
        .read-more-link { color: #111; font-weight: 700; text-decoration: none; font-size: 13px; display: inline-flex; align-items: center; gap: 4px; }
        .read-more-link:hover { color: ${themeColor}; }
        
        @media (max-width: 1024px) { .blog-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 768px) { .blog-grid { grid-template-columns: 1fr; } }
      `}</style>
    </section>
  );
}