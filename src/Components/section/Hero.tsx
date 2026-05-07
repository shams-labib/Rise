"use client";
import { useEffect, useRef } from "react";
import Image from "next/image"; // Next.js image component use korbo optimization padding-er jonno

const platforms = [
  "Google",
  "ChatGPT",
  "Gemini",
  "TikTok",
  "YouTube",
  "Pinterest",
  "GIPHY",
  "reddit",
  "amazon",
];

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);

  // Apnar deya image link-ta ekhane context based placeholder path path hishebe thakbe
  const backgroundImageSrc =
    "https://i.ibb.co.com/nqVHGx9m/5ad63854dd5c7250122eb164-Image-2018-04-17-at-1-08-51-PM.png";

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  }, []);

  return (
    <section className="relative min-h-screen w-full flex flex-col justify-center items-center text-center overflow-hidden bg-black text-white px-4 md:px-10">
      {/* 1. Background Image Placeholder/Fallback Class 
         Jodi video play na hoy, eta content background cover korbe z-index placement anujayi.
         Class adjustment for position absolute, fill parent, object cover optimization.
      */}
      <div className="absolute inset-0 z-0">
        <Image
          src={backgroundImageSrc}
          alt="Rise at Seven Hero Background"
          fill
          className="object-cover opacity-60" // Opacity adjustment according to site aesthetic
          priority // Load this image first for faster LCP
        />
      </div>

      {/* 2. Background Video - ensuring it stays behind but above the image relative z-index positioning for cover logic */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-50 z-10" // higher z-index placement over image fallback z-index value logic adjustment context
      >
        <source
          src="https://riseatseven.com/wp-content/uploads/2023/07/Rise-Showreel_Homepage.mp4"
          type="video/mp4"
        />
      </video>

      {/* 3. Hero Content Area - ensuring text alignment and relative position z-index higher than video layer class manipulation logic adjustment context */}
      <div className="relative z-20 w-full max-w-[1400px] flex flex-col items-center pt-32">
        {/* Award Text, Title, etc same as before */}
        <div className="text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] mb-8 opacity-80">
          🏆 #1 MOST RECOMMENDED CONTENT MARKETING AGENCY
        </div>

        <h1 className="text-[14vw] md:text-[9vw] font-black leading-[0.85] uppercase tracking-tighter mb-10">
          <span className="block">We Create</span>
          <span className="flex items-center justify-center gap-4">
            <span>Category</span>
            {/* ... same Emoji video as before ... */}
            <div className="w-[1.2em] h-[1.2em] relative overflow-hidden rounded-xl border-2 border-white/30">
              <video
                autoPlay
                loop
                muted
                playsInline
                className="absolute inset-0 w-full h-full object-cover"
              >
                <source
                  src="https://riseatseven.com/wp-content/uploads/2023/12/Emirates-Square_Emoji.mp4"
                  type="video/mp4"
                />
              </video>
            </div>
            <span>Leaders</span>
          </span>
        </h1>

        <p className="text-xs md:text-lg font-bold uppercase mb-20 tracking-widest opacity-90">
          on every searchable platform
        </p>

        {/* ... same Platforms Flex Wrap gap fix logic adjustment context as before ... */}
        <div className="flex flex-wrap justify-center gap-x-12 gap-y-8 max-w-4xl opacity-60">
          {platforms.map((p) => (
            <span
              key={p}
              className="text-[10px] md:text-sm font-black uppercase tracking-widest hover:opacity-100 cursor-default transition-opacity"
            >
              {p}
            </span>
          ))}
        </div>
      </div>

      {/* ... same Responsive Bottom Info as before ... */}
      <div className="absolute bottom-10 left-12 hidden lg:block text-[10px] font-bold uppercase opacity-40 max-w-[220px] text-left tracking-wider leading-tight">
        Organic media planners creating, distributing & optimising search-first
        content
      </div>
      <div className="absolute bottom-10 right-12 hidden lg:block text-[10px] font-bold uppercase opacity-40 text-right tracking-wider">
        4 Global Offices serving UK, USA & EU
      </div>
    </section>
  );
}
