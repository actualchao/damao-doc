import BlurFade from "@/components/magicui/blur-fade";
import { HackathonCard } from "@/components/hackathon-card";
import BlurFadeText from "@/components/magicui/blur-fade-text";
import { ProjectCard } from "@/components/project-card";
import { ProjectGrid } from "@/components/project-grid";
import { ResumeCard } from "@/components/resume-card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import { DownloadIcon } from "lucide-react";
import Markdown from "react-markdown";

const BLUR_FADE_DELAY = 0.04;

export default function Page() {
  return (
    <main className="flex flex-col min-h-[100dvh] space-y-10 print:block print:min-h-0 print:space-y-3">
      <section id="hero" className="print-avoid-break">
        <div className="mx-auto w-full max-w-2xl space-y-8 print:max-w-none print:space-y-2">
          <div className="gap-2 flex justify-between">
            <div className="flex-col flex flex-1 space-y-1.5">
              <BlurFadeText
                delay={BLUR_FADE_DELAY}
                className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none"
                yOffset={8}
                text={`Hi，我是${DATA.name.split(" ")[0]}`}
              />
              <br />
              <BlurFadeText
                className="max-w-[600px] md:text-xl"
                delay={BLUR_FADE_DELAY}
                text={DATA.description}
              />
              <br />
              <BlurFadeText
                className="max-w-[600px] md:text-xl"
                delay={BLUR_FADE_DELAY}
                text={`📱:${DATA.contact.tel}`}
              />
              <BlurFade delay={BLUR_FADE_DELAY * 2} className="pt-2 print:hidden">
                <a
                  href="/resume.pdf"
                  download={`${DATA.name}-简历.pdf`}
                  className={cn(
                    buttonVariants({ variant: "outline", size: "sm" }),
                    "gap-1.5"
                  )}
                >
                  <DownloadIcon className="size-3.5" />
                  下载简历 PDF
                </a>
              </BlurFade>
            </div>
            <BlurFade delay={BLUR_FADE_DELAY}>
              <Avatar className="size-28 border">
                <AvatarImage alt={DATA.name} src={DATA.avatarUrl} />
                <AvatarFallback>{DATA.initials}</AvatarFallback>
              </Avatar>
            </BlurFade>
          </div>
        </div>
      </section>
      <section id="about" className="print-avoid-break">
        <BlurFade delay={BLUR_FADE_DELAY * 3}>
          <h2 className="text-xl font-bold">关于</h2>
        </BlurFade>
        <BlurFade delay={BLUR_FADE_DELAY * 4}>
          <Markdown className="prose max-w-full text-pretty font-sans text-sm text-muted-foreground dark:prose-invert">
            {DATA.summary}
          </Markdown>
        </BlurFade>
      </section>
      <section id="work">
        <div className="flex min-h-0 flex-col gap-y-3 print:block print:space-y-3">
          <BlurFade delay={BLUR_FADE_DELAY * 5}>
            <h2 className="text-xl font-bold">工作经历</h2>
          </BlurFade>
          {DATA.work.map((work, id) => (
            <BlurFade
              key={work.company + work.start}
              delay={BLUR_FADE_DELAY * 6 + id * 0.05}
              className="print-avoid-break"
            >
              <ResumeCard
                key={work.company}
                logoUrl={work.logoUrl}
                altText={work.company}
                title={work.company}
                subtitle={work.title}
                href={work.href}
                badges={work.badges}
                period={`${work.start} - ${work.end ?? "Present"}`}
                description={work.description}
              />
            </BlurFade>
          ))}
        </div>
      </section>
      <section id="skills" className="print-avoid-break">
        <div className="flex min-h-0 flex-col gap-y-3">
          <BlurFade delay={BLUR_FADE_DELAY * 9}>
            <h2 className="text-xl font-bold">Skills</h2>
          </BlurFade>
          <div className="flex flex-wrap gap-1">
            {DATA.skills.map((skill, id) => (
              <BlurFade key={skill} delay={BLUR_FADE_DELAY * 10 + id * 0.05}>
                <Badge key={skill}>{skill}</Badge>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>
      <section id="education" className="print-avoid-break">
        <div className="flex min-h-0 flex-col gap-y-3">
          <BlurFade delay={BLUR_FADE_DELAY * 7}>
            <h2 className="text-xl font-bold">教育经历</h2>
          </BlurFade>
          {DATA.education.map((education, id) => (
            <BlurFade
              key={education.school}
              delay={BLUR_FADE_DELAY * 8 + id * 0.05}
            >
              <ResumeCard
                key={education.school}
                href={education.href}
                logoUrl={education.logoUrl}
                altText={education.school}
                title={education.school}
                subtitle={education.degree}
                period={`${education.start} - ${education.end}`}
              />
            </BlurFade>
          ))}
        </div>
      </section>
      <section id="projects" className="print:break-before-page">
        <div className="space-y-12 w-full py-12 print:py-0 print:space-y-2">
          <BlurFade delay={BLUR_FADE_DELAY * 11}>
            <div className="flex flex-col items-center justify-center space-y-4 text-center print:items-start print:text-left print:space-y-0 print-avoid-break">
              <div className="space-y-2 print:space-y-0">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl print:text-xl print:tracking-normal">
                  项目相关
                </h2>
                <p className="text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed print:hidden">
                  一些我很喜欢的项目，部分公开项目可体验
                </p>
              </div>
            </div>
          </BlurFade>
          <ProjectGrid>
            {DATA.projects.map(({ technologies, ...project }, id) => (
              <BlurFade
                key={project.title}
                delay={BLUR_FADE_DELAY * 12 + id * 0.05}
                className="pb-3 print:pb-0 print-avoid-break"
              >
                <ProjectCard {...project} tags={technologies} />
              </BlurFade>
            ))}
          </ProjectGrid>
          {/* <BlurFade delay={BLUR_FADE_DELAY * 14}>
            <p className="text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              其他项目：
            </p>
            <ul className="mb-4 ml-4 divide-y divide-dashed border-l">
              {DATA.hackathons.map((project, id) => (
                <BlurFade
                  key={project.title + project.dates}
                  delay={BLUR_FADE_DELAY * 15 + id * 0.05}
                >
                  <HackathonCard
                    title={project.title}
                    description={project.description}
                    location={project.location}
                    dates={project.dates}
                    image={project.image}
                    links={project.links}
                  />
                </BlurFade>
              ))}
            </ul>
          </BlurFade> */}
        </div>
      </section>
      <BlurFade delay={BLUR_FADE_DELAY * 14} className="print-avoid-break print:flex print:items-center print:justify-between print:pt-2">
        <div className="flex mb-3 print:mb-0">
          <img className="size-24 mr-2 print:size-16" src="/wx_qrcode.jpg" alt="" />
          <img className="size-24 mr-2 print:size-16" src="/maimai_qrcode.jpg" alt="" />
        </div>
        <p className="prose max-w-full text-pretty font-sans text-xs text-muted-foreground dark:prose-invert">
          👉在线地址：{DATA.url}
        </p>
      </BlurFade>
    </main>
  );
}
