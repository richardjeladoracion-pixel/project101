import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Mail,
  Moon,
  Phone,
  Sun,
} from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { CourseworkVisual } from './components/CourseworkVisual';
import { CourseworkModal, CvPreviewModal } from './components/Modals';
import { Navbar } from './components/Navbar';
import {
  CAPSTONE_DETAILS,
  CAPSTONE_PROJECT,
  COURSEWORK_MODULES,
  CourseworkModule,
  EDUCATION,
  HERO_HIGHLIGHTS,
  PROFILE,
  REFERENCES,
  SEMINARS,
  SKILL_GROUPS,
} from './data/resumeData';

type FilterValue = 'all' | 'capstone' | 'systems' | 'web';

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      const saved = localStorage.getItem('portfolio_theme');
      if (saved === 'dark' || saved === 'light') return saved;
    } catch {
      // Ignore storage restrictions
    }
    return 'light';
  });

  const [filter, setFilter] = useState<FilterValue>('all');
  const [selectedModule, setSelectedModule] = useState<CourseworkModule | null>(null);
  const [cvOpen, setCvOpen] = useState(false);
  const [photoFailed, setPhotoFailed] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const [senderName, setSenderName] = useState('');
  const [senderOrg, setSenderOrg] = useState('');
  const [messageBody, setMessageBody] = useState('');
  const [formNotice, setFormNotice] = useState<string | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('portfolio_theme', theme);
    } catch {
      // Ignore storage restrictions
    }
  }, [theme]);

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 2000);
    } catch {
      setCopiedKey(null);
    }
  };

  const handleInquirySubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanName = senderName.trim();
    const cleanOrg = senderOrg.trim();
    const cleanMessage = messageBody.trim();

    if (!cleanName || !cleanMessage) {
      setFormNotice('Please enter your name and message before sending.');
      return;
    }

    const subject = encodeURIComponent(
      `OJT / Portfolio Inquiry from ${cleanName}${cleanOrg ? ` (${cleanOrg})` : ''}`
    );
    const body = encodeURIComponent(
      `Hello Richard,\n\n${cleanMessage}\n\nBest regards,\n${cleanName}${cleanOrg ? `\n${cleanOrg}` : ''}`
    );

    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setFormNotice('Opened your default email app with a pre-filled message.');
  };

  const filteredCoursework =
    filter === 'all'
      ? COURSEWORK_MODULES
      : COURSEWORK_MODULES.filter((item) => item.category === filter);

  return (
    <div className="min-h-screen bg-[#F6F8F7] text-[#112028] transition-colors duration-200 dark:bg-[#0C1419] dark:text-[#EDF2F4]">
      <Navbar onOpenCv={() => setCvOpen(true)} />

      <main className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Hero Split Section */}
        <section id="about" className="pt-10 pb-12 sm:pt-14 lg:pt-16">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Column: Editorial Hierarchy */}
            <div className="flex flex-col justify-between lg:col-span-7">
              <div>
                <p className="text-sm font-medium text-[#0B6E6E] dark:text-[#4FD1C5]">
                  {PROFILE.role} · {PROFILE.courseTag}
                </p>

                <h1 className="mt-3 font-display text-[clamp(2.25rem,4.4vw,3.65rem)] leading-[1.08] font-bold tracking-tight text-balance text-[#112028] dark:text-[#EDF2F4]">
                  {PROFILE.fullName}
                </h1>

                <p className="mt-4 text-lg font-medium text-[#2A3F4B] dark:text-[#C8D4DA]">
                  ICT Student focused on Hardware Troubleshooting, Networking, and Systems Administration
                </p>

                <p className="mt-4 max-w-[65ch] text-[15px] leading-[1.7] text-[#4E6069] dark:text-[#9CB0B9]">
                  {PROFILE.summary}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#contact"
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#0B6E6E] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#085757] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B6E6E] dark:bg-[#4FD1C5] dark:text-[#0C1419] dark:hover:bg-[#3BB9AE]"
                >
                  Contact for OJT
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <button
                  type="button"
                  onClick={() => setCvOpen(true)}
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#DCE3DF] bg-white px-5 py-2.5 text-sm font-semibold text-[#112028] transition-colors duration-150 hover:bg-[#EDF2F0] whitespace-nowrap shrink-0 dark:border-[#233540] dark:bg-[#131F26] dark:text-[#EDF2F4] dark:hover:bg-[#1B2B34] cursor-pointer"
                >
                  <Download className="h-4 w-4" />
                  Open CV PDF
                </button>

                <button
                  type="button"
                  onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
                  aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#DCE3DF] bg-transparent px-4 py-2.5 text-sm font-medium text-[#4E6069] transition-colors duration-150 hover:bg-white hover:text-[#112028] whitespace-nowrap shrink-0 dark:border-[#233540] dark:text-[#9CB0B9] dark:hover:bg-[#131F26] dark:hover:text-[#EDF2F4] cursor-pointer"
                >
                  {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                  {theme === 'dark' ? 'Light mode' : 'Dark mode'}
                </button>
              </div>
            </div>

            {/* Right Column: Portrait Frame */}
            <div className="lg:col-span-5">
              <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#DCE3DF] bg-white dark:border-[#233540] dark:bg-[#131F26]">
                <div className="relative flex flex-1 items-end justify-center bg-white overflow-hidden">
                  {!photoFailed ? (
                    <img
                      src={PROFILE.photoUrl}
                      alt={`Portrait photograph of ${PROFILE.fullName}`}
                      referrerPolicy="no-referrer"
                      onError={() => setPhotoFailed(true)}
                      className="h-full max-h-[460px] w-full object-contain object-bottom"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center p-10">
                      <span className="font-display text-5xl font-bold text-[#0B6E6E] dark:text-[#4FD1C5]">
                        RJA
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between gap-4 border-t border-[#DCE3DF] px-5 py-3.5 text-xs text-[#4E6069] dark:border-[#233540] dark:text-[#9CB0B9]">
                  <span>{PROFILE.location}</span>
                  <span className="font-mono-tabular text-[#112028] dark:text-[#EDF2F4]">
                    {PROFILE.phone}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Full-width Highlights Strip */}
          <div className="mt-10 grid grid-cols-1 divide-y divide-[#DCE3DF] border-y border-[#DCE3DF] sm:grid-cols-2 sm:divide-y-0 sm:gap-px sm:bg-[#DCE3DF] lg:grid-cols-4 dark:divide-[#233540] dark:border-[#233540] dark:sm:bg-[#233540]">
            {HERO_HIGHLIGHTS.map((item) => (
              <div
                key={item.value}
                className="bg-[#F6F8F7] py-4 sm:px-5 dark:bg-[#0C1419]"
              >
                <p className="font-mono-tabular text-sm font-semibold text-[#112028] dark:text-[#EDF2F4]">
                  {item.value}
                </p>
                <p className="mt-1 text-xs text-[#4E6069] dark:text-[#9CB0B9]">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Core Skills Section */}
        <section id="skills" className="py-12 sm:py-16">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-balance text-[#112028] sm:text-3xl dark:text-[#EDF2F4]">
                Core Skills & Technical Capabilities
              </h2>
              <p className="mt-2 max-w-2xl text-[15px] text-[#4E6069] dark:text-[#9CB0B9]">
                Practical ICT competencies paired with workplace reliability and CIT 240 open-source web coursework.
              </p>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {SKILL_GROUPS.map((group) => (
              <article
                key={group.index}
                className="flex flex-col rounded-2xl border border-[#DCE3DF] bg-white p-6 dark:border-[#233540] dark:bg-[#131F26]"
              >
                <p className="font-mono-tabular text-xs font-medium text-[#0B6E6E] dark:text-[#4FD1C5]">
                  {group.index}. {group.subtitle}
                </p>
                <h3 className="mt-1.5 font-display text-xl font-semibold text-[#112028] dark:text-[#EDF2F4]">
                  {group.title}
                </h3>

                <ul className="mt-5 divide-y divide-[#DCE3DF] border-t border-[#DCE3DF] text-sm dark:divide-[#233540] dark:border-[#233540]">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="py-2.5 text-[#2A3F4B] dark:text-[#D5E0E5]"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* Education & Seminars Split Section */}
        <section id="education" className="border-t border-[#DCE3DF] py-12 sm:py-16 dark:border-[#233540]">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Education Timeline */}
            <div className="lg:col-span-7">
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#112028] sm:text-3xl dark:text-[#EDF2F4]">
                Education
              </h2>
              <p className="mt-2 text-[15px] text-[#4E6069] dark:text-[#9CB0B9]">
                Consistent academic honors from elementary through senior high school STEM, continuing into BS Information Technology.
              </p>

              <div className="mt-7 divide-y divide-[#DCE3DF] border-y border-[#DCE3DF] dark:divide-[#233540] dark:border-[#233540]">
                {EDUCATION.map((edu) => (
                  <article
                    key={`${edu.period}-${edu.institution}`}
                    className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-6"
                  >
                    <div className="sm:col-span-4">
                      <p className="font-mono-tabular text-sm font-medium text-[#112028] dark:text-[#EDF2F4]">
                        {edu.period}
                      </p>
                      <p className="mt-0.5 text-xs text-[#4E6069] dark:text-[#9CB0B9]">
                        {edu.level}
                      </p>
                    </div>

                    <div className="sm:col-span-8">
                      <h3 className="text-base font-semibold text-[#112028] dark:text-[#EDF2F4]">
                        {edu.institution}
                      </h3>
                      <p className="mt-1 text-sm text-[#4E6069] dark:text-[#9CB0B9]">
                        {edu.program}
                        {edu.honors ? (
                          <>
                            <span aria-hidden="true"> · </span>
                            <span className="font-medium text-[#0B6E6E] dark:text-[#4FD1C5]">
                              {edu.honors}
                            </span>
                          </>
                        ) : null}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* Seminars & Training */}
            <div className="lg:col-span-5">
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#112028] sm:text-3xl dark:text-[#EDF2F4]">
                Seminars & Training
              </h2>
              <p className="mt-2 text-[15px] text-[#4E6069] dark:text-[#9CB0B9]">
                Recent SICT / WVSU Lambunao technology seminars attended in 2026.
              </p>

              <div className="mt-7 space-y-5">
                {SEMINARS.map((seminar) => (
                  <article
                    key={seminar.title}
                    className="rounded-2xl border border-[#DCE3DF] bg-white p-6 dark:border-[#233540] dark:bg-[#131F26]"
                  >
                    <p className="font-mono-tabular text-xs font-medium text-[#0B6E6E] dark:text-[#4FD1C5]">
                      {seminar.organizer} · {seminar.year}
                    </p>
                    <h3 className="mt-1.5 font-display text-lg font-semibold text-[#112028] dark:text-[#EDF2F4]">
                      {seminar.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#4E6069] dark:text-[#9CB0B9]">
                      {seminar.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Capstone & Coursework Section */}
        <section id="capstone" className="border-t border-[#DCE3DF] py-12 sm:py-16 dark:border-[#233540]">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#112028] sm:text-3xl dark:text-[#EDF2F4]">
                Capstone & Coursework
              </h2>
              <p className="mt-2 max-w-2xl text-[15px] text-[#4E6069] dark:text-[#9CB0B9]">
                Thesis capstone development alongside CIT 240 open-source deliverables and foundational ICT laboratory practice. Select any card to inspect details.
              </p>
            </div>

            {/* Interactive Filter Tabs */}
            <div
              className="inline-flex w-fit flex-wrap items-center gap-1 rounded-lg border border-[#DCE3DF] bg-white p-1 dark:border-[#233540] dark:bg-[#131F26]"
              role="group"
              aria-label="Filter projects and coursework by category"
            >
              {[
                { id: 'all', label: 'All' },
                { id: 'capstone', label: 'Capstone' },
                { id: 'systems', label: 'Systems & Hardware' },
                { id: 'web', label: 'Web & Open Source' },
              ].map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilter(tab.id as FilterValue)}
                    className={`min-h-9 rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#112028] text-white dark:bg-[#4FD1C5] dark:text-[#0C1419]'
                        : 'text-[#4E6069] hover:text-[#112028] dark:text-[#9CB0B9] dark:hover:text-[#EDF2F4]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Featured Thesis Capstone Card */}
          {(filter === 'all' || filter === 'capstone') && (
            <article className="mt-8 grid grid-cols-1 items-center gap-6 rounded-2xl border border-[#DCE3DF] bg-white p-6 lg:grid-cols-12 lg:gap-8 dark:border-[#233540] dark:bg-[#131F26]">
              <div className="lg:col-span-5">
                <CourseworkVisual id={CAPSTONE_PROJECT.id} />
              </div>

              <div className="flex flex-col lg:col-span-7">
                <p className="font-mono-tabular text-xs font-medium text-[#0B6E6E] dark:text-[#4FD1C5]">
                  {CAPSTONE_PROJECT.index} · {CAPSTONE_DETAILS.parish}
                </p>
                <h3 className="mt-2 font-display text-xl font-bold leading-snug text-balance text-[#112028] sm:text-2xl dark:text-[#EDF2F4]">
                  {CAPSTONE_PROJECT.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#4E6069] dark:text-[#9CB0B9]">
                  {CAPSTONE_PROJECT.summary}
                </p>

                <div className="mt-5 grid grid-cols-1 gap-3 border-y border-[#DCE3DF] py-3.5 sm:grid-cols-3 dark:border-[#233540]">
                  <div>
                    <p className="font-mono-tabular text-xs font-semibold text-[#112028] dark:text-[#EDF2F4]">
                      Agile · Kanban
                    </p>
                    <p className="mt-0.5 text-xs text-[#4E6069] dark:text-[#9CB0B9]">
                      Three-tier React & Node.js
                    </p>
                  </div>
                  <div>
                    <p className="font-mono-tabular text-xs font-semibold text-[#112028] dark:text-[#EDF2F4]">
                      3 User Roles
                    </p>
                    <p className="mt-0.5 text-xs text-[#4E6069] dark:text-[#9CB0B9]">
                      Secretary, Finance, Parishioner
                    </p>
                  </div>
                  <div>
                    <p className="font-mono-tabular text-xs font-semibold text-[#112028] dark:text-[#EDF2F4]">
                      {CAPSTONE_DETAILS.grandMean} / 5.00 · {CAPSTONE_DETAILS.interpretation}
                    </p>
                    <p className="mt-0.5 text-xs text-[#4E6069] dark:text-[#9CB0B9]">
                      ISO/IEC 25010 (15 evaluators)
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs text-[#4E6069] dark:text-[#9CB0B9]">
                    {CAPSTONE_PROJECT.tools.join(' · ')}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedModule(CAPSTONE_PROJECT)}
                    className="inline-flex min-h-10 items-center justify-center rounded-lg bg-[#0B6E6E] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#085757] whitespace-nowrap shrink-0 dark:bg-[#4FD1C5] dark:text-[#0C1419] dark:hover:bg-[#3BB9AE] cursor-pointer"
                  >
                    Inspect Capstone Details
                  </button>
                </div>
              </div>
            </article>
          )}

          {filteredCoursework.length > 0 && (
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {filteredCoursework.map((item) => (
                <article
                  key={item.id}
                  className="group flex flex-col rounded-2xl border border-[#DCE3DF] bg-white p-5 transition-transform duration-150 hover:-translate-y-0.5 dark:border-[#233540] dark:bg-[#131F26]"
                >
                  <CourseworkVisual id={item.id} />

                  <div className="mt-4 flex flex-1 flex-col">
                    <p className="font-mono-tabular text-xs text-[#4E6069] dark:text-[#9CB0B9]">
                      {item.index} · {item.categoryLabel}
                    </p>
                    <h3 className="mt-1.5 font-display text-lg font-semibold leading-snug text-[#112028] dark:text-[#EDF2F4]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#4E6069] dark:text-[#9CB0B9]">
                      {item.summary}
                    </p>

                    <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#DCE3DF] pt-4 dark:border-[#233540]">
                      <span className="truncate text-xs text-[#4E6069] dark:text-[#9CB0B9]">
                        {item.tools.join(' · ')}
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelectedModule(item)}
                        className="text-xs font-semibold text-[#0B6E6E] hover:underline underline-offset-4 whitespace-nowrap shrink-0 dark:text-[#4FD1C5] cursor-pointer"
                      >
                        View details
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* References & Contact Section */}
        <section id="contact" className="border-t border-[#DCE3DF] py-12 sm:py-16 dark:border-[#233540]">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#112028] sm:text-3xl dark:text-[#EDF2F4]">
              Academic References
            </h2>
            <p className="mt-2 text-[15px] text-[#4E6069] dark:text-[#9CB0B9]">
              School of Information & Communications Technology faculty at West Visayas State University – Lambunao Campus.
            </p>

            {/* 3-in-a-row Reference Grid */}
            <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-3">
              {REFERENCES.map((ref) => {
                const isCopied = copiedKey === ref.phone;
                return (
                  <article
                    key={ref.name}
                    className="flex flex-col justify-between rounded-2xl border border-[#DCE3DF] bg-white p-6 dark:border-[#233540] dark:bg-[#131F26]"
                  >
                    <div>
                      <h3 className="font-display text-lg font-semibold text-[#112028] dark:text-[#EDF2F4]">
                        {ref.name}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#4E6069] dark:text-[#9CB0B9]">
                        {ref.role}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-2 border-t border-[#DCE3DF] pt-4 dark:border-[#233540]">
                      <a
                        href={`tel:${ref.phone}`}
                        className="inline-flex items-center gap-2 font-mono-tabular text-sm font-medium text-[#112028] hover:text-[#0B6E6E] dark:text-[#EDF2F4] dark:hover:text-[#4FD1C5]"
                      >
                        <Phone className="h-3.5 w-3.5 text-[#0B6E6E] dark:text-[#4FD1C5]" />
                        {ref.phone}
                      </a>

                      <button
                        type="button"
                        onClick={() => handleCopy(ref.phone, ref.phone)}
                        aria-label={`Copy phone number for ${ref.name}`}
                        className="inline-flex min-h-8 items-center gap-1.5 rounded-md border border-[#DCE3DF] px-2.5 py-1 text-xs font-medium text-[#4E6069] transition-colors hover:bg-[#F6F8F7] hover:text-[#112028] dark:border-[#233540] dark:text-[#9CB0B9] dark:hover:bg-[#1B2B34] dark:hover:text-[#EDF2F4] cursor-pointer"
                      >
                        {isCopied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#0B6E6E] dark:text-[#4FD1C5]" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            Copy
                          </>
                        )}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Direct Contact & Inquiry Split */}
          <div className="mt-12 grid grid-cols-1 gap-8 rounded-2xl border border-[#DCE3DF] bg-white p-6 sm:p-8 lg:grid-cols-12 dark:border-[#233540] dark:bg-[#131F26]">
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <p className="text-sm font-medium text-[#0B6E6E] dark:text-[#4FD1C5]">
                  OJT & Entry-Level Opportunities
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-bold text-[#112028] dark:text-[#EDF2F4]">
                  Get in Touch
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#4E6069] dark:text-[#9CB0B9]">
                  Available for an On-the-Job Training (OJT) placement or entry-level IT support role. Reach out directly by email or phone, or inspect the original CV PDF.
                </p>

                <div className="mt-6 space-y-3 border-t border-[#DCE3DF] pt-5 dark:border-[#233540]">
                  <div className="flex items-center justify-between gap-2">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="inline-flex min-w-0 items-center gap-2.5 text-sm font-medium text-[#112028] hover:text-[#0B6E6E] dark:text-[#EDF2F4] dark:hover:text-[#4FD1C5]"
                    >
                      <Mail className="h-4 w-4 shrink-0 text-[#0B6E6E] dark:text-[#4FD1C5]" />
                      <span className="truncate">{PROFILE.email}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy('email', PROFILE.email)}
                      aria-label="Copy email address"
                      className="inline-flex min-h-8 shrink-0 items-center gap-1 rounded-md border border-[#DCE3DF] px-2.5 py-1 text-xs font-medium text-[#4E6069] hover:bg-[#F6F8F7] dark:border-[#233540] dark:text-[#9CB0B9] dark:hover:bg-[#1B2B34] cursor-pointer"
                    >
                      {copiedKey === 'email' ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#0B6E6E] dark:text-[#4FD1C5]" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <a
                      href={`tel:${PROFILE.phone}`}
                      className="inline-flex items-center gap-2.5 font-mono-tabular text-sm font-medium text-[#112028] hover:text-[#0B6E6E] dark:text-[#EDF2F4] dark:hover:text-[#4FD1C5]"
                    >
                      <Phone className="h-4 w-4 shrink-0 text-[#0B6E6E] dark:text-[#4FD1C5]" />
                      {PROFILE.phone}
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy('phone', PROFILE.phone)}
                      aria-label="Copy personal phone number"
                      className="inline-flex min-h-8 shrink-0 items-center gap-1 rounded-md border border-[#DCE3DF] px-2.5 py-1 text-xs font-medium text-[#4E6069] hover:bg-[#F6F8F7] dark:border-[#233540] dark:text-[#9CB0B9] dark:hover:bg-[#1B2B34] cursor-pointer"
                    >
                      {copiedKey === 'phone' ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#0B6E6E] dark:text-[#4FD1C5]" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={PROFILE.cvPdfUrl}
                  download="Richard_Jel_Adoracion_CV.pdf"
                  className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[#DCE3DF] px-4 py-2 text-sm font-semibold text-[#112028] transition-colors hover:bg-[#F6F8F7] whitespace-nowrap shrink-0 dark:border-[#233540] dark:text-[#EDF2F4] dark:hover:bg-[#1B2B34]"
                >
                  <Download className="h-4 w-4" />
                  Download CV PDF
                </a>
              </div>
            </div>

            <form
              onSubmit={handleInquirySubmit}
              className="space-y-4 border-t border-[#DCE3DF] pt-6 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8 dark:border-[#233540]"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="sender-name"
                    className="block text-xs font-semibold text-[#112028] dark:text-[#EDF2F4]"
                  >
                    Your Name
                  </label>
                  <input
                    id="sender-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="e.g. Maria Santos"
                    className="mt-1.5 w-full rounded-lg border border-[#DCE3DF] bg-[#F6F8F7] px-3.5 py-2.5 text-sm text-[#112028] placeholder:text-[#7B8D95] focus:border-[#0B6E6E] focus:outline-none dark:border-[#233540] dark:bg-[#0C1419] dark:text-[#EDF2F4] dark:focus:border-[#4FD1C5]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="sender-org"
                    className="block text-xs font-semibold text-[#112028] dark:text-[#EDF2F4]"
                  >
                    Organization (Optional)
                  </label>
                  <input
                    id="sender-org"
                    type="text"
                    value={senderOrg}
                    onChange={(e) => setSenderOrg(e.target.value)}
                    placeholder="Company or Office"
                    className="mt-1.5 w-full rounded-lg border border-[#DCE3DF] bg-[#F6F8F7] px-3.5 py-2.5 text-sm text-[#112028] placeholder:text-[#7B8D95] focus:border-[#0B6E6E] focus:outline-none dark:border-[#233540] dark:bg-[#0C1419] dark:text-[#EDF2F4] dark:focus:border-[#4FD1C5]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="inquiry-message"
                  className="block text-xs font-semibold text-[#112028] dark:text-[#EDF2F4]"
                >
                  Message
                </label>
                <textarea
                  id="inquiry-message"
                  rows={4}
                  value={messageBody}
                  onChange={(e) => setMessageBody(e.target.value)}
                  placeholder="Share OJT role details, schedule, or interview availability..."
                  className="mt-1.5 w-full rounded-lg border border-[#DCE3DF] bg-[#F6F8F7] px-3.5 py-2.5 text-sm text-[#112028] placeholder:text-[#7B8D95] focus:border-[#0B6E6E] focus:outline-none dark:border-[#233540] dark:bg-[#0C1419] dark:text-[#EDF2F4] dark:focus:border-[#4FD1C5]"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="submit"
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#0B6E6E] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#085757] whitespace-nowrap shrink-0 dark:bg-[#4FD1C5] dark:text-[#0C1419] dark:hover:bg-[#3BB9AE] cursor-pointer"
                >
                  <Mail className="h-4 w-4" />
                  Compose Email
                </button>

                {formNotice && (
                  <p className="text-xs font-medium text-[#0B6E6E] dark:text-[#4FD1C5]">
                    {formNotice}
                  </p>
                )}
              </div>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#DCE3DF] py-8 dark:border-[#233540]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 text-xs text-[#4E6069] sm:flex-row sm:px-8 dark:text-[#9CB0B9]">
          <p>&copy; 2026 {PROFILE.fullName}. All rights reserved.</p>
          <p>WVSU Lambunao Campus · CIT 240 Open Source Programming</p>
        </div>
      </footer>

      <CourseworkModal
        module={selectedModule}
        onClose={() => setSelectedModule(null)}
      />

      <CvPreviewModal open={cvOpen} onClose={() => setCvOpen(false)} />
    </div>
  );
}
