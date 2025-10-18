"use client";

import { type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BarChart3,
  Bot,
  Contact2,
  LineChart,
  Puzzle,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const services = [
  {
    title: "Workflow Automation",
    description:
      "Map and automate critical business workflows with custom AI copilots, orchestration, and human-in-the-loop review.",
    icon: Sparkles,
  },
  {
    title: "AI Chatbots",
    description:
      "Deploy conversational agents trained on your knowledge base that respond instantly and keep getting smarter.",
    icon: Bot,
  },
  {
    title: "Data Insights",
    description:
      "Visualize KPIs in real-time dashboards and surface actionable insights powered by AI-driven analytics.",
    icon: BarChart3,
  },
  {
    title: "Custom Integrations",
    description:
      "Connect CRMs, ERPs, and SaaS tools with purpose-built connectors and APIs tailored to your stack.",
    icon: Puzzle,
  },
];

const caseStudies = [
  {
    client: "Nova Logistics",
    result: "Reduced manual ticket triage by 80% with AI routing and automation.",
    highlight: "80% less manual work",
  },
  {
    client: "Atlas Finance",
    result:
      "Delivered real-time compliance monitoring with intelligent anomaly detection dashboards.",
    highlight: "3x faster reporting",
  },
  {
    client: "Beacon Health",
    result:
      "Implemented patient support copilot to cut response times from hours to minutes.",
    highlight: "5 min avg response",
  },
];

const springFade = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 20,
      delay: i * 0.08,
    },
  }),
};

function SectionShell({
  id,
  className,
  children,
}: {
  id: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className={cn("relative mx-auto w-full max-w-6xl px-6 py-24", className)}
    >
      {children}
    </section>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <motion.div
      variants={springFade}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "0px 0px -80px" }}
      className="mx-auto mb-14 max-w-2xl text-center"
      custom={0.3}
    >
      <span className="mb-3 inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
        {eyebrow}
      </span>
      <h2 className="text-3xl font-semibold text-white sm:text-4xl">{title}</h2>
      <p className="mt-4 text-base text-white/70 sm:text-lg">{description}</p>
    </motion.div>
  );
}

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden">
      <DecorativeBackground />
      <Header />
      <main className="z-10 flex flex-1 flex-col">
        <HeroSection />
        <ServicesSection />
        <CaseStudiesSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

function DecorativeBackground() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <div className="absolute -left-32 top-10 h-72 w-72 rounded-full bg-cyan-400/20 blur-[90px]" />
      <div className="absolute right-0 top-32 h-96 w-96 rounded-full bg-violet-500/20 blur-[120px]" />
      <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-cyan-400/15 blur-[120px]" />
    </div>
  );
}

function Header() {
  return (
    <header className="z-20 border-b border-white/5 bg-black/20 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-tr from-cyan-400/60 via-blue-500/70 to-violet-500/70 text-white shadow-lg">
            <Sparkles className="h-6 w-6" />
          </div>
          <div>
            <p className="text-lg font-semibold tracking-tight text-white">
              OptimizIQ
            </p>
            <p className="text-xs text-white/60">
              Automations built for scale & human impact
            </p>
          </div>
        </div>
        <div className="hidden items-center gap-4 md:flex">
          <a href="#services" className="text-sm text-white/70 hover:text-white">
            Services
          </a>
          <a
            href="#case-studies"
            className="text-sm text-white/70 hover:text-white"
          >
            Case Studies
          </a>
          <a href="#about" className="text-sm text-white/70 hover:text-white">
            About
          </a>
          <a href="#contact" className="text-sm text-white/70 hover:text-white">
            Contact
          </a>
        </div>
        <Button asChild size="sm" className="hidden md:inline-flex">
          <a href="mailto:hello@optimiziq.ai">Book a Discovery Call</a>
        </Button>
        <Button
          asChild
          size="sm"
          variant="outline"
          className="md:hidden border-white/20 bg-white/10"
        >
          <a href="#contact">Contact</a>
        </Button>
      </div>
    </header>
  );
}

