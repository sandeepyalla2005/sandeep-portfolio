import { Compass, GraduationCap, MapPin, Target } from 'lucide-react';
import { ABOUT_DATA, SITE_META } from '../data/portfolioData';
import { RevealBlock, SectionTag } from '../animations/Reveal';
import IdentityCard3D from '../components/IdentityCard3D';

export default function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative bg-studio-muted/70 px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="studio-rule mb-16" aria-hidden="true" />

        <div className="grid items-center gap-14 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
          <RevealBlock>
            <IdentityCard3D />
          </RevealBlock>

          <div>
            <RevealBlock>
              <SectionTag index="01" label="About" accent="lavender" />
              <h2
                id="about-heading"
                className="font-display text-3xl font-bold leading-[1.03] tracking-[-0.035em] text-ink-950 sm:text-5xl"
              >
                More than <span className="text-electric-600">just code.</span>
              </h2>
            </RevealBlock>

            <div className="mt-7 space-y-4">
              {ABOUT_DATA.paragraphs.map((text, idx) => (
                <RevealBlock key={idx} delay={idx * 0.05}>
                  <p
                    className={
                      idx === 0
                        ? 'font-display text-xl font-medium leading-snug text-ink-950'
                        : 'max-w-2xl text-[15px] leading-[1.75] text-ink-600'
                    }
                  >
                    {text}
                  </p>
                </RevealBlock>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs text-ink-500">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-electric-600" />
                {SITE_META.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <GraduationCap className="h-3.5 w-3.5 text-lavender-600" />
                {ABOUT_DATA.educationSummary.institution}
              </span>
            </div>

            <div className="mt-9 grid gap-5 sm:grid-cols-2">
              <RevealBlock delay={0.08} className="studio-panel rounded-2xl p-5">
                <div className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-electric-600">
                  <Target className="h-3.5 w-3.5" />
                  Career Goal
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-ink-600">
                  {ABOUT_DATA.careerGoals}
                </p>
              </RevealBlock>

              <RevealBlock delay={0.14} className="studio-panel rounded-2xl p-5">
                <div className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-lavender-600">
                  <Compass className="h-3.5 w-3.5" />
                  Personal Interests
                </div>
                <ul className="mt-2.5 space-y-1.5 text-xs text-ink-600">
                  {ABOUT_DATA.personalInterests.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-lavender-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </RevealBlock>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {ABOUT_DATA.technicalInterests.map((interest) => (
                <span
                  key={interest}
                  className="rounded-full border border-studio-line bg-studio-surface px-3 py-1 font-mono text-[11px] font-medium text-ink-800"
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
