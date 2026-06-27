"use client";

import { useEffect, useState, type MouseEvent } from 'react';
import { motion } from 'framer-motion';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, BarChart3, Bot, BrainCircuit, Check, ChevronRight, Layers3, Play, Sparkles, Zap } from 'lucide-react';

const features = [
  {
    title: 'Signal Engine',
    description: 'Discover buyer intent with AI-grade accuracy before your competition even notices.',
    icon: BrainCircuit,
  },
  {
    title: 'Autopilot Workflows',
    description: 'Launch entire sequences from discovery to close with adaptive orchestration.',
    icon: Layers3,
  },
  {
    title: 'Revenue Copilot',
    description: 'Every rep gets a contextual AI partner that drafts, predicts, and advises.',
    icon: Bot,
  },
];

const workflowSteps = [
  'Capture every signal',
  'Score and route instantly',
  'Generate playbooks in seconds',
  'Close with confidence',
];

const logos = ['Notion', 'Stripe', 'Linear', 'Vercel', 'Ramp', 'OpenAI'];

const integrations = ['Slack', 'HubSpot', 'Salesforce', 'Notion', 'Zapier', 'Stripe'];

const analyticsPoints = [
  'Forecast confidence above 94%',
  'Priority deals routed in seconds',
  'AI-generated next steps for every account',
];

const testimonials = [
  {
    quote: 'Aurelia turned our pipeline into a live operating system. The clarity is unreal.',
    author: 'Maya Chen',
    role: 'VP Revenue, Northstar AI',
  },
  {
    quote: 'Our sales motion feels cinematic now. Every forecast is grounded and fast.',
    author: 'Darius Holt',
    role: 'Head of GTM, Lumen Labs',
  },
  {
    quote: 'It feels like we hired an elite revenue team overnight.',
    author: 'Ava Patel',
    role: 'COO, Helio Cloud',
  },
];

const pricing = [
  {
    name: 'Launch',
    price: '$49',
    description: 'For fast-moving teams building their first AI-native motion.',
    featured: false,
  },
  {
    name: 'Scale',
    price: '$149',
    description: 'For growth companies consolidating revenue operations globally.',
    featured: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    description: 'Advanced governance, compliance, and private deployment support.',
    featured: false,
  },
];

const faqs = [
  {
    question: 'How quickly can a team go live?',
    answer: 'Most revenue teams fully launch within a week thanks to fast onboarding and prebuilt playbooks.',
  },
  {
    question: 'Does Aurelia integrate with our stack?',
    answer: 'Yes. Aurelia connects with CRM, collaboration, finance, and data tools without custom engineering.',
  },
  {
    question: 'Is enterprise security included?',
    answer: 'Enterprise plans include SSO, audit logs, role controls, and private deployment support.',
  },
];