function HeroSection() {
  return (
    <SectionShell id="hero" className="pt-20 md:pt-28">
      <div className="grid items-center gap-16 md:grid-cols-[1.15fr_1fr]">
        <motion.div
          variants={springFade}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.3em] text-white/70">
            <span className="h-2 w-2 rounded-full bg-cyan-400" />
            Future-ready automation
          </div>
          <h1 className="text-4xl font-semibold leading-[1.1] text-white sm:text-5xl md:text-6xl">
            Automate Smarter with AI
          </h1>
          <p className="max-w-xl text-base text-white/75 sm:text-lg">
            We help businesses scale with intelligent automation workflows,
            human-centered AI copilots, and data-rich insights. Launch fast, stay
            secure, and keep your teams focused on high-impact work.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Button size="lg" asChild>
              <a href="#contact">
                <span>Get a Free Demo</span>
                <ArrowUpRight className="ml-2 h-5 w-5" aria-hidden />
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="#case-studies">View Case Studies</a>
            </Button>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-sm text-white/60">
            <span className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-cyan-300" />
              ISO-aligned security posture
            </span>
            <span className="flex items-center gap-2">
              <Contact2 className="h-4 w-4 text-violet-300" />
              Dedicated success partner
            </span>
          </div>
        </motion.div>

        <motion.div
          variants={springFade}
          initial="hidden"
          animate="visible"
          custom={0.5}
          className="relative mx-auto flex w-full max-w-[420px] justify-center"
        >
          <motion.div
            animate={{
              rotate: [0, 2, -2, 0],
              scale: [1, 1.02, 0.98, 1],
            }}
            transition={{ repeat: Infinity, duration: 12, ease: "easeInOut" }}
            className="relative aspect-square w-full max-w-[360px]"
          >
            <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-cyan-500/60 via-blue-500/50 to-violet-600/60 blur-[60px]" />
            <div className="relative z-10 flex h-full flex-col justify-between rounded-[2.5rem] border border-white/10 bg-black/40 p-8 shadow-[0_40px_80px_-60px_rgba(94,234,212,0.9)] backdrop-blur-xl">
              <div className="space-y-4">
                <p className="text-sm uppercase tracking-[0.35em] text-cyan-200/80">
                  OptimizIQ Orbit
                </p>
                <h3 className="text-2xl font-semibold text-white">
                  Mission Control
                </h3>
                <p className="text-sm text-white/60">
                  Unified automation console with live ops visibility, approval
                  workflows, and adaptive AI copilots.
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <div className="flex items-center justify-between text-xs uppercase text-white/50">
                  <span>Automation Flow</span>
                  <span>Live</span>
                </div>
                <div className="mt-4 flex items-center gap-3">
                  <div className="flex-1 rounded-full bg-white/10 p-2">
                    <div className="h-1.5 w-full rounded-full bg-gradient-to-r from-cyan-400 to-violet-400" />
                  </div>
                  <span className="text-sm font-semibold text-white">92%</span>
                </div>
                <div className="mt-6 grid grid-cols-2 gap-3 text-xs text-white/60">
                  <DataPill label="Tasks automated" value="1.2k" />
                  <DataPill label="Human review" value="12%" />
                  <DataPill label="Integrations" value="14" />
                  <DataPill label="Time saved" value="487 hrs" />
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </SectionShell>
  );
}

function DataPill({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-black/30 px-3 py-3 text-white">
      <p className="text-[10px] uppercase tracking-[0.2em] text-white/50">
        {label}
      </p>
      <p className="mt-1 text-sm font-semibold">{value}</p>
    </div>
  );
}

