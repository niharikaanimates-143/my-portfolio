import React, { useEffect, useState } from 'react';
import { Check, Copy, Mail, MapPin, Send } from 'lucide-react';
import { PIPELINE_TOOLS, TESTIMONIALS } from '../data/portfolioData';
import { KineticHeading, ParallaxLayer, RevealContainer } from './MotionPrimitives';

interface AboutAndContactProps {
  preselectedScope?: { discipline: string; referenceProject: string } | null;
}

const SERVICE_OPTIONS = [
  'Graphic & Logo Designing',
  'Anime Creation & Character Development',
  '2D & 3D Animation',
  'Video Editing & Motion Graphics',
  'UGC Video Production',
  'Commercial Advertisements & Brand Promotions',
];

export const AboutAndContact: React.FC<AboutAndContactProps> = ({ preselectedScope }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(SERVICE_OPTIONS[0]);
  const [timeline, setTimeline] = useState('4–6 Weeks');
  const [brief, setBrief] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [portraitFailed, setPortraitFailed] = useState(false);

  useEffect(() => {
    if (!preselectedScope) return;
    const match = SERVICE_OPTIONS.find((opt) =>
      opt.toLowerCase().includes(preselectedScope.discipline.toLowerCase().split(' ')[0]),
    );
    if (match) setService(match);
    setBrief(
      `Interested in commissioning a project inspired by "${preselectedScope.referenceProject}". `,
    );
    setSubmitted(false);
  }, [preselectedScope]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !brief.trim()) return;
    setSubmitted(true);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('hello@niharikaanimates.art');
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(true);
    }
  };

  return (
    <>
      {/* ABOUT ME & CREATIVE PHILOSOPHY */}
      <section id="about" className="py-24 sm:py-28 border-b border-[#2E1E4F]">
        <div className="max-w-[1360px] mx-auto px-6 sm:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            {/* Editorial Portrait with Subtle Parallax */}
            <RevealContainer className="lg:col-span-5">
              <div className="relative h-full min-h-[420px] rounded-2xl overflow-hidden border border-[#2E1E4F] bg-[#10091F]">
                {!portraitFailed ? (
                  <ParallaxLayer speed={0.06} className="w-full h-full">
                    <img
                      src="/src/assets/images/about_creator_portrait_1796575598706.jpg"
                      alt="Niharika Animates — Creative Director and Multimedia Artist in studio"
                      referrerPolicy="no-referrer"
                      onError={() => setPortraitFailed(true)}
                      className="w-full h-[114%] -mt-[7%] object-cover"
                    />
                  </ParallaxLayer>
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-[#19102E] p-8 text-center">
                    <span className="font-display text-2xl font-bold text-[#FAF5FF]">
                      Niharika Animates
                    </span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#07040F]/90 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-5 left-6 right-6">
                  <div className="text-xs font-medium text-[#C084FC]">Creative Director</div>
                  <div className="text-lg font-bold text-[#FAF5FF]">Niharika Animates</div>
                  <div className="text-xs text-[#C4B5FD] mt-0.5">
                    Tokyo · Los Angeles · Remote Worldwide
                  </div>
                </div>
              </div>
            </RevealContainer>

            {/* Creative Introduction & Pipeline Stack */}
            <RevealContainer delayMs={80} className="lg:col-span-7 flex flex-col justify-between gap-8">
              <div>
                <p className="text-xs font-medium text-[#C084FC] mb-3">
                  About the Director
                </p>
                <KineticHeading
                  text="One Studio Mind Across Brand, Anime, 3D & Commercial Film"
                  as="h2"
                  accentWord="Commercial"
                  className="text-3xl sm:text-4xl font-bold tracking-tight text-[#FAF5FF] leading-[1.1]"
                />
                <div className="mt-5 space-y-4 text-sm sm:text-base text-[#C4B5FD] leading-relaxed max-w-2xl">
                  <p>
                    Over the past nine years, I have partnered with creative agencies, consumer brands, and independent animation studios to bridge disciplines that are normally siloed across four separate vendors.
                  </p>
                  <p>
                    Whether designing a tactile foil-stamped monogram, hand-inking 24fps anime action cuts, rigging biomechanical 3D models, or directing high-converting commercial spots and 9:16 UGC reels, every frame is governed by visual clarity, intentional pacing, and measurable brand impact.
                  </p>
                </div>
              </div>

              {/* Clean Typographic Pipeline Grid */}
              <div className="pt-6 border-t border-[#2E1E4F]">
                <h3 className="text-xs font-semibold text-[#FAF5FF] mb-4">
                  Production Pipeline & Software Stack
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {PIPELINE_TOOLS.map((row) => (
                    <div
                      key={row.discipline}
                      className="p-4 rounded-xl bg-[#10091F] border border-[#2E1E4F]"
                    >
                      <div className="text-xs font-medium text-[#C084FC] mb-1">
                        {row.discipline}
                      </div>
                      <div className="text-xs sm:text-sm text-[#E9D5FF]">{row.stack}</div>
                    </div>
                  ))}
                </div>
              </div>
            </RevealContainer>
          </div>

          {/* Client & Agency Proof Testimonials */}
          <div className="mt-16 pt-14 border-t border-[#2E1E4F]">
            <div className="flex items-center justify-between gap-4 mb-8">
              <h3 className="text-xl sm:text-2xl font-bold text-[#FAF5FF]">
                Agency & Client Outcomes
              </h3>
              <span className="text-xs text-[#A78BFA]">Verified Campaign Collaborations</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {TESTIMONIALS.map((item, idx) => (
                <RevealContainer key={item.id} delayMs={idx * 70}>
                  <blockquote className="h-full p-6 rounded-2xl bg-[#10091F] border border-[#2E1E4F] flex flex-col justify-between gap-6">
                    <p className="text-sm text-[#E9D5FF] leading-relaxed">“{item.quote}”</p>
                    <footer className="pt-4 border-t border-[#2E1E4F] flex items-end justify-between gap-3">
                      <div>
                        <div className="text-sm font-semibold text-[#FAF5FF]">{item.author}</div>
                        <div className="text-xs text-[#A78BFA]">
                          {item.role} · {item.organization}
                        </div>
                      </div>
                      <span className="text-xs font-mono text-[#C084FC] whitespace-nowrap shrink-0">
                        {item.outcome}
                      </span>
                    </footer>
                  </blockquote>
                </RevealContainer>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT & PROJECT BOOKING */}
      <section id="contact" className="relative py-24 sm:py-28 overflow-hidden">
        <div
          className="pointer-events-none absolute -bottom-24 left-1/3 w-[720px] h-[340px] rounded-full bg-[#7E22CE]/18 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-[1360px] mx-auto px-6 sm:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Direct Contact Info */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-xs font-medium text-[#C084FC] mb-3">
                  Commissions & Agency Bookings
                </p>
                <KineticHeading
                  text="Let’s Direct Your Next Visual World or Campaign"
                  as="h2"
                  accentWord="Visual"
                  className="text-3xl sm:text-4xl font-bold tracking-tight text-[#FAF5FF] leading-[1.1]"
                />
                <p className="mt-4 text-sm sm:text-base text-[#C4B5FD] leading-relaxed">
                  Available for freelance creative direction, anime pilot keyframing, 2D/3D commercial production, brand identity suites, and performance UGC retainers.
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-[#2E1E4F]">
                <div className="flex items-center justify-between gap-4 p-4 rounded-xl bg-[#10091F] border border-[#2E1E4F]">
                  <div className="flex items-center gap-3 min-w-0">
                    <Mail className="w-4 h-4 text-[#C084FC] shrink-0" />
                    <div className="min-w-0">
                      <div className="text-xs text-[#A78BFA]">Direct Studio Email</div>
                      <a
                        href="mailto:hello@niharikaanimates.art"
                        className="text-sm font-medium text-[#FAF5FF] hover:text-[#C084FC] transition-colors truncate block"
                      >
                        hello@niharikaanimates.art
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#19102E] hover:bg-[#241742] text-[#FAF5FF] border border-[#2E1E4F] rounded-md transition-colors whitespace-nowrap shrink-0"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#C084FC]" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-3 p-4 rounded-xl bg-[#10091F] border border-[#2E1E4F]">
                  <MapPin className="w-4 h-4 text-[#C084FC] shrink-0" />
                  <div>
                    <div className="text-xs text-[#A78BFA]">Studio Timezones & Availability</div>
                    <div className="text-sm text-[#FAF5FF]">
                      Tokyo (JST) & Los Angeles (PST) · Booking Q1 2027
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Interactive Project Brief Form */}
            <div className="lg:col-span-7 rounded-2xl bg-[#10091F] border border-[#2E1E4F] p-6 sm:p-8">
              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-[#A855F7]/20 border border-[#C084FC]/50 text-[#C084FC] flex items-center justify-center mx-auto">
                    <Check className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#FAF5FF]">
                    Project Brief Received
                  </h3>
                  <p className="text-sm text-[#C4B5FD] max-w-md mx-auto leading-relaxed">
                    Thank you, {name}. Your {service} inquiry has been logged for review. Expect a tailored treatment and schedule response at <span className="text-[#FAF5FF]">{email}</span> within 24 business hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setBrief('');
                    }}
                    className="inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold bg-[#19102E] hover:bg-[#241742] text-[#FAF5FF] border border-[#2E1E4F] rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    Send Another Brief
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-medium text-[#E9D5FF] mb-2">
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Kenji Takahashi"
                        className="w-full px-4 py-2.5 text-sm bg-[#07040F] border border-[#2E1E4F] focus:border-[#A855F7] rounded-lg text-[#FAF5FF] placeholder-[#6D5A94] outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-medium text-[#E9D5FF] mb-2">
                        Work Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="producer@agency.com"
                        className="w-full px-4 py-2.5 text-sm bg-[#07040F] border border-[#2E1E4F] focus:border-[#A855F7] rounded-lg text-[#FAF5FF] placeholder-[#6D5A94] outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-service" className="block text-xs font-medium text-[#E9D5FF] mb-2">
                        Primary Discipline
                      </label>
                      <select
                        id="contact-service"
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="w-full px-4 py-2.5 text-sm bg-[#07040F] border border-[#2E1E4F] focus:border-[#A855F7] rounded-lg text-[#FAF5FF] outline-none transition-colors"
                      >
                        {SERVICE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="contact-timeline" className="block text-xs font-medium text-[#E9D5FF] mb-2">
                        Target Delivery Window
                      </label>
                      <select
                        id="contact-timeline"
                        value={timeline}
                        onChange={(e) => setTimeline(e.target.value)}
                        className="w-full px-4 py-2.5 text-sm bg-[#07040F] border border-[#2E1E4F] focus:border-[#A855F7] rounded-lg text-[#FAF5FF] outline-none transition-colors"
                      >
                        <option value="2–3 Weeks">2–3 Weeks (Sprint / UGC)</option>
                        <option value="4–6 Weeks">4–6 Weeks (Identity / Commercial)</option>
                        <option value="2+ Months">2+ Months (Anime Pilot / Full 3D)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-brief" className="block text-xs font-medium text-[#E9D5FF] mb-2">
                      Project Scope & Deliverables
                    </label>
                    <textarea
                      id="contact-brief"
                      rows={4}
                      required
                      value={brief}
                      onChange={(e) => setBrief(e.target.value)}
                      placeholder="Share your campaign goals, aspect ratios, animation style, or reference links..."
                      className="w-full px-4 py-3 text-sm bg-[#07040F] border border-[#2E1E4F] focus:border-[#A855F7] rounded-lg text-[#FAF5FF] placeholder-[#6D5A94] outline-none transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold bg-gradient-to-r from-[#9333EA] to-[#A855F7] hover:from-[#A855F7] hover:to-[#C084FC] text-white rounded-lg transition-all radiant-glow-btn whitespace-nowrap shrink-0"
                  >
                    <Send className="w-4 h-4" />
                    Send Project Brief
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
