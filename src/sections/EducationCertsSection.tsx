import { Award, ExternalLink, GraduationCap, Plus } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION } from '../data/portfolioData';
import { RevealBlock, SectionTag } from '../animations/Reveal';

export default function EducationCertsSection() {
  return (
    <section
      id="education"
      aria-labelledby="achievements-heading"
      className="relative px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="studio-rule mb-16" aria-hidden="true" />

        <RevealBlock className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <SectionTag index="05" label="Education" />
            <h2
              id="achievements-heading"
              className="font-display text-3xl font-bold leading-[1.03] tracking-[-0.035em] text-ink-950 sm:text-5xl"
            >
              Learning. Building.{' '}
              <span className="text-electric-600">Improving.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-ink-600">
            Verified academic history and certifications only—ready to expand with
            certificate scans and verification URLs.
          </p>
        </RevealBlock>

        <div className="mt-12 grid gap-12 lg:grid-cols-[0.95fr_1.05fr]">
          {/* Education Column */}
          <div>
            <h3 className="mb-5 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-500">
              Academic Background
            </h3>
            <div className="space-y-4">
              {EDUCATION.map((edu, idx) => (
                <RevealBlock key={edu.id} delay={idx * 0.05}>
                  <article
                    className={`rounded-2xl p-5 transition-colors ${
                      edu.isPrimary
                        ? 'studio-panel border-electric-200'
                        : 'border border-studio-line bg-studio-surface/80'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-3.5">
                        {edu.logo ? (
                          <img
                            src={edu.logo}
                            alt={`${edu.institution} logo`}
                            loading="lazy"
                            className="h-12 w-12 shrink-0 rounded-xl border border-studio-line bg-white object-contain p-1"
                          />
                        ) : (
                          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-studio-muted text-electric-600">
                            <GraduationCap className="h-5 w-5" />
                          </span>
                        )}
                        <div>
                          <p className="font-mono text-[11px] font-semibold text-electric-700">
                            {edu.period}
                          </p>
                          <h4 className="mt-1 font-display text-base font-bold leading-snug text-ink-950">
                            {edu.degree}
                          </h4>
                          <p className="mt-0.5 text-xs text-ink-600">
                            {edu.institution}, {edu.location}
                          </p>
                        </div>
                      </div>
                      {edu.scoreValue && (
                        <div className="shrink-0 text-right">
                          <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-ink-400">
                            {edu.scoreLabel}
                          </p>
                          <p className="font-display text-base font-bold text-ink-950">
                            {edu.scoreValue}
                          </p>
                        </div>
                      )}
                    </div>
                  </article>
                </RevealBlock>
              ))}
            </div>
          </div>

          {/* Verified Certifications Gallery */}
          <div>
            <h3 className="mb-5 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-500">
              Verified Certifications
            </h3>
            <div className="grid gap-4 sm:grid-cols-2">
              {CERTIFICATIONS.map((cert, idx) => (
                <RevealBlock key={cert.id} delay={idx * 0.05}>
                  <article className="studio-panel studio-panel-hover flex h-full flex-col justify-between rounded-2xl p-5">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-lavender-50 text-lavender-600 ring-1 ring-lavender-200">
                          <Award className="h-4 w-4" />
                        </span>
                        {cert.credentialUrl && (
                          <a
                            href={cert.credentialUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Verify ${cert.title}`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-studio-line text-ink-500 hover:border-electric-400 hover:text-electric-600"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                      <h4 className="mt-4 font-display text-base font-bold leading-snug text-ink-950">
                        {cert.title}
                      </h4>
                      <p className="mt-1 text-xs font-medium text-ink-600">
                        {cert.issuer}
                      </p>
                    </div>
                    <p className="mt-4 border-t border-studio-line pt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-electric-700">
                      {cert.date || 'Verified on Resume'}
                    </p>
                  </article>
                </RevealBlock>
              ))}

              <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-studio-lineStrong bg-studio-surface/60 p-5 text-center sm:col-span-2">
                <Plus className="h-5 w-5 text-ink-400" />
                <p className="mt-2 text-xs font-semibold text-ink-800">
                  Add Certificate Images or Verification Links
                </p>
                <p className="mt-1 text-[11px] text-ink-500">
                  Update <code className="rounded bg-studio-muted px-1 py-0.5 text-electric-700">CERTIFICATIONS</code> inside{' '}
                  <code className="rounded bg-studio-muted px-1 py-0.5">src/data/portfolioData.ts</code>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
