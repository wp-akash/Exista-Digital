"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function PromoVideo() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const videoWrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const section = sectionRef.current;
      const videoWrap = videoWrapRef.current;
      if (!section || !videoWrap) return;

      gsap.to(videoWrap, {
        width: "100vw",
        height: "100vh",
        borderRadius: "0px",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=100%",
          scrub: 1.2,
          pin: true,
          anticipatePin: 1,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <style>{`
        .promo-section {
          background: black;
          height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0;
          padding: 0;
        }

        .promo-video-wrap {
          position: relative;
          width: 72vw;
          height: 42vw;
          max-height: 93vh;
          border-radius: 20px;
          overflow: hidden;
          will-change: width, height, border-radius;
          background: #000;
        }

        .promo-video-wrap video {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
      `}</style>

      <section ref={sectionRef} className="promo-section">
        <div ref={videoWrapRef} className="promo-video-wrap">
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            src="https://cdn.jsdelivr.net/gh/wp-akash/Exista-Promo-Video@main/exista-digital-portfolio.mp4"
          />
        </div>
      </section>
    </>
  );
}