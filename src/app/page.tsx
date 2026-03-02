'use client';

import { ArrowRight, Menu, BarChart2, ShieldCheck, Smartphone, ArrowUpRight, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const navLinks = [
  { name: 'Features', href: '#features' },
  { name: 'How It Works', href: '#how-it-works' },
  { name: 'Contact', href: '#' },
];

const roles = [
  {
    name: 'Admins',
    description: 'Centralize data, generate reports, and manage platform access with a powerful control panel.',
    href: '/login/admin',
    emoji: '⚙️',
    gradient: 'from-cyan-500/10 to-blue-500/10',
    hoverGlow: 'hover:shadow-[0_8px_40px_rgba(6,182,212,0.18)]',
    borderHover: 'hover:border-cyan-300',
    accentDot: 'bg-cyan-400',
  },
  {
    name: 'Teachers',
    description: 'Track attendance in seconds, view class analytics, and manage your assigned lectures.',
    href: '/login/teacher',
    emoji: '🖥️',
    gradient: 'from-blue-500/10 to-indigo-500/10',
    hoverGlow: 'hover:shadow-[0_8px_40px_rgba(59,130,246,0.18)]',
    borderHover: 'hover:border-blue-300',
    accentDot: 'bg-blue-400',
  },
  {
    name: 'Students',
    description: 'Check real-time attendance, view your history, and send present requests instantly.',
    href: '/login/student',
    emoji: '📱',
    gradient: 'from-purple-500/10 to-pink-500/10',
    hoverGlow: 'hover:shadow-[0_8px_40px_rgba(139,92,246,0.18)]',
    borderHover: 'hover:border-purple-300',
    accentDot: 'bg-purple-400',
  },
];

const features = [
  {
    icon: <BarChart2 className="h-6 w-6" />,
    title: 'Real-time Analytics',
    description: 'Get instant insights on class attendance patterns and identify trends at a glance.',
    gradient: 'from-blue-600 to-cyan-500',
    bg: 'bg-gradient-to-br from-blue-50 to-cyan-50',
  },
  {
    icon: <ShieldCheck className="h-6 w-6" />,
    title: 'Secure Data',
    description: 'Enterprise-grade Firebase security rules protect all attendance data and user records.',
    gradient: 'from-emerald-600 to-teal-500',
    bg: 'bg-gradient-to-br from-emerald-50 to-teal-50',
  },
  {
    icon: <Smartphone className="h-6 w-6" />,
    title: 'Mobile-First',
    description: 'Fully responsive design built for every screen — from classroom projectors to phones.',
    gradient: 'from-purple-600 to-pink-500',
    bg: 'bg-gradient-to-br from-purple-50 to-pink-50',
  },
];

export default function Home() {
  const [isClient, setIsClient] = useState(false);
  useEffect(() => { setIsClient(true); }, []);

  return (
    <div className="flex min-h-screen flex-col bg-white font-sans overflow-x-hidden">
      {/* ── Navbar ── */}
      <header className="sticky top-0 z-40 w-full border-b border-slate-200/60 bg-white/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center shadow-md group-hover:shadow-blue-300/40 transition-shadow">
              <svg viewBox="0 0 24 24" fill="white" className="w-5 h-5"><path d="M12 3L1 9l4 2.18v6L12 21l7-3.82v-6l2-1.09V17h2V9L12 3z" /></svg>
            </div>
            <span className="text-xl font-bold text-slate-900">CampusConnect</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link key={link.name} href={link.href} className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-blue-500 hover:after:w-full after:transition-all after:duration-300">
                {link.name}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <Button asChild className="hidden sm:inline-flex bg-gradient-to-r from-slate-900 to-slate-700 hover:from-slate-800 hover:to-slate-600 rounded-xl font-medium shadow-lg shadow-slate-900/10 btn-press">
              <Link href="#how-it-works">Get Started</Link>
            </Button>
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="md:hidden"><Menu className="h-5 w-5" /></Button>
              </SheetTrigger>
              <SheetContent side="right">
                <nav className="flex flex-col gap-5 text-base font-medium mt-10">
                  {navLinks.map((link) => (
                    <Link key={link.name} href={link.href} className="text-slate-600 hover:text-slate-900">{link.name}</Link>
                  ))}
                  <Button asChild className="mt-4 bg-slate-900 hover:bg-slate-800 rounded-lg">
                    <Link href="#how-it-works">Get Started</Link>
                  </Button>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <main className="flex-grow">
        {/* ── Hero Section ── */}
        <section className="relative overflow-hidden py-20 lg:py-32 bg-gradient-animated">
          {/* Animated background blobs */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="absolute -top-32 -right-32 w-[500px] h-[500px] bg-blue-200/30 rounded-full blur-3xl animate-blob" />
            <div className="absolute -bottom-32 -left-32 w-[500px] h-[500px] bg-purple-200/25 rounded-full blur-3xl animate-blob" style={{ animationDelay: '4s' }} />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-200/20 rounded-full blur-3xl animate-blob" style={{ animationDelay: '8s' }} />
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left content */}
              <div className="text-center lg:text-left fade-in-up">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 backdrop-blur-sm border border-blue-100 text-blue-700 text-sm font-medium mb-6 shadow-sm">
                  <Sparkles className="h-3.5 w-3.5" />
                  Smart Attendance Management
                </div>
                <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl md:text-6xl">
                  Smart Attendance,
                  <br />
                  <span className="text-gradient">Simply Managed.</span>
                </h1>
                <p className="mx-auto mt-6 max-w-lg text-lg text-slate-600 leading-relaxed lg:mx-0">
                  An intelligent, real-time solution to streamline attendance tracking for admins, teachers, and students.
                </p>
                <div className="mt-10 flex gap-4 justify-center lg:justify-start flex-wrap">
                  <Button asChild size="lg" className="group rounded-xl text-base font-semibold bg-gradient-to-r from-slate-900 to-slate-700 hover:from-slate-800 hover:to-slate-600 shadow-xl shadow-slate-900/15 btn-press">
                    <Link href="#how-it-works">
                      Choose Your Role
                      <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </Button>
                  <Button asChild size="lg" variant="outline" className="rounded-xl text-base font-semibold border-slate-300 bg-white/60 backdrop-blur-sm hover:bg-white btn-press">
                    <Link href="#features">Learn More</Link>
                  </Button>
                </div>
              </div>

              {/* Right — Animated visual */}
              <div className="relative h-80 lg:h-96 flex items-center justify-center fade-in-up stagger-2">
                <div className="relative w-full max-w-sm mx-auto">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-400/15 to-purple-400/15 rounded-3xl blur-xl animate-pulse-glow" />
                  <div className="relative bg-white/90 backdrop-blur-md border border-white/40 rounded-2xl p-6 shadow-2xl shadow-blue-900/10 animate-float-slow">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center shadow-md shadow-blue-500/20">
                        <span className="text-lg text-white">📊</span>
                      </div>
                      <div>
                        <div className="h-3 w-24 bg-gradient-to-r from-slate-200 to-slate-100 rounded-full" />
                        <div className="h-2.5 w-16 bg-slate-100 rounded-full mt-1.5" />
                      </div>
                      <span className="ml-auto text-xs font-bold bg-gradient-to-r from-green-400 to-emerald-500 text-white px-2.5 py-0.5 rounded-full shadow-sm">Live</span>
                    </div>
                    {[85, 72, 91].map((pct, i) => (
                      <div key={i} className="flex items-center gap-3 mb-3 fade-in-up" style={{ animationDelay: `${(i + 3) * 200}ms` }}>
                        <div className="w-16 h-2.5 bg-slate-100 rounded-full" />
                        <div className="flex-1 h-2.5 bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-blue-500 to-indigo-400 rounded-full animate-progress-fill" style={{ width: `${pct}%`, animationDelay: `${(i + 4) * 200}ms` }} />
                        </div>
                        <span className="text-xs font-bold text-slate-600 w-8 text-right">{pct}%</span>
                      </div>
                    ))}
                    <div className="mt-4 pt-4 border-t border-slate-100/80 flex justify-between items-center">
                      <span className="text-sm text-slate-500">Today's attendance</span>
                      <span className="text-sm font-bold text-gradient">82% avg</span>
                    </div>
                  </div>
                  {/* Floating badge */}
                  <div className="absolute -bottom-3 -right-3 bg-white border border-slate-100 rounded-xl px-3 py-2 shadow-lg flex items-center gap-2 animate-float" style={{ animationDelay: '1s' }}>
                    <span className="text-green-500 text-lg">✓</span>
                    <span className="text-xs font-bold text-slate-700">Attendance Marked</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Role Selection ── */}
        <section id="how-it-works" className="py-20 sm:py-28 bg-white relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <p className="text-sm font-bold text-blue-600 uppercase tracking-widest mb-3">How it works</p>
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Select your role to access your<br />personalized workspace.
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {roles.map((role, index) => (
                <Link
                  key={role.name}
                  href={role.href}
                  className={cn(
                    'group block rounded-2xl border border-slate-200 p-7 transition-all duration-500 hover:-translate-y-2 fade-in-up gradient-border',
                    `bg-gradient-to-br ${role.gradient}`,
                    role.hoverGlow,
                    role.borderHover,
                  )}
                  style={{ animationDelay: `${index * 120}ms` }}
                >
                  <div className="w-14 h-14 rounded-2xl bg-white/80 backdrop-blur-sm border border-white/40 flex items-center justify-center text-2xl mb-5 shadow-sm group-hover:shadow-md transition-shadow group-hover:scale-110 transition-transform duration-300">
                    {role.emoji}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-700 transition-colors flex items-center gap-2">
                    {role.name}
                    <div className={cn('w-2 h-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity', role.accentDot)} />
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{role.description}</p>
                  <div className="mt-5 flex items-center text-sm font-semibold text-blue-600 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-0 group-hover:translate-x-1">
                    Get started <ArrowUpRight className="ml-1 h-4 w-4" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ── Features ── */}
        <section id="features" className="py-20 sm:py-28 bg-gradient-to-b from-slate-50 to-white relative overflow-hidden">
          {/* Subtle background decoration */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-blue-50/50 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="text-center mb-14">
              <p className="text-sm font-bold text-blue-600 uppercase tracking-widest mb-3">Features</p>
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Why Choose CampusConnect?
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {features.map((feature, index) => (
                <div
                  key={feature.title}
                  className={cn(
                    'rounded-2xl border border-slate-100 p-7 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-slate-200/50 fade-in-up group',
                    feature.bg,
                  )}
                  style={{ animationDelay: `${index * 120}ms` }}
                >
                  <div className={cn('w-12 h-12 rounded-xl flex items-center justify-center mb-5 bg-gradient-to-br text-white shadow-lg', feature.gradient)}>
                    {feature.icon}
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-slate-700 transition-colors">{feature.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* ── Footer ── */}
      <footer className="bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-slate-400" suppressHydrationWarning>
            &copy; {isClient ? new Date().getFullYear() : '2026'} CampusConnect. All rights reserved.
          </p>
          <div className="flex gap-6">
            {['About', 'Links', 'Contact'].map(item => (
              <Link key={item} href="#" className="text-sm text-slate-400 hover:text-slate-700 transition-colors">{item}</Link>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
