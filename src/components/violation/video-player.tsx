'use client';

import { useRef, useState, useMemo, useEffect } from 'react';
import { CheckCircle, Play, Pause, Lock } from 'lucide-react';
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
  const lastTimeRef = useRef(0);

  const youtubeInfo = useMemo(() => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=|shorts\/)([^#\&\?]*).*/;
    const match = videoUrl.match(regExp);
    if (match && match[2].length === 11) {
      return {
        isYoutube: true,
        embedUrl: `https://www.youtube.com/embed/${match[2]}?autoplay=1&controls=0&rel=0&disablekb=1&modestbranding=1&iv_load_policy=3`,
        id: match[2]
      };
    }
    return { isYoutube: false };
  }, [videoUrl]);

  // Autoplay attempt for standard video
  useEffect(() => {
    if (!youtubeInfo.isYoutube && videoRef.current) {
        // We attempt to play unmuted as per "remove mute button" request.
        // If the browser blocks it, the user will see the play overlay.
        videoRef.current.play().catch(() => {
            console.log("Autoplay blocked. User interaction required.");
            setIsPlaying(false);
        });
    }
  }, [youtubeInfo.isYoutube, videoUrl]);

  const togglePlay = () => {
    if (isCompleted || youtubeInfo.isYoutube) return;
    if (!videoRef.current) return;
    
    if (videoRef.current.paused) {
      videoRef.current.play().catch(console.error);
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    
    // Prevent skipping forward
    if (videoRef.current.currentTime > lastTimeRef.current + 1.2) {
      videoRef.current.currentTime = lastTimeRef.current;
    } else {
      lastTimeRef.current = videoRef.current.currentTime;
    }

    const currentProgress = (videoRef.current.currentTime / videoRef.current.duration) * 100;
    setProgress(currentProgress);
  };

  const handleEnded = () => {
    setIsCompleted(true);
    setProgress(100);
    onVideoComplete(moduleId);
    setIsPlaying(false);
  };

  // For YouTube, we simulate completion after a set duration since we can't track API events easily without a library
  // In a real app, you'd use the YouTube IFrame API.
  const handleManualCompleteForYoutube = () => {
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
            className="w-full h-full border-0 pointer-events-none"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          />
          <div className="absolute inset-0 bg-transparent" />
          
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
                <div>
                  <p className="text-sm font-medium">Mandatory Training Video</p>
                  <p className="text-xs text-muted-foreground">Controls are disabled to ensure compliance with road safety training.</p>
                </div>
                <button 
                  onClick={handleManualCompleteForYoutube}
                  className="px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm font-medium shadow-sm hover:bg-primary/90 transition-colors"
                >
                  Mark as Viewed
                </button>
              </div>
           </div>
        )}
      </div>
    );
  }

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-lg border bg-slate-950 group shadow-lg">
      <video
        ref={videoRef}
        src={videoUrl}
        className="h-full w-full object-contain cursor-pointer"
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onContextMenu={(e) => e.preventDefault()}
        playsInline
        autoPlay
        onClick={togglePlay}
      />
      
      {/* Custom play/pause overlay */}
      {!isCompleted && (
        <div 
          className={`absolute inset-0 flex items-center justify-center bg-black/20 transition-opacity cursor-pointer ${isPlaying ? 'opacity-0 group-hover:opacity-100' : 'opacity-100'}`}
          onClick={togglePlay}
        >
          {isPlaying ? (
              <Pause className="h-14 w-14 text-white drop-shadow-md" />
          ) : (
              <Play className="h-14 w-14 text-white drop-shadow-md" />
          )}
        </div>
      )}

      {isCompleted && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/60 pointer-events-none">
          <div className="flex flex-col items-center gap-2 text-white p-4 rounded-lg">
            <CheckCircle className="h-16 w-16 text-green-400" />
            <span className="font-semibold text-lg">Training Completed</span>
          </div>
        </div>
      )}

      {/* Locked progress bar */}
      {!isCompleted && (
        <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/80 to-transparent pointer-events-none">
          <div className="flex items-center gap-2 px-2">
            <Lock className="h-3 w-3 text-white/70" />
            <Progress value={progress} className="flex-1 h-1.5" />
          </div>
        </div>
      )}
    </div>
  );
}
