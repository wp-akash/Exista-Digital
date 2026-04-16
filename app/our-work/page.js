"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { Our_Work } from "../../components/ourwork/Our_Work";
// import { Header } from "@/components/header"
// import { Footer } from "@/components/footer"
const works = [
  {
    id: 1,
    title: "Finlay – Rooted in Purity, Designed for the Future",
    category: "Brand Identity",
    src: "/our_work/01.webp",
    width: 800,
    height: 500,
  },
  {
    id: 2,
    title: "Refreshing Reach: How Sunquick Expanded Its Presence",
    category: "Campaign",
    src: "/our_work/02.webp",
    width: 400,
    height: 260,
  },
  {
    id: 3,
    title: "Nurturing Creativity: Marketing That Inspires",
    category: "Digital Marketing",
    src: "/our_work/03.webp",
    width: 400,
    height: 260,
  },
  {
    id: 4,
    title: "Rebuilding the First Impression",
    category: "Web Design",
    src: "/our_work/04.webp",
    width: 400,
    height: 260,
  },
  {
    id: 5,
    title: "Running for Confidence: Women's Run Campaign",
    category: "Campaign",
    src: "/our_work/05.png",
    width: 400,
    height: 260,
  },
  {
    id: 6,
    title: "Saving Made Fun: How IPDC Spoke Gen Z's Language",
    category: "Social Media",
    src: "/our_work/06.png",
    width: 800,
    height: 400,
  },
  {
    id: 7,
    title: "Brand Identity for a Modern Retail Experience",
    category: "Brand Identity",
    src: "/our_work/07.png",
    width: 400,
    height: 300,
  },
  {
    id: 8,
    title: "Digital Campaign: Reaching Urban Youth",
    category: "Campaign",
    src: "/our_work/08.webp",
    width: 400,
    height: 300,
  },
  {
    id: 9,
    title: "Social Media Strategy for FMCG Launch",
    category: "Social Media",
    src: "/our_work/01.webp",
    width: 400,
    height: 260,
  },
];

const columnAssignments = [
  [0, 1, 2, 8],
  [3, 4, 5],
  [6, 7],
];

