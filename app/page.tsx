<<<<<<< HEAD
import Image from "next/image";

export default function Home() {
  return (
    <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)]">
      <main className="flex flex-col gap-8 row-start-2 items-center sm:items-start">
        <Image
          className="dark:invert"
          src="https://nextjs.org/icons/next.svg"
          alt="Next.js logo"
          width={180}
          height={38}
          priority
        />
        <ol className="list-inside list-decimal text-sm text-center sm:text-left font-[family-name:var(--font-geist-mono)]">
          <li className="mb-2">
            Get started by editing{" "}
            <code className="bg-black/[.05] dark:bg-white/[.06] px-1 py-0.5 rounded font-semibold">
              app/page.tsx
            </code>
            .
          </li>
          <li>Save and see your changes instantly.</li>
        </ol>

        <div className="flex gap-4 items-center flex-col sm:flex-row">
          <a
            className="rounded-full border border-solid border-transparent transition-colors flex items-center justify-center bg-foreground text-background gap-2 hover:bg-[#383838] dark:hover:bg-[#ccc] text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5"
            href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              className="dark:invert"
              src="https://nextjs.org/icons/vercel.svg"
              alt="Vercel logomark"
              width={20}
              height={20}
            />
            Deploy now
          </a>
          <a
            className="rounded-full border border-solid border-black/[.08] dark:border-white/[.145] transition-colors flex items-center justify-center hover:bg-[#f2f2f2] dark:hover:bg-[#1a1a1a] hover:border-transparent text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 sm:min-w-44"
            href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            Read our docs
          </a>
        </div>
      </main>
      <footer className="row-start-3 flex gap-6 flex-wrap items-center justify-center">
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="https://nextjs.org/icons/file.svg"
            alt="File icon"
            width={16}
            height={16}
          />
          Learn
        </a>
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="https://nextjs.org/icons/window.svg"
            alt="Window icon"
            width={16}
            height={16}
          />
          Examples
        </a>
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://nextjs.org?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="https://nextjs.org/icons/globe.svg"
            alt="Globe icon"
            width={16}
            height={16}
          />
          Go to nextjs.org →
        </a>
      </footer>
=======
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SiGithub, SiGmail } from "react-icons/si";
import { FaMapMarkerAlt, FaLinkedin } from "react-icons/fa";
import { projects } from "@/lib/projects";
import { skillCategories } from "@/lib/skills";

import SectionLabel from "@/components/ui/SectionLabel";
import Button from "@/components/ui/Button";
import ProjectCard from "@/components/sections/ProjectCard";
import SkillCategory from "@/components/sections/SkillCategory";
import ContactCard from "@/components/sections/ContactCard";
import HeroDashboard from "@/components/sections/HeroDashboard";

