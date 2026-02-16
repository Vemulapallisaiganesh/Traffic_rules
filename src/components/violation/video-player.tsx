'use client';

import { useRef, useState } from 'react';
import { CheckCircle, PlayCircle, PauseCircle } from 'lucide-react';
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
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);

  const handlePlayPause = () => {
    if (isCompleted) return;
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
    } else {
      videoRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    const currentProgress = (videoRef.current.currentTime / videoRef.current.duration) * 100;
    setProgress(currentProgress);
  };

  const handleEnded = () => {
    setIsCompleted(true);
    setProgress(100);
    onVideoComplete(moduleId);
    setIsPlaying(false);
  };

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-lg border bg-slate-900 group">
      <video
        ref={videoRef}
        src={videoUrl}
        className="w-full h-full object-cover cursor-pointer"
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
        playsInline
        onClick={handlePlayPause}
      />
      <div className="absolute inset-0 flex items-center justify-center bg-black/20 transition-opacity opacity-0 group-hover:opacity-100 pointer-events-none">
        {!isCompleted && !isPlaying && (
            <PlayCircle className="h-16 w-16 text-white" />
        )}
        {!isCompleted && isPlaying && (
            <PauseCircle className="h-16 w-16 text-white" />
        )}
        {isCompleted && (
          <div className="flex flex-col items-center gap-2 text-white bg-black/50 p-4 rounded-lg">
            <CheckCircle className="h-16 w-16 text-green-400" />
            <span className="font-semibold">Video Completed</span>
          </div>
        )}
      </div>
      {(isPlaying || progress > 0) && !isCompleted && (
        <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/50 to-transparent">
          <Progress value={progress} className="w-full h-2" />
        </div>
      )}
    </div>
  );
}