export default function OurWork() {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const openLightbox = (index) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);

  const goNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev !== null ? (prev + 1) % works.length : null
    );
  }, []);

  const goPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev !== null ? (prev - 1 + works.length) % works.length : null
    );
  }, []);

  useEffect(() => {
    const handleKey = (e) => {
      if (lightboxIndex === null) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lightboxIndex, goNext, goPrev]);

  useEffect(() => {
    document.body.style.overflow = lightboxIndex !== null ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [lightboxIndex]);

  return (
    <>
    <main>
    <Our_Work/>
    <section className="work-section ">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 masonry-grid py-24">
        {columnAssignments.map((indices, colIndex) => (
          <div key={colIndex} className="masonry-col">
            {indices.map((itemIndex) => {
              const item = works[itemIndex];
              return (
                <div
                  key={item.id}
                  className="work-card"
                  onClick={() => openLightbox(itemIndex)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === "Enter" && openLightbox(itemIndex)}
                  aria-label={`Open ${item.title}`}
                >
                  <div className="card-image-wrapper">
                    <Image
                      src={item.src}
                      alt={item.title}
                      width={item.width}
                      height={item.height}
                      className="card-image"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div className="card-overlay">
                      <span className="card-category">{item.category}</span>
                    </div>
                  </div>
                  <div className="card-body">
                    <p className="card-title">{item.title}</p>
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>

      {lightboxIndex !== null && (
        <div
          className="lightbox-backdrop"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label="Image lightbox"
        >
          <div
            className="lightbox-container"
            onClick={(e) => e.stopPropagation()}
          >
            <button className="lb-btn lb-close" onClick={closeLightbox} aria-label="Close">
              ✕
            </button>
            <button className="lb-btn lb-prev" onClick={goPrev} aria-label="Previous">
              ‹
            </button>
            <button className="lb-btn lb-next" onClick={goNext} aria-label="Next">
              ›
            </button>

            <div className="lb-image-wrap">
              <Image
                src={works[lightboxIndex].src}
                alt={works[lightboxIndex].title}
                width={works[lightboxIndex].width}
                height={works[lightboxIndex].height}
                className="lb-image"
                priority
              />
            </div>

            <div className="lb-caption">
              <span className="lb-category">{works[lightboxIndex].category}</span>
              <p className="lb-title">{works[lightboxIndex].title}</p>
              <p className="lb-counter">{lightboxIndex + 1} / {works.length}</p>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .work-section { padding: 2rem 0; }

        .masonry-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 32px;
        }
        @media (max-width: 768px) {
          .masonry-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }
        @media (max-width: 480px) {
          .masonry-grid { grid-template-columns: 1fr; }
        }

        .masonry-col { display: flex; flex-direction: column; gap: 16px; }

        .work-card {
          background: #fff;
          border: 1px solid #f0f0f0;
          border-radius: 12px;
          overflow: hidden;
          cursor: pointer;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
          outline: none;
        }
        .work-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 24px rgba(0,0,0,0.08);
        }
        .work-card:focus-visible {
          box-shadow: 0 0 0 3px rgba(0,100,255,0.3);
        }

        .card-image-wrapper { position: relative; width: 100%; overflow: hidden; }
        .card-image { width: 100%; height: auto; display: block; transition: transform 0.4s ease; }
        .work-card:hover .card-image { transform: scale(1.04); }

        .card-overlay {
          position: absolute;
          inset: 0;
          background: rgba(0,0,0,0);
          display: flex;
          align-items: flex-start;
          padding: 12px;
          transition: background 0.2s ease;
        }
        .work-card:hover .card-overlay { background: rgba(0,0,0,0.15); }

        .card-category {
          background: rgba(255,255,255,0.92);
          color: #222;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          padding: 4px 10px;
          border-radius: 20px;
          opacity: 0;
          transform: translateY(-4px);
          transition: opacity 0.2s ease, transform 0.2s ease;
        }
        .work-card:hover .card-category { opacity: 1; transform: translateY(0); }

        .card-body { padding: 10px 14px 14px; }
        .card-title { margin: 0; font-size: 13.5px; font-weight: 500; color: #1a1a1a; line-height: 1.45; }

        .lightbox-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.88);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          padding: 20px;
          backdrop-filter: blur(4px);
        }

        .lightbox-container {
          position: relative;
          max-width: 900px;
          width: 100%;
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .lb-image-wrap { border-radius: 10px; overflow: hidden; line-height: 0; }
        .lb-image { width: 100%; height: auto; max-height: 75vh; object-fit: contain; display: block; }

        .lb-caption { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
        .lb-category {
          font-size: 11px; font-weight: 600; letter-spacing: 0.06em;
          text-transform: uppercase; color: rgba(255,255,255,0.5);
          border: 1px solid rgba(255,255,255,0.2);
          padding: 3px 10px; border-radius: 20px; white-space: nowrap;
        }
        .lb-title { margin: 0; font-size: 14px; color: rgba(255,255,255,0.9); flex: 1; }
        .lb-counter { margin: 0; font-size: 12px; color: rgba(255,255,255,0.4); white-space: nowrap; }

        .lb-btn {
          position: absolute;
          background: rgba(255,255,255,0.1);
          border: 1px solid rgba(255,255,255,0.15);
          color: #fff;
          cursor: pointer;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.15s;
          z-index: 10;
        }
        .lb-btn:hover { background: rgba(255,255,255,0.2); }

        .lb-close { top: -44px; right: 0; width: 36px; height: 36px; font-size: 14px; }
        .lb-prev, .lb-next { top: 50%; transform: translateY(-50%); width: 44px; height: 44px; font-size: 28px; }
        .lb-prev { left: -56px; }
        .lb-next { right: -56px; }

        @media (max-width: 640px) {
          .lb-prev { left: 8px; }
          .lb-next { right: 8px; }
        }
      `}</style>
    </section>
    </main>
    </>
  );
}