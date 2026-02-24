'use client';

import { useRef, useState, useMemo, useEffect, useCallback } from 'react';
import { CheckCircle, Play, Pause, Lock, RefreshCw, Volume2, VolumeX, AlertCircle } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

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
  const [loadError, setLoadError] = useState<string | null>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [isStalled, setIsStalled] = useState(false);
  const [errorCount, setErrorCount] = useState(0);
  const lastTimeRef = useRef(0);

  const youtubeInfo = useMemo(() => {
    if (!videoUrl) return { isYoutube: false };
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=|shorts\/)([^#\&\?]*).*/;
    const match = videoUrl.match(regExp);
    if (match && match[2].length === 11) {
      return {
        isYoutube: true,
        embedUrl: `https://www.youtube.com/embed/${match[2]}?autoplay=1&controls=0&rel=0&disablekb=1&modestbranding=1&iv_load_policy=3&mute=1`,
        id: match[2]
      };
    }
    return { isYoutube: false };
  }, [videoUrl]);

  useEffect(() => {
    // Reset state when module changes
    setIsCompleted(false);
    setProgress(0);
    lastTimeRef.current = 0;
    setLoadError(null);
    setIsPlaying(false);
    setIsMuted(true);
    setIsStalled(false);
    setErrorCount(0);

    // Force load for non-youtube videos
    if (!youtubeInfo.isYoutube && videoRef.current) {
      videoRef.current.load();
    }
  }, [videoUrl, moduleId, youtubeInfo.isYoutube]);

  const togglePlay = useCallback(() => {
    if (isCompleted || youtubeInfo.isYoutube || loadError) return;
    if (!videoRef.current) return;
    
    if (videoRef.current.paused) {
      videoRef.current.play().catch((err) => {
          // Browsers often require interaction for unmuted playback
          if (videoRef.current) {
            videoRef.current.muted = true;
            setIsMuted(true);
            videoRef.current.play().catch(() => {});
          }
      });
    } else {
      videoRef.current.pause();
    }
  }, [isCompleted, youtubeInfo.isYoutube, loadError]);

  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    
    // STRICT: Prevent skipping forward
    if (videoRef.current.currentTime > lastTimeRef.current + 1.5) {
      videoRef.current.currentTime = lastTimeRef.current;
    } else {
      lastTimeRef.current = videoRef.current.currentTime;
    }

    const currentProgress = (videoRef.current.currentTime / videoRef.current.duration) * 100;
    setProgress(currentProgress || 0);
  };

  const handleEnded = () => {
    setIsCompleted(true);
    setProgress(100);
    onVideoComplete(moduleId);
    setIsPlaying(false);
  };

  const handleVideoError = (e: any) => {
    setErrorCount(prev => prev + 1);
    setLoadError("The video could not be loaded. Please ensure you have a stable connection. If the issue persists, the source might be temporarily unavailable.");
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (videoRef.current) {
      const newMuted = !videoRef.current.muted;
      videoRef.current.muted = newMuted;
      setIsMuted(newMuted);
    }
  };

  const handleRetry = () => {
    setLoadError(null);
    if (videoRef.current) {
      videoRef.current.load();
    }
  };

  const handleManualComplete = () => {
    handleEnded();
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
                  <p className="text-sm font-medium">Mandatory Training Video (YouTube)</p>
                  <p className="text-xs text-muted-foreground">Automatic viewing required for compliance.</p>
                </div>
                <Button 
                  onClick={handleManualComplete}
                  variant="default"
                  size="sm"
                >
                  Mark as Viewed
                </Button>
              </div>
           </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {loadError ? (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Video Loading Error</AlertTitle>
          <AlertDescription className="space-y-4">
            <p>{loadError}</p>
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" size="sm" onClick={handleRetry} className="flex items-center gap-2">
                <RefreshCw className="h-3 w-3" />
                Retry Loading
              </Button>
              {errorCount >= 1 && (
                 <Button variant="default" size="sm" onClick={handleManualComplete}>
                   Mark as Viewed (Manual Fallback)
                 </Button>
              )}
            </div>
            <p className="text-[10px] opacity-70 italic">If the video fails to load, you may use the manual fallback to continue your training.</p>
          </AlertDescription>
        </Alert>
      ) : (
        <div className="relative aspect-video w-full overflow-hidden rounded-lg border bg-black group shadow-lg">
          <video
            ref={videoRef}
            key={videoUrl}
            className="h-full w-full object-contain cursor-pointer"
            onTimeUpdate={handleTimeUpdate}
            onEnded={handleEnded}
            onPlay={() => { setIsPlaying(true); setIsStalled(false); }}
            onPause={() => setIsPlaying(false)}
            onStalled={() => setIsStalled(true)}
            onWaiting={() => setIsStalled(true)}
            onCanPlay={() => setIsStalled(false)}
            onError={handleVideoError}
            onContextMenu={(e) => e.preventDefault()}
            crossOrigin="anonymous"
            playsInline
            autoPlay
            muted={isMuted}
            onClick={togglePlay}
            preload="auto"
          >
            <source src={videoUrl} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          
          {!isCompleted && (
            <div 
              className={cn(
                "absolute inset-0 flex items-center justify-center bg-black/10 transition-opacity cursor-pointer",
                isPlaying ? "opacity-0 group-hover:opacity-100" : "opacity-100"
              )}
              onClick={togglePlay}
            >
              {isStalled ? (
                <RefreshCw className="h-14 w-14 text-white animate-spin opacity-70" />
              ) : isPlaying ? (
                  <Pause className="h-14 w-14 text-white drop-shadow-md" />
              ) : (
                  <Play className="h-14 w-14 text-white drop-shadow-md" />
              )}
            </div>
          )}

          {!isCompleted && (
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-4 right-4 h-10 w-10 bg-black/40 text-white hover:bg-black/60 rounded-full"
              onClick={toggleMute}
            >
              {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
            </Button>
          )}

          {isCompleted && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/60 pointer-events-none">
              <div className="flex flex-col items-center gap-2 text-white p-4 rounded-lg">
                <CheckCircle className="h-16 w-16 text-green-400" />
                <span className="font-semibold text-lg">Training Completed</span>
              </div>
            </div>
          )}

          {!isCompleted && (
            <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/80 to-transparent pointer-events-none">
              <div className="flex flex-col gap-1 px-2">
                <div className="flex items-center justify-between text-[10px] text-white/70">
                   <div className="flex items-center gap-1">
                      <Lock className="h-2 w-2" />
                      <span>SECURE TRAINING MODE</span>
                   </div>
                   <span>{Math.round(progress)}%</span>
                </div>
                <Progress value={progress} className="h-1.5" />
              </div>
            </div>
          )}
        </div>
      )}
      {!isCompleted && !loadError && (
        <p className="text-xs text-muted-foreground text-center">
          Playback controls are restricted to ensure full compliance with mandatory safety training.
        </p>
      )}
    </div>
  );
}
