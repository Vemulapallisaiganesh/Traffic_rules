'use client';

import { useRef, useState, useMemo } from 'react';
import { CheckCircle, PlayCircle, PauseCircle, ExternalLink } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';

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

  const youtubeInfo = useMemo(() => {
    // Enhanced regex to support standard URLs, shorts, and mobile/embed variants
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=|shorts\/)([^#\&\?]*).*/;
    const match = videoUrl.match(regExp);
    if (match && match[2].length === 11) {
      return {
        isYoutube: true,
        embedUrl: `https://www.youtube.com/embed/${match[2]}?autoplay=0&rel=0`,
        id: match[2]
      };
    }
    return { isYoutube: false };
  }, [videoUrl]);

  const handlePlayPause = () => {
    if (isCompleted || youtubeInfo.isYoutube) return;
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

  const handleManualComplete = () => {
    setIsCompleted(true);
    setProgress(100);
    onVideoComplete(moduleId);
  };

  if (youtubeInfo.isYoutube) {
    return (
      <div className="space-y-4">
        <div className="relative aspect-video w-full overflow-hidden rounded-lg border bg-slate-900 shadow-sm">
          <iframe
            src={youtubeInfo.embedUrl}
            className="w-full h-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
          {isCompleted && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/60 pointer-events-none">
              <div className="flex flex-col items-center gap-2 text-white p-4 rounded-lg">
                <CheckCircle className="h-16 w-16 text-green-400" />
                <span className="font-semibold text-lg">Module Completed</span>
              </div>
            </div>
          )}
        </div>
        {!isCompleted && (
           <div className="flex flex-col gap-2 p-4 border rounded-lg bg-muted/30">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium">Please watch the full educational video.</p>
                <Button onClick={handleManualComplete} variant="secondary" size="sm">
                  Mark as Viewed
                </Button>
              </div>
              <p className="text-xs text-muted-foreground flex items-center gap-1">
                <ExternalLink className="h-3 w-3" />
                Viewed content will unlock the associated quiz.
              </p>
           </div>
        )}
      </div>
    );
  }

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-lg border bg-slate-900 group shadow-sm">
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
            <PlayCircle className="h-16 w-16 text-white drop-shadow-md" />
        )}
        {!isCompleted && isPlaying && (
            <PauseCircle className="h-16 w-16 text-white drop-shadow-md" />
        )}
        {isCompleted && (
          <div className="flex flex-col items-center gap-2 text-white bg-black/60 p-4 rounded-lg">
            <CheckCircle className="h-16 w-16 text-green-400" />
            <span className="font-semibold text-lg">Video Completed</span>
          </div>
        )}
      </div>
      {(isPlaying || progress > 0) && !isCompleted && (
        <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/70 to-transparent">
          <Progress value={progress} className="w-full h-1.5" />
        </div>
      )}
    </div>
  );
}