'use client';

import React, { useEffect, useState } from 'react';

export interface VideoItem {
  id: string;
  title: string;
  category: string;
  embedUrl: string;
  dateAdded: string;
}

const defaultVideos: VideoItem[] = [
  {
    id: '1',
    title: 'Strategic Leadership & Operational Excellence',
    category: 'Leadership',
    embedUrl: 'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7421054495532408832?collapsed=1',
    dateAdded: '2026-07-29',
  },
];

export default function InsightsSection() {
  const [videos, setVideos] = useState<VideoItem[]>(defaultVideos);
  const [loading, setLoading] = useState(true);
  const sliderRef = React.useRef<HTMLDivElement>(null);

  const scrollSlider = (direction: 'left' | 'right') => {
    if (sliderRef.current) {
      const scrollAmount = window.innerWidth < 768 ? 320 : 450;
      sliderRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  useEffect(() => {
    async function loadVideos() {
      try {
        const res = await fetch('/api/videos');
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data) && data.length > 0) {
            setVideos(data);
          }
        }
      } catch (err) {
        console.error('Error loading videos:', err);
      } finally {
        setLoading(false);
      }
    }
    loadVideos();
  }, []);

  // Helper to ensure URL is clean embed URL format
  const formatEmbedUrl = (url: string) => {
    if (!url) return '';
    let clean = url.trim();
    if (clean.includes('src=')) {
      const match = clean.match(/src=["']([^"']+)["']/);
      if (match && match[1]) {
        clean = match[1];
      }
    }
    
    // Automatically convert standard LinkedIn URLs to embed URLs
    if (clean.includes('linkedin.com/feed/update/')) {
      clean = clean.replace('linkedin.com/feed/update/', 'linkedin.com/embed/feed/update/');
    }
    
    clean = clean.replace(/&amp;/g, '&');
    return clean;
  };

  return (
    <section id="insights" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-8">
          <div className="reveal max-w-2xl">
            <div className="section-tag mb-6">
              <span>03 — Field Notes & Videos</span>
            </div>
            <h2 className="font-serif text-5xl lg:text-6xl font-light leading-[1.05]">
              LinkedIn Insights & <em style={{ color: 'var(--accent)' }}>Videos.</em>
            </h2>
          </div>
          <div className="reveal text-sm" style={{ color: 'var(--fg-dim)', maxWidth: '340px' }}>
            Direct thoughts, strategic briefings, and video updates shared on LinkedIn.
          </div>
        </div>

        {loading ? (
          <div className="py-12 text-center text-sm" style={{ color: 'var(--muted)' }}>
            Loading videos...
          </div>
        ) : videos.length === 0 ? (
          <div className="py-12 text-center glass rounded-2xl p-8" style={{ color: 'var(--fg-dim)' }}>
            No video posts added yet. Use <a href="/admin" className="underline text-[var(--accent)]">Admin Portal</a> to add LinkedIn videos.
          </div>
        ) : (
          <div className="relative group">
            {/* Navigation Buttons (Desktop) */}
            <button 
              onClick={() => scrollSlider('left')}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 z-10 w-12 h-12 flex items-center justify-center rounded-full glass border opacity-0 group-hover:opacity-100 transition-opacity hidden md:flex"
              style={{ borderColor: 'var(--line)' }}
              aria-label="Previous video"
            >
              <i className="fas fa-chevron-left text-sm" style={{ color: 'var(--fg)' }}></i>
            </button>
            <button 
              onClick={() => scrollSlider('right')}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 z-10 w-12 h-12 flex items-center justify-center rounded-full glass border opacity-0 group-hover:opacity-100 transition-opacity hidden md:flex"
              style={{ borderColor: 'var(--line)' }}
              aria-label="Next video"
            >
              <i className="fas fa-chevron-right text-sm" style={{ color: 'var(--fg)' }}></i>
            </button>

            {/* Slider Container */}
            <div 
              ref={sliderRef}
              className="flex gap-6 md:gap-8 overflow-x-auto snap-x snap-mandatory pb-8 pt-4 hide-scrollbar"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {videos.map((video) => {
                const src = formatEmbedUrl(video.embedUrl);

                return (
                  <div
                    key={video.id}
                    className="reveal glass rounded-2xl p-4 overflow-hidden border flex flex-col items-center flex-none w-[85vw] sm:w-[400px] md:w-[450px] snap-center shrink-0"
                    style={{ borderColor: 'var(--line)' }}
                  >
                  <div className="w-full mb-3 px-2 flex items-center justify-between">
                    <span
                      className="text-[10px] uppercase tracking-widest font-semibold px-2.5 py-1 rounded-full"
                      style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}
                    >
                      {video.category || 'Leadership'}
                    </span>
                    <span className="text-[10px]" style={{ color: 'var(--muted)' }}>
                      {video.dateAdded}
                    </span>
                  </div>

                  {video.title && (
                    <h3 className="font-serif text-lg font-normal mb-4 px-2 w-full leading-snug text-left">
                      {video.title}
                    </h3>
                  )}

                  <div className="w-full flex justify-center overflow-hidden rounded-xl bg-black/40">
                    <iframe
                      src={src}
                      height="877"
                      width="504"
                      frameBorder="0"
                      allowFullScreen
                      title={video.title || 'Embedded post'}
                      className="w-full max-w-[504px] border-0 rounded-xl"
                    ></iframe>
                  </div>
                </div>
              );
            })}
            </div>
          </div>
        )}

        <div className="reveal mt-16 text-center flex items-center justify-center gap-4">
          <a
            href="https://www.linkedin.com/in/tanvir-anjum-27b5842a9/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost px-7 py-3.5 rounded-full text-sm inline-flex items-center gap-2"
          >
            Follow on LinkedIn <i className="fab fa-linkedin-in text-xs"></i>
          </a>
          <a
            href="/admin"
            className="text-xs underline transition-colors opacity-40 hover:opacity-100"
            style={{ color: 'var(--muted)' }}
          >
            Admin Access
          </a>
        </div>
      </div>
    </section>
  );
}
