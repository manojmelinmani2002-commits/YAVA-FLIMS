import { useCallback, useEffect, useRef, useState } from 'react';
import { FPS, type BriefFormat } from '../data/studioData';
import { buildYouTubeEmbedUrl, clampTime, formatTimecode } from '../utils/studioLogic';
import { CloseIcon, MutedIcon, PauseIcon, PlayIcon, SoundIcon } from './Icons';

export interface ActiveFilmModal {
  key: string;
  name: string;
  line: string;
  ask: BriefFormat;
  durationSeconds?: number;
  portrait?: boolean;
  startTime?: number;
  poster?: string;
  videoSrc?: string;
  youtubeId?: string;
  sourceUrl?: string;
}

interface CinemaDialogProps {
  film: ActiveFilmModal | null;
  muted: boolean;
  onToggleMute: () => void;
  onClose: () => void;
  onStartProject: (format: BriefFormat) => void;
}

export function CinemaDialog({
  film,
  muted,
  onToggleMute,
  onClose,
  onStartProject,
}: CinemaDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const timeTextRef = useRef<HTMLSpanElement>(null);
  const seekRef = useRef<HTMLInputElement>(null);
  const rafRef = useRef<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const isLocalVideo = Boolean(film?.videoSrc);
  const isYouTube = Boolean(film?.youtubeId);
  const duration = film?.durationSeconds ?? 16;

  const paintTime = useCallback(
    (seconds: number) => {
      const clamped = clampTime(seconds, duration);
      if (timeTextRef.current) {
        timeTextRef.current.textContent = formatTimecode(clamped, FPS);
      }
      if (seekRef.current) {
        seekRef.current.value = String(clamped);
      }
    },
    [duration]
  );

  // Open / close native dialog
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (film) {
      if (!dialog.open) {
        dialog.showModal();
      }
      if (film.videoSrc && videoRef.current) {
        const start = clampTime(film.startTime ?? 0, duration - 0.05);
        paintTime(start);
        videoRef.current.muted = muted;
        videoRef.current.currentTime = start;
        videoRef.current.play().catch(() => {});
        setIsPlaying(true);
      }
    } else {
      videoRef.current?.pause();
      setIsPlaying(false);
      if (dialog.open) {
        dialog.close();
      }
    }
  }, [film, duration, muted, paintTime]);

  // Keep rAF timecode synced for local MP4 playback
  useEffect(() => {
    if (!isLocalVideo || !isPlaying) return;
    const tick = () => {
      const video = videoRef.current;
      if (video && !video.paused) {
        paintTime(video.currentTime);
        rafRef.current = requestAnimationFrame(tick);
      }
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [isLocalVideo, isPlaying, paintTime]);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = muted;
    }
  }, [muted]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      id="cinema"
      aria-labelledby="filmTitle"
      onClose={() => {
        videoRef.current?.pause();
        setIsPlaying(false);
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          dialogRef.current?.close();
        }
      }}
      className={`yava-dialog yava-cinema ${film?.portrait ? 'portrait' : ''}`}
    >
      {film && (
        <div className="px-6 pb-[1.4rem] max-[720px]:px-4 max-[720px]:pb-[1.2rem]">
          <div className="flex items-center justify-between h-[60px] -mr-[0.45rem]">
            <span className="inline-flex items-center gap-[1em] font-mono text-[0.8rem] uppercase tracking-[0.125em] text-[#e6e6e6]">
              <span className="slashes" aria-hidden="true" />
              <span>{isLocalVideo ? 'Studio showreel' : film.portrait ? 'Vertical reel' : 'Cinematic film'}</span>
            </span>
            <button
              type="button"
              aria-label="Close video"
              autoFocus
              onClick={() => dialogRef.current?.close()}
              className="inline-flex items-center justify-center min-w-[40px] min-h-[44px] text-white transition-colors duration-150 hover:text-[#ff2c21]"
            >
              <CloseIcon className="w-5 h-5" />
            </button>
          </div>

          <div className="relative bg-black overflow-hidden rounded-[2px]">
            {isYouTube && film.youtubeId ? (
              <iframe
                data-testid="cinema-youtube-iframe"
                src={buildYouTubeEmbedUrl(film.youtubeId, true)}
                title={film.name}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className={`block bg-black border-0 ${
                  film.portrait
                    ? 'aspect-[9/16] w-full max-h-[62dvh] max-[720px]:max-h-[calc(92dvh-218px)] mx-auto'
                    : 'w-full aspect-video'
                }`}
              />
            ) : isLocalVideo && film.videoSrc ? (
              <>
                <video
                  ref={videoRef}
                  data-testid="cinema-showreel-video"
                  playsInline
                  preload="metadata"
                  src={film.videoSrc}
                  poster={film.poster}
                  aria-label={`${film.name}, ${film.line}`}
                  onClick={togglePlay}
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  onLoadedMetadata={(e) => {
                    if (film.startTime && film.startTime > 0) {
                      e.currentTarget.currentTime = clampTime(film.startTime, duration - 0.05);
                    }
                  }}
                  className="block w-full aspect-video bg-black object-contain cursor-pointer"
                />

                <div className="absolute inset-x-0 bottom-0 flex items-center gap-3 px-3 py-2 bg-gradient-to-t from-black/85 via-black/45 to-transparent">
                  <button
                    type="button"
                    aria-label={isPlaying ? 'Pause video' : 'Play video'}
                    onClick={togglePlay}
                    className="inline-flex items-center justify-center min-w-[32px] min-h-[32px] text-white hover:text-[#ff2c21] transition-colors"
                  >
                    {isPlaying ? <PauseIcon className="w-4 h-4" /> : <PlayIcon className="w-4 h-4" />}
                  </button>

                  <span
                    ref={timeTextRef}
                    className="font-mono tabular-nums text-[0.75rem] text-white/95 whitespace-nowrap"
                  >
                    00:00:00
                  </span>

                  <input
                    ref={seekRef}
                    type="range"
                    aria-label={`Seek through ${film.name}`}
                    min={0}
                    max={duration}
                    step={1 / FPS}
                    defaultValue={film.startTime ?? 0}
                    onInput={(e) => {
                      const val = Number((e.target as HTMLInputElement).value);
                      if (videoRef.current) {
                        videoRef.current.currentTime = val;
                      }
                      paintTime(val);
                    }}
                    className="flex-1 h-1 accent-[#ff2c21] cursor-pointer"
                  />

                  <button
                    type="button"
                    aria-label={muted ? 'Unmute video' : 'Mute video'}
                    aria-pressed={muted}
                    onClick={onToggleMute}
                    className="inline-flex items-center justify-center min-w-[32px] min-h-[32px] text-white hover:text-[#ff2c21] transition-colors"
                  >
                    {muted ? <MutedIcon className="w-4 h-4" /> : <SoundIcon className="w-4 h-4" />}
                  </button>
                </div>
              </>
            ) : null}
          </div>

          <div
            className={`mt-[1.2rem] flex gap-[1.2rem] ${
              film.portrait
                ? 'flex-col items-stretch gap-[0.9rem]'
                : 'items-center justify-between max-[720px]:flex-col max-[720px]:items-start max-[720px]:gap-[1.15rem]'
            }`}
          >
            <div>
              <h3
                id="filmTitle"
                className={`font-bold leading-[1.2] tracking-[-0.042em] text-white ${
                  film.portrait ? 'text-[1.42rem]' : 'text-[clamp(1.36rem,2vw,2.4rem)]'
                }`}
              >
                {film.name}
              </h3>
              <p
                className={`mt-1 text-[#bdbdbd] leading-[1.5] ${
                  film.portrait ? 'text-[0.95rem]' : 'text-[1rem]'
                }`}
              >
                {film.line}
              </p>
            </div>

            <div className="flex items-center gap-4">
              {film.sourceUrl && (
                <a
                  href={film.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[0.9rem] text-[#bdbdbd] underline underline-offset-4 hover:text-white transition-colors whitespace-nowrap"
                >
                  Open on YouTube
                </a>
              )}
              <button
                type="button"
                onClick={() => onStartProject(film.ask)}
                className="inline-flex items-center justify-center whitespace-nowrap shrink-0 bg-[#dd2018] text-white font-bold text-[1rem] leading-[1.1] tracking-[-0.027em] min-h-[46px] px-[1.5rem] py-[0.75rem] rounded-[5px] transition-colors duration-150 hover:bg-[#ff352a] active:scale-[0.97]"
              >
                Start a project
              </button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
