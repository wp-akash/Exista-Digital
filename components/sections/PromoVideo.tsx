"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function PromoVideo() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const videoWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Only run GSAP if the window is wider than 768px
    if (window.innerWidth <= 768) return;

    const ctx = gsap.context(() => {
      gsap.to(videoWrapRef.current, {
        width: "100vw",
        height: "100vh",
        borderRadius: "0px",
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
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
          position: relative;
        }

        .promo-video-wrap {
          position: relative;
          width: 72vw;
          height: 42vw;
          max-height: 93vh;
          border-radius: 20px;
          overflow: hidden;
          background: #000;
        }

        .promo-video-wrap video {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        /* MOBILE OVERRIDES (GSAP DISABLED) */
        @media (max-width: 768px) {
          .promo-section {
            height: auto;      /* Don't force full screen height */
            padding: 40px 0;   /* Add some spacing */
            display: block;    /* Standard flow */
          }

          .promo-video-wrap {
            width: 93vw;       /* Slightly smaller than screen width */
            height: 290px;     /* YOUR REQUESTED HEIGHT */
            margin: 0 auto;    /* Center horizontally */
            border-radius: 12px;
            max-height: none;  /* Remove desktop constraint */
          }
        }
      `}</style>

      <section ref={sectionRef} className="promo-section">
        <div ref={videoWrapRef} className="promo-video-wrap">
          <video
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