import { useRef, useState, useMemo, useEffect } from 'react';
import { CheckCircle, PlayCircle, PauseCircle, Lock } from 'lucide-react';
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
  const lastTimeRef = useRef(0);

  const youtubeInfo = useMemo(() => {
    // Enhanced regex to support standard URLs, shorts, and mobile/embed variants
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=|shorts\/)([^#\&\?]*).*/;
    const match = videoUrl.match(regExp);
    if (match && match[2].length === 11) {
      return {
        isYoutube: true,
        embedUrl: `https://www.youtube.com/embed/${match[2]}?autoplay=1&controls=0&rel=0&disablekb=1&modestbranding=1`,
        id: match[2]
      };
    }
    return { isYoutube: false };
  }, [videoUrl]);

  // Attempt Autoplay for standard video
  useEffect(() => {
    if (!youtubeInfo.isYoutube && videoRef.current) {
        // We attempt to play. If it fails (due to browser policy), the user can still click  the overlay.
        videoRef.current.play().catch(() => {
            console.log("Autoplay blocked. User interaction required.");
        });
    }
  }, [youtubeInfo.isYoutube]);

  const handlePlayPause = () => {
    if (isCompleted || youtubeInfo.isYoutube) return;
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    
    // Prevent skipping forward
    if (videoRef.current.currentTime > lastTimeRef.current + 1.5) {
      videoRef.current.currentTime = lastTimeRef.current;
    } else {
      lastTimeRef.current = videoRef.current.currentTime;
    }

    const currentProgress = (videoRef.current.currentTime / videoRef.current.duration) * 100;
    setProgress(currentProgress);
  };

  const handleSeeking = () => {
    if (videoRef.current && videoRef.current.currentTime > lastTimeRef.current) {
        videoRef.current.currentTime = lastTimeRef.current;
    }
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
            className="w-full h-full border-0 pointer-events-none"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          />
          {/* Transparent overlay to block interaction with the iframe */}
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
                  <p className="text-sm font-medium">Please watch the full educational video.</p>
                  <p className="text-xs text-muted-foreground">Controls are disabled to ensure compliance with training regulations.</p>
                </div>
                <Button onClick={handleManualComplete} variant="secondary" size="sm">
                  Mark as Viewed
                </Button>
              </div>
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
        onSeeking={handleSeeking}
        onEnded={handleEnded}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onContextMenu={(e) => e.preventDefault()}
        playsInline
        onClick={handlePlayPause}
      />
      
      {/* Custom play/pause overlay */}
      {!isCompleted && (
        <div 
          className={`absolute inset-0 flex items-center justify-center bg-black/20 transition-opacity cursor-pointer ${isPlaying ? 'opacity-0 group-hover:opacity-100' : 'opacity-100'}`}
          onClick={handlePlayPause}
        >
          {isPlaying ? (
              <PauseCircle className="h-16 w-16 text-white drop-shadow-md" />
          ) : (
              <PlayCircle className="h-16 w-16 text-white drop-shadow-md" />
          )}
        </div>
      )}

      {isCompleted && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/60 pointer-events-none">
          <div className="flex flex-col items-center gap-2 text-white p-4 rounded-lg">
            <CheckCircle className="h-16 w-16 text-green-400" />
            <span className="font-semibold text-lg">Video Completed</span>
          </div>
        </div>
      )}

      {/* Manual progress bar because controls are disabled */}
      {!isCompleted && (progress > 0 || isPlaying) && (
        <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/70 to-transparent pointer-events-none">
          <div className="flex items-center gap-2">
            <Lock className="h-3 w-3 text-white/70" />
            <Progress value={progress} className="flex-1 h-1.5" />
          </div>
        </div>
      )}
    </div>
  );
}