// ─────────────────────────────────────────────────────────────
// REUSABLE SECTION HEADER
// ─────────────────────────────────────────────────────────────
function SectionHeader({
  label,
  title,
  subtitle,
}: {
  label: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-8 space-y-1.5">
      <SectionLabel>{label}</SectionLabel>
      <h2 className="font-syne font-bold text-3xl sm:text-4xl text-[#292823] tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="text-sm font-sans text-[#716D64] max-w-lg leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 1. PROJECTS SECTION
// ─────────────────────────────────────────────────────────────
const projectCategories = [
  "All",
  "SaaS",
  "Infrastructure",
  "AI/ML",
  "Real-Time",
] as const;
type ProjectCategory = (typeof projectCategories)[number];

function ProjectsSection() {
  const [active, setActive] = useState<ProjectCategory>("All");
  const filtered =
    active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <section
      id="projects"
      className="section-spacing border-b border-white/[0.06] bg-[#F6F5F1]"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-8">
          <SectionHeader
            label="Selected work"
            title="Projects"
            subtitle="A selection of software products, developer utilities and infrastructure experiments."
          />

          {/* Compact category selector */}
          <div className="project-filters flex flex-wrap gap-1 h-fit">
            {projectCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`project-filter px-3 py-1.5 text-[11px] font-mono transition-colors ${active === cat ? "is-active" : ""}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Asymmetric project gallery */}
        <div className="projects-grid">
          {filtered.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. WHAT I DO — a connected product-building trail
// ─────────────────────────────────────────────────────────────
function ServicesSection() {
  const steps = [
    { number: "01", title: "Understand the need", detail: "Start with the problem, the people using it and the outcome that matters.", tools: "Requirements · Product thinking" },
    { number: "02", title: "Design the system", detail: "Map the data, APIs and architecture that give the product a solid foundation.", tools: "Architecture · APIs · Data modelling" },
    { number: "03", title: "Build the product", detail: "Turn the plan into clear interfaces, useful workflows and working software.", tools: "Next.js · React · TypeScript · Node.js" },
    { number: "04", title: "Make it work together", detail: "Connect services, test the edges and refine the details until it feels complete.", tools: "PostgreSQL · Redis · WebSockets" },
  ];

  return (
    <section id="services" className="what-flow-section section-spacing border-b">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          className="what-flow-heading"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <SectionLabel>What I do</SectionLabel>
          <h2>From the first question<br /><em>to a working product.</em></h2>
          <p>Good software is a connected process. I like being involved from understanding the problem to making all the pieces work together.</p>
        </motion.div>

        <div className="what-flow-track">
          <svg className="what-flow-path" viewBox="0 0 1000 300" preserveAspectRatio="none" aria-hidden="true">
            <motion.path
              d="M 125 139 C 220 139 220 213 375 213 S 520 75 625 75 S 770 161 875 161"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeDasharray="5 8"
              initial={{ pathLength: 0, opacity: 0.25 }}
              whileInView={{ pathLength: 1, opacity: 0.72 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 1.7, ease: "easeInOut" }}
            />
          </svg>

          <motion.div
            className="what-flow-steps"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.16, delayChildren: 0.2 } } }}
          >
            {steps.map((step, index) => (
              <motion.article
                className={`what-flow-step what-flow-step-${index + 1}`}
                key={step.number}
                variants={{
                  hidden: { opacity: 0, y: 18, scale: 0.96 },
                  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.48, ease: [0.22, 1, 0.36, 1] } },
                }}
              >
                <span className="what-flow-node"><span>{step.number}</span></span>
                <div className="what-flow-copy">
                  <h3>{step.title}</h3>
                  <p>{step.detail}</p>
                  <small>{step.tools}</small>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. EXPERIENCE SECTION
// ─────────────────────────────────────────────────────────────
const experiences = [
  {
    period: "Apr 2026 – Oct 2026",
    role: "Software Developer Intern",
    company: "Vriddhione AI Systems",
    location: "Remote",
    type: "Internship",
    bullets: [
      "Built and owned Storeshelf modules end to end during Agile sprints, contributing across frontend development, backend APIs and database integration for a multi-tenant e-commerce storefront.",
      "Developed RESTful APIs with Node.js and Express.js using PostgreSQL and Supabase, implementing tenant-aware data access and role-based permissions.",
      "Built seller-facing features for product catalogs, category management, branded storefronts, and configurable themes, logos and store content.",
      "Implemented application-level product caching and IP-based rate limiting to reduce repeated database reads and writes.",
      "Load-tested a live 2 vCPU, 8 GB Hostinger VPS with Apache JMeter, processing 85,000+ requests in 3 minutes (472 requests/second) with 567 ms maximum latency.",
      "Deployed and maintained the application through Coolify, managing environment configuration and production workflows on the VPS.",
      "Performed functional and API testing across modules, identifying and validating fixes for 30+ UI and API defects before production release.",
      "Participated in sprint planning and task tracking, contributing to on-time delivery throughout the Agile lifecycle."
    ],
  },
  {
    period: "Sep 2025 – Mar 2026",
    role: "Support Engineer Intern",
    company: "Xitenode",
    location: "Remote",
    type: "Internship",
    bullets: [
      "Supported Linux VPS environments and investigated DNS, SSL, service and connectivity issues.",
      "Used Linux diagnostics and logs to isolate service-level problems and document troubleshooting steps.",
      "Assisted with server provisioning, routine maintenance and containerized workloads."
    ],
  },
];



function ExperienceSection() {
  return (
    <section id="experience" className="experience-section section-spacing border-b">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          className="experience-section-heading"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <SectionLabel>Experience</SectionLabel>
          <h2>Where I’ve <em>put it into practice.</em></h2>
          <p>Real work, learning by doing, and a closer look at the systems behind the product.</p>
        </motion.div>

        <div className="experience-panel">
        <div className="experience-list">
        {experiences.map((exp, index) => (
          <motion.article
            className="experience-row"
            key={exp.role}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.48, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="experience-meta">
              <span className="experience-index">0{index + 1}</span>
              <span className="experience-period">{exp.period}</span>
            </div>
            <div className="experience-content">
              <h3>{exp.role}</h3>
              <p className="experience-company">{exp.company} <span>· {exp.location}</span></p>
              <ul>
                {exp.bullets.slice(0, index === 0 ? 8 : 2).map((bullet, bulletIndex) => (
                  <li key={bulletIndex}>{bullet}</li>
                ))}
              </ul>
            </div>
          </motion.article>
        ))}
        </div>
      </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. SKILLS SECTION
// ─────────────────────────────────────────────────────────────
function SkillsSection() {
  return (
    <section
      id="skills"
      className="section-spacing border-b border-white/[0.06] bg-[#F6F5F1]"
    >
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeader
          label="Tools and technologies"
          title="Skills"
          subtitle="Languages, frameworks and infrastructure tools used across my projects."
        />

        <div className="skill-reference-panel">
          {skillCategories.map((category) => (
            <SkillCategory key={category.id} category={category} />
          ))}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. ABOUT SECTION
// ─────────────────────────────────────────────────────────────
function AboutSection() {
  return (
    <section id="about" className="about-section section-spacing border-b">
      <div className="max-w-6xl mx-auto px-6">
        <div className="about-heading">
          <SectionLabel>A little context</SectionLabel>
          <h2>Curious about how things work.<br /><em>Motivated to make them work better.</em></h2>
        </div>
        <div className="about-layout">
          <div className="about-story">
            <p className="about-lead">I’m Paras — a computer science graduate and software developer interested in the engineering behind useful digital products.</p>
            <p>I like understanding a product from both sides: what a person needs to do, and what the system must do behind the scenes to make that experience reliable. That naturally draws me toward backend development, APIs, data modelling and full-stack work.</p>
            <p>Most of my learning comes from building: taking an idea, working through its trade-offs, connecting the services and refining the details until the pieces make sense together.</p>
            <div className="about-availability"><span className="about-availability-dot" /> Open to software engineering opportunities · Pune / Remote India</div>
          </div>
          <aside className="about-facts">
            <div className="about-fact"><span>01 / EDUCATION</span><strong>B.Tech, Computer Science &amp; Engineering</strong><small>DBATU · 2026</small></div>
            <div className="about-fact"><span>02 / CURRENT FOCUS</span><strong>Backend-focused full-stack development</strong><small>Node.js · TypeScript · PostgreSQL · React</small></div>
            <div className="about-fact"><span>03 / WORKING STYLE</span><strong>Understand the flow before adding complexity</strong><small>Clear interfaces · maintainable systems · thoughtful details</small></div>
          </aside>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
// 5. CONTACT SECTION & FOOTER
// ─────────────────────────────────────────────────────────────
interface FormData {
  name: string;
  email: string;
  message: string;
}
interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const contactCards = [
  {
    href: "mailto:parasnikum@gmail.com",
    icon: <SiGmail size={15} />,
    label: "Email",
    value: "parasnikum@gmail.com",
    external: false,
  },
  {
    href: "https://github.com/parasnikum",
    icon: <SiGithub size={15} />,
    label: "GitHub",
    value: "github.com/parasnikum",
    external: true,
  },
  {
    href: "https://linkedin.com/in/parasnikum",
    icon: <FaLinkedin size={15} />,
    label: "LinkedIn",
    value: "linkedin.com/in/parasnikum",
    external: true,
  },
  {
    href: "#",
    icon: <FaMapMarkerAlt size={13} />,
    label: "Location",
    value: "Pune, Maharashtra, India",
    external: false,
  },
];

function ContactSection() {
  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [loading, setLoading] = useState(false);

  const validate = (): boolean => {
    const errs: FormErrors = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!form.email.trim()) errs.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      errs.email = "Enter a valid email";
    if (!form.message.trim()) errs.message = "Message is required";
    else if (form.message.trim().length < 8)
      errs.message = "Message must be at least 8 characters";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    setSubmitError("");

    try {
      const response = await fetch("https://formspree.io/f/xrerjvpw", {
        method: "POST",
        body: JSON.stringify({ ...form, _replyto: form.email }),
        headers: { Accept: "application/json", "Content-Type": "application/json" },
      });
      if (!response.ok) {
        throw new Error("The message could not be sent. Please try again or email me directly.");
      }
      setSubmitted(true);
    } catch {
      setSubmitError("Message could not be sent. Please email parasnikum@gmail.com instead.");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name as keyof FormErrors])
      setErrors({ ...errors, [e.target.name]: undefined });
  };

  return (
    <section id="contact" className="section-spacing bg-[#0B0C0E]">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeader
          label="Contact"
          title="Have something worth building?"
          subtitle="For software engineering roles, product work or a thoughtful technical conversation."
        />

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Streamlined Form */}
          <div className="lg:col-span-7">
            <div className="p-6 rounded-xl bg-[#12141A] border border-white/[0.08]">
              {submitted ? (
                <div className="py-10 text-center space-y-3">
                  <div className="w-11 h-11 rounded-full bg-[#4ADE80]/15 text-[#4ADE80] flex items-center justify-center mx-auto text-lg font-bold">
                    ✓
                  </div>
                  <h3 className="font-syne font-bold text-lg text-white">
                    Message Sent
                  </h3>
                  <p className="text-xs text-[#A1A1AA] max-w-xs mx-auto">
                    Thanks for reaching out. I will get back to you shortly.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setForm({ name: "", email: "", message: "" });
                    }}
                    className="text-xs font-mono text-[#E8643C] underline hover:text-[#d0532e]"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="input-group">
                    <input
                      id="c-name"
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder=" "
                      required
                    />
                    <label htmlFor="c-name">Your Name</label>
                    {errors.name && (
                      <p className="mt-1 text-xs text-[#FB7185] font-mono">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="input-group">
                    <input
                      id="c-email"
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder=" "
                      required
                    />
                    <label htmlFor="c-email">Your Email</label>
                    {errors.email && (
                      <p className="mt-1 text-xs text-[#FB7185] font-mono">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div className="input-group">
                    <textarea
                      id="c-message"
                      name="message"
                      rows={4}
                      value={form.message}
                      onChange={handleChange}
                      placeholder=" "
                      required
                    />
                    <label htmlFor="c-message">Your Message</label>
                    {errors.message && (
                      <p className="mt-1 text-xs text-[#FB7185] font-mono">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {submitError && <p role="alert" className="text-sm text-rose-300">{submitError}</p>}
                  <Button
                    type="submit"
                    variant="primary"
                    disabled={loading}
                    fullWidth
                  >
                    {loading ? "Sending..." : "Send Message →"}
                  </Button>
                </form>
              )}
            </div>
          </div>

          {/* Quick Direct Cards */}
          <div className="lg:col-span-5 space-y-3">
            <div className="p-4 rounded-xl bg-[#12141A] border border-white/[0.08] space-y-1.5">
              <span className="text-[11px] font-mono text-[#A1A1AA] block">
                Open to software engineering opportunities
              </span>
              <p className="text-xs text-[#A1A1AA] leading-relaxed font-sans">
                Available for internships, backend developer roles, and cloud
                infrastructure engineering positions.
              </p>
            </div>

            <div className="space-y-2">
              {contactCards.map((c) => (
                <ContactCard key={c.label} {...c} />
              ))}
            </div>
          </div>
        </div>

        {/* Minimalist Footer */}
        <footer className="mt-16 pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#71717A]">
          <div>
            © {new Date().getFullYear()} Paras Nikum. Simplicity in engineering.
          </div>
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/parasnikum"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              GitHub
            </a>
            <span>•</span>
            <a
              href="mailto:parasnikum@gmail.com"
              className="hover:text-white transition-colors"
            >
              Email
            </a>
            <span>•</span>
            <a href="#hero" className="hover:text-white transition-colors">
              Top ↑
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
// MAIN PAGE
// ─────────────────────────────────────────────────────────────
export default function HomePage() {
  return (
    <div className="bg-[#F6F5F1]">
      <HeroDashboard />
      <ProjectsSection />
      <ServicesSection />
      <ExperienceSection />
      <SkillsSection />
      <AboutSection />
      <ContactSection />
>>>>>>> light-theme
    </div>
  );
}