export default function Home() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleTilt = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: x * 8, y: y * -8 });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0 });

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({ duration: 1.2, smoothWheel: true });
    let rafId = 0;

    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };

    rafId = requestAnimationFrame(raf);

    const ctx = gsap.context(() => {
      gsap.from('.reveal-card', {
        y: 36,
        opacity: 0,
        duration: 1,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '#features',
          start: 'top 85%',
        },
      });

      gsap.from('.flow-card', {
        y: 28,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '#workflow',
          start: 'top 80%',
        },
      });
    });

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      ctx.revert();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);
  return (
    <main className="min-h-screen bg-[#050505] text-slate-100">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.16),_transparent_28%),radial-gradient(circle_at_80%_0%,_rgba(168,85,247,0.2),_transparent_28%),linear-gradient(135deg,_rgba(2,6,23,0.9),_rgba(5,5,5,1))]" />
        <div className="absolute left-1/2 top-20 h-72 w-72 -translate-x-1/2 rounded-full bg-cyan-400/20 blur-3xl" />
        <div className="absolute right-0 top-40 h-96 w-96 rounded-full bg-violet-500/20 blur-[140px]" />
      </div>

      <header className="sticky top-0 z-50 border-b border-white/10 bg-black/40 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <div className="flex items-center gap-3 text-sm font-semibold tracking-[0.3em] text-slate-200 uppercase">
            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-cyan-400/40 bg-cyan-400/10 text-cyan-300">
              <Sparkles size={16} />
            </div>
            AURELIA OS
          </div>
          <div className="hidden items-center gap-8 text-sm text-slate-400 md:flex">
            <a href="#features" className="transition hover:text-white">Features</a>
            <a href="#workflow" className="transition hover:text-white">Workflow</a>
            <a href="#pricing" className="transition hover:text-white">Pricing</a>
          </div>
          <a href="#cta" className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-white transition hover:border-cyan-400/40 hover:bg-cyan-400/10">
            Book demo
          </a>
        </nav>
      </header>

      <section className="relative mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-6 py-24 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-[1.06fr_0.94fr]">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="max-w-2xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-sm text-cyan-200">
              <Zap size={14} />
              New • AI Sales Operating System for modern revenue teams
            </div>
            <h1 className="text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
              The AI engine that runs your revenue machine.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-400">
              Replace fragmented spreadsheets, scattered notes, and guesswork with one premium operating system that turns every signal into momentum.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <motion.a whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} href="#cta" className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:bg-cyan-100">
                Start free trial <ArrowRight className="transition group-hover:translate-x-1" size={16} />
              </motion.a>
              <a href="#features" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-white/30 hover:bg-white/10">
                <Play size={16} /> Watch overview
              </a>
            </div>
            <div className="mt-12 flex flex-wrap gap-8 text-sm text-slate-500">
              <div><span className="font-semibold text-white">4.9/5</span> from elite GTM leaders</div>
              <div><span className="font-semibold text-white">3.2x</span> faster forecasting cycles</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15 }}
            onMouseMove={handleTilt}
            onMouseLeave={resetTilt}
            className="relative mx-auto w-full max-w-xl"
            style={{ rotateX: tilt.y, rotateY: tilt.x, transformStyle: 'preserve-3d' }}
          >
            <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-cyan-400/20 via-transparent to-violet-500/20 blur-3xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-4 shadow-[0_0_120px_rgba(34,211,238,0.12)] backdrop-blur-2xl">
              <div className="rounded-[1.4rem] border border-white/10 bg-[#050505]/90 p-4">
                <div className="mb-4 flex items-center justify-between rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.3em] text-slate-400">
                  <span>Revenue OS</span>
                  <span className="text-cyan-300">Live • premium</span>
                </div>
                <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
                  <div className="space-y-4">
                    <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-cyan-400/15 to-violet-500/10 p-4">
                      <div className="mb-3 flex items-center justify-between">
                        <span className="text-sm text-slate-400">Quarter pipeline</span>
                        <span className="text-sm font-semibold text-cyan-300">+38%</span>
                      </div>
                      <div className="flex h-32 items-end gap-2">
                        {[36, 44, 58, 71, 64, 86].map((h, i) => (
                          <div key={i} className="flex-1 rounded-t-full bg-gradient-to-t from-cyan-500 to-violet-500" style={{ height: `${h}%` }} />
                        ))}
                      </div>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                        <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Auto-capture</p>
                        <p className="mt-2 text-2xl font-semibold text-white">142</p>
                        <p className="mt-1 text-sm text-slate-400">new signals</p>
                      </div>
                      <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                        <p className="text-xs uppercase tracking-[0.3em] text-slate-500">AI reply</p>
                        <p className="mt-2 text-2xl font-semibold text-white">97%</p>
                        <p className="mt-1 text-sm text-slate-400">draft accuracy</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-semibold text-white">Copilot</p>
                        <Bot className="text-cyan-300" size={18} />
                      </div>
                      <div className="mt-4 rounded-xl border border-cyan-400/20 bg-cyan-400/10 p-3 text-sm text-slate-300">
                        “Route the enterprise deal to the top playbook and draft a follow-up now.”
                      </div>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                      <div className="flex items-center gap-2 text-sm text-slate-400">
                        <BarChart3 size={16} className="text-violet-300" />
                        Live forecast
                      </div>
                      <div className="mt-4 text-3xl font-semibold text-white">$3.8M</div>
                      <div className="mt-2 h-2 rounded-full bg-white/10">
                        <div className="h-2 w-4/5 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="mb-12 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Elevated workflows</p>
            <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">Everything your team needs to move faster — elegantly.</h2>
          </div>
          <p className="max-w-xl text-slate-400">From signal capture to execution, each surface is designed to feel immediate, intelligent, and effortless.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.article key={feature.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.45, delay: index * 0.08 }} className="reveal-card group rounded-[1.75rem] border border-white/10 bg-white/5 p-7 backdrop-blur-xl transition hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-cyan-400/10">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
                  <Icon size={20} />
                </div>
                <h3 className="mt-6 text-xl font-semibold text-white">{feature.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-400">{feature.description}</p>
                <div className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-cyan-200">
                  Explore <ChevronRight size={16} />
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      <section id="workflow" className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="grid gap-10 rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] p-8 lg:grid-cols-[0.9fr_1.1fr] lg:p-12">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-violet-300">Workflow</p>
            <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">Every motion is orchestrated in real time.</h2>
            <p className="mt-5 max-w-lg text-slate-400">Aurelia builds your go-to-market rhythm around the intelligence already in your business.</p>
            <div className="mt-8 space-y-4">
              {workflowSteps.map((step, index) => (
                <div key={step} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-slate-300">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 to-violet-500 text-xs font-semibold text-black">0{index + 1}</div>
                  {step}
                </div>
              ))}
            </div>
          </div>
          <div className="flow-card rounded-[1.6rem] border border-white/10 bg-[#070707] p-6">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-cyan-400/20 bg-cyan-400/10 p-5">
                <p className="text-sm text-slate-400">Signal density</p>
                <p className="mt-2 text-3xl font-semibold text-white">91%</p>
                <p className="mt-3 text-sm text-slate-400">High-intent engagement captured and contextualized.</p>
              </div>
              <div className="rounded-2xl border border-violet-400/20 bg-violet-400/10 p-5">
                <p className="text-sm text-slate-400">Task completion</p>
                <p className="mt-2 text-3xl font-semibold text-white">3.8x</p>
                <p className="mt-3 text-sm text-slate-400">Higher speed with AI-generated next steps.</p>
              </div>
            </div>
            <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-white">Automations in motion</p>
                <div className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs text-emerald-300">Live</div>
              </div>
              <div className="mt-5 space-y-3">
                {['Research account', 'Draft tailored outreach', 'Prioritize for immediate follow-up'].map((item) => (
                  <div key={item} className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/20 px-3 py-3 text-sm text-slate-300">
                    <Check size={16} className="text-cyan-300" /> {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-8 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-[2rem] border border-white/10 bg-white/5 px-6 py-5 text-sm text-slate-400">
          <p>Trusted by teams at</p>
          <div className="flex flex-wrap gap-6">
            {logos.map((logo) => <span key={logo} className="font-medium tracking-[0.3em] text-slate-300 uppercase">{logo}</span>)}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="grid gap-8 rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] p-8 lg:grid-cols-[0.95fr_1.05fr] lg:p-12">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Integrations</p>
            <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">Plug into the stack you already rely on.</h2>
            <p className="mt-5 max-w-xl text-slate-400">Aurelia fits into your current motion without forcing a migration or governance compromise.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {integrations.map((name) => (
              <div key={name} className="rounded-2xl border border-white/10 bg-black/20 px-4 py-4 text-sm font-medium text-slate-300">
                {name}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="grid gap-8 rounded-[2rem] border border-white/10 bg-white/5 p-8 lg:grid-cols-[1.05fr_0.95fr] lg:p-12">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-violet-300">Analytics</p>
            <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">Live signal intelligence designed for executive clarity.</h2>
            <p className="mt-5 max-w-xl text-slate-400">Every dashboard is a live command center for growth, operations, and forecast confidence.</p>
            <div className="mt-8 space-y-3">
              {analyticsPoints.map((point) => (
                <div key={point} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-slate-300">
                  <Check size={16} className="text-cyan-300" /> {point}
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[1.6rem] border border-cyan-400/20 bg-gradient-to-br from-cyan-400/10 to-violet-500/10 p-6">
            <div className="flex items-center justify-between text-sm text-slate-400">
              <span>Executive summary</span>
              <span className="text-cyan-300">Realtime</span>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                <p className="text-sm text-slate-400">Pipeline health</p>
                <p className="mt-2 text-3xl font-semibold text-white">92%</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                <p className="text-sm text-slate-400">Rep efficiency</p>
                <p className="mt-2 text-3xl font-semibold text-white">+41%</p>
              </div>
            </div>
            <div className="mt-4 rounded-2xl border border-white/10 bg-black/20 p-4">
              <div className="mb-3 flex items-center justify-between text-sm text-slate-400">
                <span>Revenue forecast</span>
                <span className="font-semibold text-white">$4.2M</span>
              </div>
              <div className="h-2 rounded-full bg-white/10">
                <div className="h-2 w-4/5 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="mb-10 text-center">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Testimonials</p>
          <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">High-performing teams choose Aurelia.</h2>
        </div>
        <div className="overflow-hidden">
          <div className="testimonial-track flex w-max gap-6">
            {[...testimonials, ...testimonials].map((item, index) => (
              <div key={`${item.author}-${index}`} className="min-w-[280px] rounded-[1.5rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl sm:min-w-[320px]">
                <p className="text-slate-300">“{item.quote}”</p>
                <div className="mt-8">
                  <p className="font-semibold text-white">{item.author}</p>
                  <p className="text-sm text-slate-500">{item.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="mb-10 text-center">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">FAQ</p>
          <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">Common questions, answered with clarity.</h2>
        </div>
        <div className="mx-auto max-w-3xl space-y-4">
          {faqs.map((item) => (
            <div key={item.question} className="rounded-[1.4rem] border border-white/10 bg-white/5 p-6">
              <h3 className="text-lg font-semibold text-white">{item.question}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-400">{item.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="pricing" className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="mb-10 text-center">
          <p className="text-sm uppercase tracking-[0.35em] text-violet-300">Pricing</p>
          <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">Adopt the premium operating layer your team deserves.</h2>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {pricing.map((plan) => (
            <div key={plan.name} className={`rounded-[1.8rem] border p-8 backdrop-blur-xl ${plan.featured ? 'border-cyan-400/40 bg-cyan-400/10 shadow-[0_0_80px_rgba(34,211,238,0.15)]' : 'border-white/10 bg-white/5'}`}>
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold text-white">{plan.name}</h3>
                {plan.featured ? <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs text-cyan-200">Most popular</span> : null}
              </div>
              <p className="mt-4 text-sm leading-7 text-slate-400">{plan.description}</p>
              <p className="mt-8 text-4xl font-semibold text-white">{plan.price}</p>
              <p className="mt-2 text-sm text-slate-500">per seat / month</p>
              <button className={`mt-8 w-full rounded-full px-4 py-3 text-sm font-semibold transition ${plan.featured ? 'bg-white text-black hover:bg-cyan-100' : 'border border-white/10 bg-black/30 text-white hover:border-cyan-400/30 hover:bg-cyan-400/10'}`}>
                Choose plan
              </button>
            </div>
          ))}
        </div>
      </section>

      <section id="cta" className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="relative overflow-hidden rounded-[2.2rem] border border-cyan-400/20 bg-gradient-to-br from-cyan-400/10 via-black to-violet-500/10 p-10 shadow-[0_0_140px_rgba(34,211,238,0.18)] lg:p-14">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.2),_transparent_30%)]" />
          <div className="relative max-w-3xl">
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Ready to launch</p>
            <h2 className="mt-4 text-3xl font-semibold text-white sm:text-5xl">A premium revenue operating system for teams that want to move like the best.</h2>
            <p className="mt-6 text-lg text-slate-400">Book a private demo and see what your pipeline can look like when every motion is coordinated by AI.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:bg-cyan-100">Schedule a demo <ArrowRight size={16} /></a>
              <a href="#" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-white/30 hover:bg-white/10">Explore platform</a>
            </div>
          </div>
        </div>
      </section>

      <footer className="mx-auto flex max-w-7xl flex-col gap-4 border-t border-white/10 px-6 py-8 text-sm text-slate-500 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <p>© 2026 Aurelia OS. All rights reserved.</p>
        <div className="flex gap-5">
          <a href="#" className="transition hover:text-slate-300">Privacy</a>
          <a href="#" className="transition hover:text-slate-300">Terms</a>
          <a href="#" className="transition hover:text-slate-300">Contact</a>
        </div>
      </footer>
    </main>
  );
}
