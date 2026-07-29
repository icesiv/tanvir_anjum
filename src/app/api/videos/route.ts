import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export interface VideoItem {
  id: string;
  title: string;
  category: string;
  embedUrl: string;
  dateAdded: string;
}

const dataFilePath = path.join(process.cwd(), 'src', 'data', 'videos.json');

function getVideos(): VideoItem[] {
  try {
    if (!fs.existsSync(dataFilePath)) {
      return [];
    }
    const fileData = fs.readFileSync(dataFilePath, 'utf8');
    return JSON.parse(fileData);
  } catch (error) {
    console.error('Error reading videos.json:', error);
    return [];
  }
}

function saveVideos(videos: VideoItem[]) {
  const dir = path.dirname(dataFilePath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(dataFilePath, JSON.stringify(videos, null, 2), 'utf8');
}

export async function GET() {
  const videos = getVideos();
  return NextResponse.json(videos);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { action, video, id, videos: newVideos } = body;

    let videos = getVideos();

    if (action === 'setAll' && Array.isArray(newVideos)) {
      videos = newVideos;
    } else if (action === 'delete' && id) {
      videos = videos.filter((v) => v.id !== id);
    } else if (video) {
      // Check if updating or adding
      const existingIndex = videos.findIndex((v) => v.id === video.id);
      if (existingIndex >= 0) {
        videos[existingIndex] = video;
      } else {
        const newItem: VideoItem = {
          id: video.id || Date.now().toString(),
          title: video.title || 'Untitled Video',
          category: video.category || 'Leadership',
          embedUrl: video.embedUrl,
          dateAdded: video.dateAdded || new Date().toISOString().split('T')[0],
        };
        videos.unshift(newItem);
      }
    }

    saveVideos(videos);
    return NextResponse.json({ success: true, videos });
  } catch (error) {
    console.error('Error handling /api/videos POST:', error);
    return NextResponse.json({ success: false, error: 'Failed to process request' }, { status: 500 });
  }
}
