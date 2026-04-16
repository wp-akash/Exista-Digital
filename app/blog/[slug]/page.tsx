import React from "react";
import Link from "next/link";
// import { Header } from "@/components/header";
// import { Footer } from "@/components/footer";

// Notice the 'async' keyword added here
export default async function SingleBlogPage({ params }: { params: Promise<{ slug: string }> }) {
  // 1. You must await the params in Next.js 15+
  const resolvedParams = await params;
  const slug = resolvedParams.slug;

  const themeColor = "#0044cc";

  // 2. Now slug exists, so replace() will work
  const cleanTitle = slug ? slug.replace(/-/g, ' ') : "Blog Post";

  return (
    <>
    {/* <Header/> */}
    <article className="single-blog-wrapper">
      <div className="container">
        <header className="post-header">
          <Link href="/blog" className="back-btn">← Back to Insights</Link>
          <div className="category-tag">Digital Marketing</div>
          <h1 className="main-title" style={{ textTransform: 'capitalize' }}>{cleanTitle}</h1>
          <div className="post-meta">Published by Md Saiful Islam • Dec 30, 2025</div>
        </header>

        <div className="main-featured-image">
          <img src={`https://picsum.photos/seed/${slug}/1200/600`} alt="Post Cover" />
        </div>

        <div className="post-body">
          <p className="dropcap">
            In the modern digital landscape, the process of marketing requires precision. 
            When looking at <strong>{cleanTitle}</strong>, we see a shift in consumer behavior.
          </p>
          <h2>The Strategic Approach</h2>
          <p>
            This dynamic page is currently displaying data for the post identified as: <em>{slug}</em>.
          </p>
        </div>
      </div>

      <style>{`
        .single-blog-wrapper { background: #FAFCFD; min-height: 100vh; padding: 60px 20px; font-family: 'Inter', sans-serif; }
        .container { max-width: 800px; margin: 0 auto; }
        .back-btn { color: ${themeColor}; text-decoration: none; font-weight: 600; font-size: 14px; }
        .category-tag { margin-top: 20px; color: ${themeColor}; font-weight: 800; text-transform: uppercase; font-size: 12px; letter-spacing: 1px; }
        .main-title { font-size: 42px; line-height: 1.2; color: #111; margin: 15px 0; }
        .post-meta { color: #888; font-size: 14px; margin-bottom: 40px; border-bottom: 1px solid #eee; padding-bottom: 20px; }
        .main-featured-image { width: 100%; border-radius: 12px; overflow: hidden; margin-bottom: 40px; }
        .main-featured-image img { width: 100%; height: auto; display: block; }
        .post-body { line-height: 1.8; color: #333; font-size: 18px; }
        .post-body h2 { color: #111; margin-top: 40px; border-left: 4px solid ${themeColor}; padding-left: 15px; }
      `}</style>
    </article>
    {/* <Footer/> */}
    </>
  );
}