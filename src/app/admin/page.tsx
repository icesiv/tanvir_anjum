'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import type { VideoItem } from '@/components/InsightsSection';

const DEFAULT_PIN = '1234';

export default function AdminPage() {
  const [pinInput, setPinInput] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pinError, setPinError] = useState('');

  const [videos, setVideos] = useState<VideoItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  // Form states
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Leadership');
  const [rawInput, setRawInput] = useState('');

  const fetchVideos = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/videos');
      if (res.ok) {
        const data = await res.json();
        setVideos(data);
      }
    } catch (err) {
      console.error('Error fetching videos:', err);
    } finally {
      setLoading(false);
    }
  };

  // Check auth session
  useEffect(() => {
    const savedAuth = sessionStorage.getItem('admin_authenticated');
    if (savedAuth === 'true') {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIsAuthenticated(true);
    }
  }, []);

  // Fetch videos when authenticated
  useEffect(() => {
    if (isAuthenticated) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      fetchVideos();
    }
  }, [isAuthenticated]);

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() === DEFAULT_PIN) {
      setIsAuthenticated(true);
      sessionStorage.setItem('admin_authenticated', 'true');
      setPinError('');
    } else {
      setPinError('Invalid PIN code. Please try again.');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('admin_authenticated');
    setPinInput('');
  };

  // Extract clean iframe SRC if user pastes full iframe HTML or URL
  const extractEmbedUrl = (input: string) => {
    if (!input) return '';
    let clean = input.trim();
    if (clean.includes('src=')) {
      const match = clean.match(/src=["']([^"']+)["']/);
      if (match && match[1]) {
        clean = match[1];
      }
    }
    clean = clean.replace(/&amp;/g, '&');
    return clean;
  };

  const handleSaveVideo = async (e: React.FormEvent) => {
    e.preventDefault();
    const embedUrl = extractEmbedUrl(rawInput);

    if (!embedUrl) {
      setMessage({ text: 'Please enter a valid LinkedIn embed URL or iframe code.', type: 'error' });
      return;
    }

    const videoItem: VideoItem = {
      // eslint-disable-next-line react-hooks/purity
      id: editingId || Date.now().toString(),
      title: title || 'Untitled LinkedIn Video',
      category: category || 'Leadership',
      embedUrl: embedUrl,
      dateAdded: new Date().toISOString().split('T')[0],
    };

    try {
      const res = await fetch('/api/videos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ video: videoItem }),
      });

      if (res.ok) {
        const data = await res.json();
        if (data.videos) {
          setVideos(data.videos);
        }
        setMessage({
          text: editingId ? 'Video updated successfully!' : 'New video added successfully!',
          type: 'success',
        });
        resetForm();
      } else {
        setMessage({ text: 'Failed to save video.', type: 'error' });
      }
    } catch (err) {
      console.error('Error saving video:', err);
      setMessage({ text: 'Error communicating with server.', type: 'error' });
    }
  };

  const handleEdit = (video: VideoItem) => {
    setEditingId(video.id);
    setTitle(video.title);
    setCategory(video.category);
    setRawInput(video.embedUrl);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this video?')) return;

    try {
      const res = await fetch('/api/videos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'delete', id }),
      });

      if (res.ok) {
        const data = await res.json();
        if (data.videos) {
          setVideos(data.videos);
        } else {
          setVideos((prev) => prev.filter((v) => v.id !== id));
        }
        setMessage({ text: 'Video deleted successfully!', type: 'success' });
      }
    } catch (err) {
      console.error('Error deleting video:', err);
    }
  };

  const resetForm = () => {
    setEditingId(null);
    setTitle('');
    setCategory('Leadership');
    setRawInput('');
  };

  // PIN CODE ENTRY VIEW
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6 py-20 relative bg-[#0c0b09]">
        <div className="hero-mesh"></div>
        <div className="relative z-10 w-full max-w-md glass rounded-3xl p-8 lg:p-10 border border-[var(--line)] shadow-2xl">
          <div className="text-center mb-8">
            <div
              className="w-12 h-12 rounded-full mx-auto mb-4 flex items-center justify-center font-serif text-xl font-medium"
              style={{ background: 'var(--accent)', color: 'var(--bg)' }}
            >
              T
            </div>
            <h1 className="font-serif text-3xl font-light mb-2">Admin Security Gate</h1>
            <p className="text-xs" style={{ color: 'var(--fg-dim)' }}>
              Enter PIN code to access video management portal.
            </p>
          </div>

          <form onSubmit={handlePinSubmit} className="space-y-5">
            <div>
              <label className="block text-xs uppercase tracking-widest mb-2" style={{ color: 'var(--muted)' }}>
                PIN Code
              </label>
              <input
                type="password"
                maxLength={6}
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                placeholder="Enter PIN (Default: 1234)"
                className="w-full px-4 py-3 rounded-xl bg-black/50 border border-[var(--line-strong)] text-center text-xl tracking-widest text-[var(--fg)] focus:outline-none focus:border-[var(--accent)] transition-colors"
                autoFocus
              />
              {pinError && <p className="text-xs text-red-400 mt-2 text-center">{pinError}</p>}
            </div>

            <button
              type="submit"
              className="btn-primary w-full py-3.5 rounded-full text-sm font-semibold cursor-pointer"
            >
              Unlock Dashboard
            </button>
          </form>

          <div className="mt-8 text-center">
            <Link href="/" className="text-xs text-[var(--muted)] hover:text-[var(--accent)] transition-colors">
              ← Return to Main Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // AUTHENTICATED DASHBOARD VIEW
  return (
    <div className="min-h-screen py-16 px-6 lg:px-10 bg-[#0c0b09] text-[var(--fg)] relative">
      <div className="hero-mesh opacity-30"></div>
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-8 mb-10 border-b border-[var(--line)] gap-4">
          <div>
            <div className="section-tag mb-2">
              <span>Admin Management</span>
            </div>
            <h1 className="font-serif text-3xl lg:text-4xl font-light">LinkedIn Video Portal</h1>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/" className="btn-ghost px-5 py-2.5 rounded-full text-xs">
              View Website
            </Link>
            <button
              onClick={handleLogout}
              className="px-5 py-2.5 rounded-full text-xs bg-red-950/40 text-red-300 border border-red-800/40 hover:bg-red-900/50 transition-colors cursor-pointer"
            >
              Lock Admin
            </button>
          </div>
        </div>

        {message && (
          <div
            className={`p-4 rounded-xl mb-8 border text-sm flex items-center justify-between ${
              message.type === 'success'
                ? 'bg-emerald-950/40 border-emerald-800/40 text-emerald-300'
                : 'bg-red-950/40 border-red-800/40 text-red-300'
            }`}
          >
            <span>{message.text}</span>
            <button onClick={() => setMessage(null)} className="text-xs underline opacity-80 hover:opacity-100">
              Dismiss
            </button>
          </div>
        )}

        <div className="grid lg:grid-cols-12 gap-10">
          {/* Left Column: Form */}
          <div className="lg:col-span-5">
            <div className="glass rounded-2xl p-7 border border-[var(--line)] sticky top-8">
              <h2 className="font-serif text-2xl font-light mb-6 flex items-center justify-between">
                <span>{editingId ? 'Edit Video Post' : 'Add New LinkedIn Video'}</span>
                {editingId && (
                  <button
                    onClick={resetForm}
                    className="text-xs text-[var(--accent)] underline cursor-pointer"
                  >
                    Cancel Edit
                  </button>
                )}
              </h2>

              <form onSubmit={handleSaveVideo} className="space-y-5">
                <div>
                  <label className="block text-xs uppercase tracking-wider mb-2" style={{ color: 'var(--muted)' }}>
                    Title / Topic
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Strategic Leadership & Vision"
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-[var(--line-strong)] text-sm text-[var(--fg)] focus:outline-none focus:border-[var(--accent)]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider mb-2" style={{ color: 'var(--muted)' }}>
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-[var(--line-strong)] text-sm text-[var(--fg)] focus:outline-none focus:border-[var(--accent)]"
                  >
                    <option value="Leadership">Leadership</option>
                    <option value="Strategy">Strategy</option>
                    <option value="Business">Business</option>
                    <option value="Productivity">Productivity</option>
                    <option value="Growth">Personal Growth</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider mb-2" style={{ color: 'var(--muted)' }}>
                    LinkedIn Embed Code or URL
                  </label>
                  <textarea
                    rows={4}
                    value={rawInput}
                    onChange={(e) => setRawInput(e.target.value)}
                    placeholder={`Paste LinkedIn iframe HTML code, e.g.:\n<iframe src="https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7421054495532408832?collapsed=1" height="877" width="504" frameborder="0"></iframe>`}
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-[var(--line-strong)] text-xs font-mono text-[var(--fg)] focus:outline-none focus:border-[var(--accent)]"
                    required
                  />
                  <p className="text-[10px] mt-1.5" style={{ color: 'var(--muted)' }}>
                    Tip: Paste the full <code>&lt;iframe&gt;</code> embed code provided by LinkedIn, or the direct embed URL.
                  </p>
                </div>

                <button
                  type="submit"
                  className="btn-primary w-full py-3 rounded-full text-sm font-semibold cursor-pointer"
                >
                  {editingId ? 'Update Video' : 'Add Video to Site'}
                </button>
              </form>
            </div>
          </div>

          {/* Right Column: Manage List */}
          <div className="lg:col-span-7">
            <h2 className="font-serif text-2xl font-light mb-6 flex items-center justify-between">
              <span>Active Videos ({videos.length})</span>
              <button
                onClick={fetchVideos}
                className="text-xs text-[var(--fg-dim)] hover:text-[var(--accent)] flex items-center gap-1 cursor-pointer"
              >
                <i className="fas fa-rotate text-[10px]"></i> Refresh
              </button>
            </h2>

            {loading ? (
              <div className="py-12 text-center text-sm" style={{ color: 'var(--muted)' }}>
                Loading videos...
              </div>
            ) : videos.length === 0 ? (
              <div className="glass rounded-2xl p-8 text-center text-sm" style={{ color: 'var(--fg-dim)' }}>
                No videos available. Use the form on the left to add your first LinkedIn video!
              </div>
            ) : (
              <div className="space-y-6">
                {videos.map((video) => (
                  <div
                    key={video.id}
                    className="glass rounded-2xl p-6 border border-[var(--line)] flex flex-col md:flex-row gap-6 items-start justify-between"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span
                          className="text-[10px] uppercase tracking-widest px-2.5 py-0.5 rounded-full font-semibold"
                          style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}
                        >
                          {video.category}
                        </span>
                        <span className="text-[10px]" style={{ color: 'var(--muted)' }}>
                          {video.dateAdded}
                        </span>
                      </div>
                      <h3 className="font-serif text-xl font-normal mb-3">{video.title}</h3>
                      <div className="text-[11px] font-mono p-2 rounded bg-black/40 border border-[var(--line)] break-all max-h-16 overflow-hidden text-ellipsis" style={{ color: 'var(--muted)' }}>
                        {video.embedUrl}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 w-full md:w-auto justify-end">
                      <button
                        onClick={() => handleEdit(video)}
                        className="px-4 py-2 rounded-xl text-xs bg-amber-950/40 text-amber-300 border border-amber-800/40 hover:bg-amber-900/50 transition-colors cursor-pointer"
                      >
                        <i className="fas fa-pen text-[10px] mr-1"></i> Edit
                      </button>
                      <button
                        onClick={() => handleDelete(video.id)}
                        className="px-4 py-2 rounded-xl text-xs bg-red-950/40 text-red-300 border border-red-800/40 hover:bg-red-900/50 transition-colors cursor-pointer"
                      >
                        <i className="fas fa-trash text-[10px] mr-1"></i> Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
