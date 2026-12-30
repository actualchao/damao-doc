"use client";

import { Play, X } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";

export type DemoVideo = { src: string; poster: string; duration: string };

export function ProjectVideo({ video, title }: { video: DemoVideo; title: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const player = useRef<HTMLVideoElement>(null);

  return (
    <div className="print:hidden">
      <button
        type="button"
        aria-label={`播放 ${title} 演示视频，${video.duration}`}
        aria-haspopup="dialog"
        className="group relative block w-full overflow-hidden focus-visible:outline-offset-[-3px]"
        onClick={() => {
          dialog.current?.showModal();
          player.current?.play().catch(() => {/* Keep native controls available. */});
        }}
      >
        <Image
          src={video.poster}
          alt=""
          width={960}
          height={540}
          unoptimized
          className="aspect-video w-full motion-safe:transition-transform motion-safe:group-hover:scale-105"
        />
        <span className="absolute bottom-2 right-2 flex items-center gap-1.5 rounded-full bg-black/80 px-3 py-1.5 text-xs text-white">
          <Play className="size-3 fill-current" />演示视频
          <span className="tabular-nums">{video.duration}</span>
        </span>
      </button>
      <dialog
        ref={dialog}
        aria-label={title}
        className="m-auto w-[94vw] max-w-5xl overflow-hidden rounded-lg bg-black text-white backdrop:bg-black/75"
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
        onClose={() => player.current?.pause()}
      >
        <div className="flex items-center justify-between pl-4 text-sm">
          {title}
          <button className="p-3" type="button" aria-label="关闭视频" onClick={() => dialog.current?.close()}>
            <X className="size-5" />
          </button>
        </div>
        <video
          ref={player}
          controls
          playsInline
          preload="none"
          src={video.src}
          aria-label={title}
          className="aspect-video max-h-[calc(90dvh-3rem)] w-full"
        />
      </dialog>
    </div>
  );
}