function ServicesSection() {
  return (
    <SectionShell id="services">
      <SectionHeading
        eyebrow="Services"
        title="Automations crafted for your operating model"
        description="Deploy modular AI systems engineered for scale, maintainability, and human-centered collaboration."
      />
      <motion.div
        className="grid gap-6 md:grid-cols-2"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "0px 0px -120px" }}
      >
        {services.map((service, index) => (
          <motion.div key={service.title} variants={springFade} custom={index}>
            <Card className="h-full">
              <CardHeader className="flex items-start gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-cyan-200">
                  <service.icon className="h-6 w-6" aria-hidden />
                </span>
                <div>
                  <CardTitle>{service.title}</CardTitle>
                  <CardDescription>{service.description}</CardDescription>
                </div>
              </CardHeader>
              <CardFooter>
                <Button
                  variant="ghost"
                  className="px-0 text-sm font-semibold text-cyan-200 hover:text-white"
                  asChild
                >
                  <a href="mailto:hello@optimiziq.ai">
                    Schedule a walkthrough
                    <ArrowUpRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </CardFooter>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </SectionShell>
  );
}

function CaseStudiesSection() {
  return (
    <SectionShell id="case-studies">
      <SectionHeading
        eyebrow="Case Studies"
        title="Proof that intelligent automation compounds"
        description="We embed with your teams to co-design automation that unlocks measurable business outcomes."
      />
      <motion.div
        className="grid gap-6 md:grid-cols-3"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "0px 0px -160px" }}
      >
        {caseStudies.map((study, index) => (
          <motion.div key={study.client} variants={springFade} custom={index}>
            <Card className="h-full bg-gradient-to-b from-white/8 to-white/2">
              <CardHeader className="space-y-4">
                <span className="text-xs font-semibold uppercase tracking-[0.3em] text-white/60">
                  {study.client}
                </span>
                <CardTitle className="text-2xl text-white">
                  {study.highlight}
                </CardTitle>
                <CardDescription className="text-base leading-relaxed text-white/70">
                  {study.result}
                </CardDescription>
              </CardHeader>
              <CardFooter className="justify-start">
                <Button
                  variant="ghost"
                  className="px-0 text-sm font-semibold text-cyan-200 hover:text-white"
                  asChild
                >
                  <a href="mailto:hello@optimiziq.ai">
                    Request the full story
                    <ArrowUpRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </CardFooter>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </SectionShell>
  );
}

function AboutSection() {
  return (
    <SectionShell id="about">
      <div className="grid gap-10 md:grid-cols-[1.1fr_0.9fr] md:items-center">
        <motion.div
          variants={springFade}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "0px 0px -100px" }}
          className="space-y-6"
        >
          <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
            Our mission
          </span>
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">
            At OptimizIQ, we believe in automating intelligently, not blindly.
          </h2>
          <p className="text-base text-white/70 sm:text-lg">
            Strategy-first automation means understanding the human workflows
            that drive your business. We co-create frameworks that combine
            research-backed design, robust engineering, and AI governance so the
            technology adapts to your people&mdash;not the other way around.
          </p>
          <ul className="grid gap-3 text-sm text-white/60 sm:grid-cols-2">
            <li className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <strong className="block text-white">Multi-disciplinary team</strong>
              Automation architects, ML engineers, and change management leads
            </li>
            <li className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <strong className="block text-white">Trusted methodology</strong>
              Discovery sprints, design systems, and iterative experimentation
            </li>
          </ul>
        </motion.div>
        <motion.div
          variants={springFade}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "0px 0px -100px" }}
          custom={0.4}
          className="relative"
        >
          <div className="absolute -inset-6 rounded-3xl bg-gradient-to-r from-cyan-400/20 via-blue-500/10 to-violet-500/20 blur-3xl" />
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-black/40 p-8 backdrop-blur-lg">
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
              className="space-y-6"
            >
              <h3 className="text-lg font-semibold text-white">
                Collaboration snapshot
              </h3>
              <div className="space-y-4 text-sm text-white/70">
                <p>
                  Weekly co-design studios, async status updates, and transparent
                  velocity reporting to make sure stakeholders stay aligned.
                </p>
                <p>
                  We ship in tight cycles, validate with real users, and refine
                  based on measurable impact.
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5 text-sm text-white/70">
                <p className="text-xs uppercase tracking-[0.3em] text-cyan-200">
                  Team pulse
                </p>
                <div className="mt-3 flex items-center justify-between">
                  <span>Automation launch readiness</span>
                  <span className="text-base font-semibold text-white">95%</span>
                </div>
                <div className="mt-3 h-2 rounded-full bg-white/10">
                  <div className="h-full w-[95%] rounded-full bg-gradient-to-r from-cyan-400 to-violet-400" />
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </SectionShell>
  );
}

