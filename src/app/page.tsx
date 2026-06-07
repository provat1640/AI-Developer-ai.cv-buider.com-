import Link from "next/link";
import { Sparkles, FileText, CheckCircle2, Award, Zap, Download } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col relative overflow-hidden antialiased">
      {/* Decorative background blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-500/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-rose-500/10 blur-[120px] pointer-events-none" />

      {/* Navigation Header */}
      <header className="w-full max-w-7xl mx-auto px-6 py-6 flex justify-between items-center z-15">
        <div className="flex items-center gap-2">
          <div className="p-1.5 bg-indigo-600 text-white rounded-lg">
            <Sparkles className="w-5 h-5" />
          </div>
          <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent">
            CVBuilder<span className="text-indigo-500 font-light">.ai</span>
          </span>
        </div>
        <div>
          <Link
            href="/builder"
            className="px-4 py-2 text-sm font-semibold border border-zinc-800 hover:border-zinc-700 bg-zinc-900/60 hover:bg-zinc-900 text-zinc-200 hover:text-white rounded-xl transition-all shadow-sm"
          >
            Launch Builder
          </Link>
        </div>
      </header>

      {/* Main Hero Section */}
      <main className="flex-1 flex flex-col justify-center items-center max-w-6xl mx-auto px-6 py-12 md:py-24 text-center z-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-indigo-500/20 bg-indigo-500/5 text-xs font-semibold text-indigo-400 mb-6 tracking-wide uppercase animate-pulse">
          <Sparkles className="w-3.5 h-3.5" />
          The future of resume building
        </div>

        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-[1.1] mb-6 max-w-4xl bg-gradient-to-b from-white to-zinc-400 bg-clip-text text-transparent">
          Craft the Perfect CV <br className="hidden sm:inline" />
          <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-rose-400 bg-clip-text text-transparent">
            Powered by AI
          </span>
        </h1>

        <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mb-10 leading-relaxed font-light">
          Create job-winning resumes in minutes. Step-by-step guidance, industry-specific templates, and instant professional PDF outputs.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 mb-20">
          <Link
            href="/builder"
            className="px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl shadow-lg shadow-indigo-600/20 hover:shadow-indigo-600/30 transition-all hover:scale-[1.02] flex items-center justify-center gap-2 group text-base"
          >
            Get Started
            <Sparkles className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
          <a
            href="#features"
            className="px-8 py-4 bg-zinc-900 hover:bg-zinc-800/80 text-zinc-300 hover:text-white border border-zinc-800 hover:border-zinc-700 font-bold rounded-xl transition-all flex items-center justify-center gap-2 text-base"
          >
            Explore Features
          </a>
        </div>

        {/* Visual Showcase - Floating Glass Container */}
        <div className="w-full max-w-4xl rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-4 sm:p-6 shadow-2xl shadow-indigo-500/5 backdrop-blur-sm relative mb-24 group">
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
          
          <div className="flex items-center justify-between border-b border-zinc-800/60 pb-3 mb-4">
            <div className="flex gap-1.5">
              <span className="w-3 h-3 rounded-full bg-red-500/50" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/50" />
              <span className="w-3 h-3 rounded-full bg-green-500/50" />
            </div>
            <div className="text-xs text-zinc-500 font-mono">cv-builder-preview.ts</div>
            <div className="w-6" />
          </div>

          <div className="grid grid-cols-3 gap-4 text-left p-2">
            <div className="col-span-1 bg-zinc-950/60 border border-zinc-800/50 rounded-xl p-4 space-y-3 hidden sm:block">
              <div className="h-4 w-2/3 bg-zinc-800 rounded animate-pulse" />
              <div className="h-3 w-full bg-zinc-900 rounded" />
              <div className="h-3 w-5/6 bg-zinc-900 rounded" />
              <div className="space-y-1.5 pt-2">
                <div className="h-2 w-1/2 bg-zinc-800 rounded" />
                <div className="h-2 w-full bg-zinc-900 rounded" />
                <div className="h-2 w-full bg-zinc-900 rounded" />
              </div>
            </div>
            <div className="col-span-3 sm:col-span-2 bg-zinc-950/80 border border-zinc-800/50 rounded-xl p-6 relative overflow-hidden flex flex-col justify-between min-h-[200px]">
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-white tracking-tight">Alex Morgan</h3>
                    <p className="text-xs text-indigo-400 font-medium">Senior Product Designer</p>
                  </div>
                  <span className="px-2 py-0.5 bg-indigo-500/10 text-indigo-400 text-[10px] rounded-full border border-indigo-500/20 font-semibold font-sans tracking-wide uppercase">
                    Modern Minimalist
                  </span>
                </div>
                <div className="h-2.5 w-full bg-zinc-800/80 rounded mb-2" />
                <div className="h-2.5 w-11/12 bg-zinc-800/80 rounded mb-2" />
                <div className="h-2.5 w-4/5 bg-zinc-800/80 rounded" />
              </div>
              <div className="flex justify-between items-center border-t border-zinc-800/60 pt-4 mt-6">
                <div className="flex gap-2">
                  <span className="px-2 py-1 bg-zinc-900 rounded text-[10px] text-zinc-400 font-mono">Figma</span>
                  <span className="px-2 py-1 bg-zinc-900 rounded text-[10px] text-zinc-400 font-mono">React</span>
                  <span className="px-2 py-1 bg-zinc-900 rounded text-[10px] text-zinc-400 font-mono">UI/UX</span>
                </div>
                <span className="text-[10px] text-zinc-500 font-mono">Page 1 of 1</span>
              </div>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <section id="features" className="w-full py-12 border-t border-zinc-900">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-16">
            Everything you need to build a stellar CV
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            <div className="p-6 rounded-2xl border border-zinc-900 bg-zinc-900/20 hover:border-zinc-800 transition-all group">
              <div className="p-3 bg-indigo-500/10 text-indigo-400 rounded-xl w-fit mb-5 group-hover:scale-110 transition-transform">
                <FileText className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Dynamic Form Wizard</h3>
              <p className="text-sm text-zinc-400 leading-relaxed font-light">
                No complex layouts to fiddle with. Just answer structured questions and let the app handle the typesetting.
              </p>
            </div>

            <div className="p-6 rounded-2xl border border-zinc-900 bg-zinc-900/20 hover:border-zinc-800 transition-all group">
              <div className="p-3 bg-rose-500/10 text-rose-400 rounded-xl w-fit mb-5 group-hover:scale-110 transition-transform">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Instant Hot-Swaps</h3>
              <p className="text-sm text-zinc-400 leading-relaxed font-light">
                Instantly swap between premium layouts (Modern Minimalist and Executive Classic) to suit different job roles.
              </p>
            </div>

            <div className="p-6 rounded-2xl border border-zinc-900 bg-zinc-900/20 hover:border-zinc-800 transition-all group">
              <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-xl w-fit mb-5 group-hover:scale-110 transition-transform">
                <Download className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Print & Export PDF</h3>
              <p className="text-sm text-zinc-400 leading-relaxed font-light">
                Tailored print stylesheets ensure your resume exports clean, well-aligned, and perfectly formatted as a standard A4 PDF.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full max-w-7xl mx-auto px-6 py-8 border-t border-zinc-900 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-zinc-500 z-10">
        <p>&copy; {new Date().getFullYear()} CVBuilder.ai. All rights reserved.</p>
        <div className="flex gap-4">
          <Link href="/builder" className="hover:text-zinc-300">Builder</Link>
          <a href="#" className="hover:text-zinc-300">Privacy Policy</a>
          <a href="#" className="hover:text-zinc-300">Terms of Service</a>
        </div>
      </footer>
    </div>
  );
}
