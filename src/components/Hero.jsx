import profileImg from '../assets/profile2.png'
import resumePdf from '../assets/CV_Pasan_Mihiranga.pdf'
import { Section, SectionHeader } from './Section'
import { ABOUT } from '../insert/about'
import { HERO } from '../insert/hero'

export default function Hero() {
  return (
    <Section id="home" bordered={false} className="bg-neutral-950 text-white">
<div className="flex min-h-[calc(100vh-2*var(--header-height))] items-center">
        <div className="grid w-full items-center gap-14 lg:grid-cols-2 lg:gap-16 xl:gap-20">
          <div className="text-center lg:text-left">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-neutral-400">
              Hello, I&apos;m
            </p>
            <h1 className="mt-4 text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
              {HERO.name}
            </h1>
            <p className="mt-4 text-xl font-medium tracking-tight text-neutral-300 sm:text-2xl">
              {HERO.title}
            </p>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-neutral-400 sm:text-lg lg:mx-0">
              {HERO.tagline}
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
              <a
                href={resumePdf}
                download="CV_Pasan_Mihiranga.pdf"
                className="inline-flex items-center justify-center rounded-md bg-white px-6 py-3 text-sm font-semibold text-neutral-950 transition-colors duration-150 hover:bg-neutral-200"
              >
                Download Resume
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-md border border-neutral-700 px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:border-white hover:bg-white hover:text-neutral-950"
              >
                Get in Touch
              </a>
            </div>
          </div>

          <div className="order-first flex justify-center lg:order-none">
            <img
              src={profileImg}
              alt={`Portrait of ${HERO.name}`}
              width="1023"
              height="1537"
              className="h-80 w-auto max-w-full object-contain grayscale sm:h-96 lg:h-[520px] xl:h-[600px]"
            />
          </div>
        </div>
      </div>

      <div className="border-t border-neutral-800 py-24">
        <SectionHeader
          label="About"
          labelClassName="text-neutral-400"
          dividerClassName="bg-neutral-800"
        />
        <div className="mt-12 max-w-3xl space-y-6 text-base leading-relaxed text-neutral-300 sm:text-lg">
          {ABOUT.paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </div>
    </Section>
  )
}
