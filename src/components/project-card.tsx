import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ProjectVideo, type DemoVideo } from "@/components/project-video";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import { Download } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Markdown from "react-markdown";

interface Props {
  title: string;
  href?: string;
  description: string;
  dates: string;
  tags: readonly string[];
  link?: string;
  image?: string;
  video?: DemoVideo;
  links?: readonly {
    icon: React.ReactNode;
    type: string;
    href: string;
  }[];
  className?: string;
}

export function ProjectCard({
  title,
  href,
  description,
  dates,
  tags,
  link,
  image,
  video,
  links,
  className,
}: Props) {
  const videoUrl = video && new URL(video.src, DATA.url).href;
  return (
    <Card
      className={
        "flex flex-col overflow-hidden border hover:shadow-lg transition-shadow duration-300 ease-out print:overflow-visible print:shadow-none print-avoid-break"
      }
    >
      {video && <ProjectVideo video={video} title={title} />}
      {image && !video && (
        <Link href={href || "#"} className={cn("block cursor-pointer", className)}>
          <Image
            src={image}
            alt={title}
            width={500}
            height={300}
            className="h-40 w-full overflow-hidden object-cover object-top"
          />
        </Link>
      )}
      <CardHeader className="px-3 pt-2 print:px-2.5 print:pt-1.5 print:pb-0">
        <div className="space-y-1 print:space-y-0.5">
          <div className="print:flex print:items-baseline print:justify-between print:gap-2">
            <CardTitle className="mt-1 text-balance break-keep [overflow-wrap:anywhere] text-base leading-snug print:mt-0 print:text-wrap print:break-normal print:text-[13px] print:leading-snug">
              {title}
            </CardTitle>
            <time className="font-sans text-xs tabular-nums text-muted-foreground print:shrink-0 print:text-[11px] print:text-muted-foreground">
              {dates}
            </time>
          </div>
          {(link || video) && (
            <div className="hidden print:flex print:flex-wrap print:gap-x-3 print:text-[10.5px] print:leading-tight">
              {link && (
                <a href={link} className="font-sans underline">
                  {link.replace("https://", "").replace("www.", "").replace(/\/$/, "")}
                </a>
              )}
              {video && (
                <a href={videoUrl} className="underline">
                  演示视频（{video.duration}） {videoUrl}
                </a>
              )}
            </div>
          )}
          <Markdown className="prose max-w-full text-pretty font-sans text-[13px] leading-5 text-muted-foreground dark:prose-invert print:text-[11px] print:leading-[1.45] print:prose-p:my-1">
            {description}
          </Markdown>
        </div>
      </CardHeader>
      <CardContent className="flex flex-col px-3 print:px-2.5 print:pb-1.5 print:pt-0">
        {tags && tags.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1 print:mt-1">
            {tags?.map((tag) => (
              <Badge
                className="px-1 py-0 text-[10px] print:px-1.5 print:text-[9.5px]"
                variant="secondary"
                key={tag}
              >
                {tag}
              </Badge>
            ))}
          </div>
        )}
      </CardContent>
      <CardFooter className="flex-wrap gap-2 px-3 py-3 empty:pt-0 print:hidden">
        {video && (
          <a href={video.src} download className="print:hidden" aria-label={`下载 ${title} 演示视频`}>
            <Badge variant="outline" className="gap-1.5 px-2 py-1 text-[10px] hover:bg-muted">
              <Download className="size-3" />
              下载演示
            </Badge>
          </a>
        )}
        {links && links.length > 0 && (
          <div className="flex flex-row flex-wrap items-start gap-1 print:hidden">
            {links?.map((link, idx) => (
              <Link href={link?.href} key={idx} target="_blank">
                <Badge key={idx} className="flex gap-2 px-2 py-1 text-[10px]">
                  {link.icon}
                  {link.type}
                </Badge>
              </Link>
            ))}
          </div>
        )}
      </CardFooter>
    </Card>
  );
}