function ContactSection() {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = (formData.get("name") ?? "OptimizIQ Lead").toString().trim();
    const email = (formData.get("email") ?? "").toString().trim();
    const message = (formData.get("message") ?? "").toString().trim();

    const subject = encodeURIComponent(
      `Discovery Call Request from ${name || "OptimizIQ Lead"}`,
    );
    const lines = [
      name ? `Name: ${name}` : null,
      email ? `Email: ${email}` : null,
      "",
      message,
    ].filter(Boolean);
    const body = encodeURIComponent(lines.join("\n"));

    window.location.href = `mailto:hello@optimiziq.ai?subject=${subject}&body=${body}`;
    event.currentTarget.reset();
  };

  return (
    <SectionShell id="contact">
      <motion.div
        variants={springFade}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "0px 0px -140px" }}
        className="grid gap-10 rounded-[2.5rem] border border-white/10 bg-black/40 p-10 shadow-[0_40px_80px_-60px_rgba(94,234,212,0.7)] backdrop-blur-xl md:grid-cols-[1.1fr_0.9fr]"
      >
        <div className="space-y-6">
          <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
            Let&apos;s build together
          </span>
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">
            Ready to prototype your next automation?
          </h2>
          <p className="text-base text-white/70 sm:text-lg">
            Share a few details and our automation architects will reach out
            within 24 hours.
          </p>
          <div className="flex flex-wrap gap-4 text-sm text-white/60">
            <span className="flex items-center gap-2">
              <LineChart className="h-4 w-4 text-cyan-300" />
              Impact-first roadmaps
            </span>
            <span className="flex items-center gap-2">
              <Bot className="h-4 w-4 text-violet-300" />
              AI governance baked in
            </span>
          </div>
          <Button asChild variant="outline" size="sm" className="border-white/20">
            <a
              href="https://cal.com/optimiziq/discovery"
              target="_blank"
              rel="noreferrer"
            >
              Book a Discovery Call
              <ArrowUpRight className="ml-2 h-4 w-4" />
            </a>
          </Button>
        </div>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <label htmlFor="name" className="text-sm text-white/70">
                Name
              </label>
              <Input id="name" name="name" placeholder="Alex Morgan" required />
            </div>
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm text-white/70">
                Email
              </label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="alex@company.com"
                required
              />
            </div>
          </div>
          <div className="space-y-2">
            <label htmlFor="message" className="text-sm text-white/70">
              Project goals
            </label>
            <Textarea
              id="message"
              name="message"
              placeholder="Share the workflows or customer journeys you want to transform."
              required
            />
          </div>
          <Button type="submit" className="w-full">
            Send Message
            <ArrowUpRight className="ml-2 h-4 w-4" />
          </Button>
          <p className="text-xs text-white/60">
            Submissions route directly to our solutions team. We respond within
            one business day.
          </p>
        </form>
      </motion.div>
    </SectionShell>
  );
}

function Footer() {
  return (
    <footer className="z-10 border-t border-white/10 bg-black/40 px-6 py-10">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-6 text-sm text-white/60 md:flex-row">
        <div className="flex flex-col gap-2 text-center md:text-left">
          <span className="text-lg font-semibold text-white">OptimizIQ</span>
          <span>
            © {new Date().getFullYear()} OptimizIQ. All rights reserved.
          </span>
        </div>
        <div className="flex items-center gap-4">
          <SocialLink label="LinkedIn" href="https://www.linkedin.com" />
          <SocialLink label="Twitter/X" href="https://x.com" />
          <SocialLink label="YouTube" href="https://youtube.com" />
        </div>
      </div>
    </footer>
  );
}

function SocialLink({ label, href }: { label: string; href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="rounded-full border border-white/10 px-4 py-2 text-xs uppercase tracking-[0.2em] text-white/60 transition hover:border-cyan-300/60 hover:text-white"
    >
      {label}
    </a>
  );
}
