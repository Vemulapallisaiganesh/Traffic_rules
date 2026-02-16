'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { CheckCircle, PlayCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';

interface VideoPlayerProps {
  videoUrl: string;
  moduleId: string;
  onVideoComplete: (moduleId: string) => void;
}

export function VideoPlayer({
  videoUrl,
  moduleId,
  onVideoComplete,
}: VideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [watchProgress, setWatchProgress] = useState(0);

  // Effect to run the timer
  useEffect(() => {
    if (!isPlaying) {
      return;
    }

    const interval = setInterval(() => {
      setWatchProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 5;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isPlaying]);

  // Effect to handle completion
  useEffect(() => {
    if (watchProgress >= 100) {
      onVideoComplete(moduleId);
      setIsPlaying(false);
    }
  }, [watchProgress, onVideoComplete, moduleId]);

  const isCompleted = watchProgress >= 100;

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-lg border bg-slate-900">
      <Image
        src={videoUrl}
        alt="Video thumbnail"
        layout="fill"
        objectFit="cover"
        className="transition-opacity duration-300"
        data-ai-hint="video thumbnail"
      />
      <div className="absolute inset-0 flex items-center justify-center bg-black/40">
        {!isPlaying && !isCompleted && (
          <Button
            variant="ghost"
            size="icon"
            className="h-20 w-20 text-white hover:bg-white/20 hover:text-white"
            onClick={() => setIsPlaying(true)}
          >
            <PlayCircle className="h-16 w-16" />
          </Button>
        )}
        {isCompleted && (
          <div className="flex flex-col items-center gap-2 text-white">
            <CheckCircle className="h-16 w-16 text-green-400" />
            <span className="font-semibold">Video Completed</span>
          </div>
        )}
      </div>
      {(isPlaying || isCompleted) && (
        <div className="absolute bottom-4 left-4 right-4">
          <Progress value={watchProgress} className="w-full" />
        </div>
      )}
    </div>
  );
}
