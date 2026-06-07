"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CVData } from "@/types/cv";
import CVWizard from "@/components/CVWizard";
import ModernMinimalist from "@/components/ModernMinimalist";
import ExecutiveClassic from "@/components/ExecutiveClassic";
import { Layout, Sparkles, Printer, RotateCcw, ArrowLeft, Eye } from "lucide-react";

const DEFAULT_CV_DATA: CVData = {
  personalDetails: {
    firstName: "Alex",
    lastName: "Morgan",
    jobTitle: "Senior Product Designer",
    email: "alex.morgan@design.co",
    phone: "+1 (555) 234-5678",
    website: "https://alexmorgan.design",
    location: "New York, NY",
    summary: "Detail-oriented Product Designer with 6+ years of experience crafting beautiful, functional interfaces. Proven track record of leading design systems, improving user engagement, and collaborating with cross-functional engineering teams.",
  },
  workExperience: [
    {
      id: "exp-1",
      company: "DesignCo",
      position: "Lead UI/UX Designer",
      location: "New York, NY",
      startDate: "Mar 2022",
      endDate: "",
      current: true,
      description: "- Formulated design system which scaled brand cohesion across 4 product suites, reducing frontend dev design debt by 30%.\n- Directed design processes from ideation through launch for a new collaborative tool, expanding weekly active users (WAU) by 25%.\n- Mentored 3 junior designers, organizing bi-weekly design reviews and design critique sessions.",
    },
    {
      id: "exp-2",
      company: "Innovate Labs",
      position: "Product Designer",
      location: "Boston, MA",
      startDate: "Jun 2020",
      endDate: "Feb 2022",
      current: false,
      description: "- Designed responsive mobile interfaces for fintech application, increasing conversion rate by 18%.\n- Collaborated on intensive user testing sessions with 50+ participants, identifying 8 critical usability issues resolved prior to release.\n- Created high-fidelity micro-interactions and interactive prototypes for stakeholder pitches.",
    },
  ],
  education: [
    {
      id: "edu-1",
      school: "Rhode Island School of Design",
      degree: "Bachelor of Fine Arts",
      fieldOfStudy: "Industrial & Interaction Design",
      location: "Providence, RI",
      startDate: "Sep 2016",
      endDate: "May 2020",
      current: false,
      description: "Graduated with Honors. Recipient of the Excellence in Design award.",
    },
  ],
  projects: [
    {
      id: "proj-1",
      name: "SaaS Dash Kit",
      description: "A comprehensive design system and UI library for SaaS applications, used by over 500 developers.",
      technologies: ["Figma", "React", "Tailwind CSS"],
      link: "https://github.com/alexm/dash-kit",
    },
  ],
  skills: [
    { id: "skill-1", name: "UI/UX Design", level: "Expert" },
    { id: "skill-2", name: "Figma", level: "Expert" },
    { id: "skill-3", name: "Design Systems", level: "Expert" },
    { id: "skill-4", name: "Prototyping", level: "Advanced" },
    { id: "skill-5", name: "HTML/CSS/React", level: "Intermediate" },
  ],
  languages: [
    { id: "lang-1", name: "English", proficiency: "Native" },
    { id: "lang-2", name: "Spanish", proficiency: "Conversational" },
  ],
};

type TemplateId = "modern" | "executive";

export default function BuilderPage() {
  const [cvData, setCvData] = useState<CVData>(DEFAULT_CV_DATA);
  const [activeTemplate, setActiveTemplate] = useState<TemplateId>("modern");
  const [themeColor, setThemeColor] = useState<"indigo" | "rose" | "emerald" | "slate">("indigo");
  const [isPreviewOnly, setIsPreviewOnly] = useState(false);

  // Load draft on mount
  React.useEffect(() => {
    if (typeof window !== "undefined") {
      const savedDraft = localStorage.getItem("cv_builder_draft");
      if (savedDraft) {
        try {
          setCvData(JSON.parse(savedDraft));
        } catch (err) {
          console.error("[BuilderPage] Failed to parse saved CV draft:", err);
        }
      }
    }
  }, []);

  // Save draft on changes
  React.useEffect(() => {
    if (typeof window !== "undefined" && cvData !== DEFAULT_CV_DATA) {
      localStorage.setItem("cv_builder_draft", JSON.stringify(cvData));
    }
  }, [cvData]);

  const handlePrint = () => {
    window.print();
  };

  const handleReset = () => {
    if (confirm("Are you sure you want to reset the CV to the default placeholder data? This will overwrite your changes.")) {
      setCvData(DEFAULT_CV_DATA);
      if (typeof window !== "undefined") {
        localStorage.removeItem("cv_builder_draft");
      }
    }
  };


  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 flex flex-col antialiased">
      {/* Header - Hidden during print */}
      <header className="bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 py-4 px-6 sticky top-0 z-30 print:hidden transition-colors duration-200">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="p-2 text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg transition-colors"
              title="Back to home"
            >
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <div className="flex items-center gap-2">
              <span className="p-1.5 bg-indigo-600 text-white rounded-lg">
                <Sparkles className="w-4 h-4" />
              </span>
              <h1 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                AI CV Builder <span className="text-indigo-500 font-light">Studio</span>
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Template Selector */}
            <div className="flex items-center bg-zinc-100 dark:bg-zinc-800 p-1 rounded-xl border border-zinc-200 dark:border-zinc-700">
              <button
                onClick={() => setActiveTemplate("modern")}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                  activeTemplate === "modern"
                    ? "bg-white dark:bg-zinc-900 text-indigo-600 dark:text-indigo-400 shadow-sm"
                    : "text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200"
                }`}
              >
                <Layout className="w-3.5 h-3.5" />
                Modern Minimalist
              </button>
              <button
                onClick={() => setActiveTemplate("executive")}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                  activeTemplate === "executive"
                    ? "bg-white dark:bg-zinc-900 text-indigo-600 dark:text-indigo-400 shadow-sm"
                    : "text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200"
                }`}
              >
                <Layout className="w-3.5 h-3.5" />
                Executive Classic
              </button>
            </div>

            {/* Accent Color Selector */}
            <div className="flex items-center gap-1.5 bg-zinc-150 dark:bg-zinc-800 p-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700">
              {(["indigo", "rose", "emerald", "slate"] as const).map((color) => (
                <button
                  key={color}
                  onClick={() => setThemeColor(color)}
                  className={`w-3.5 h-3.5 rounded-full border transition-all ${
                    color === "indigo"
                      ? "bg-indigo-600 border-indigo-700"
                      : color === "rose"
                      ? "bg-rose-600 border-rose-700"
                      : color === "emerald"
                      ? "bg-emerald-600 border-emerald-700"
                      : "bg-zinc-600 border-zinc-750"
                  } ${
                    themeColor === color
                      ? "ring-2 ring-offset-2 ring-indigo-500 scale-110"
                      : "opacity-75 hover:opacity-100"
                  }`}
                  title={`${color} accent`}
                />
              ))}
            </div>

            {/* Preview Toggle for Mobile / Tablets */}
            <button
              onClick={() => setIsPreviewOnly(!isPreviewOnly)}
              className="md:hidden flex items-center gap-1.5 px-3, py-1.5 border border-zinc-200 dark:border-zinc-700 rounded-lg text-xs font-semibold text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
            >
              <Eye className="w-4 h-4" />
              {isPreviewOnly ? "Show Editor" : "Show Preview"}
            </button>

            {/* Reset Button */}
            <button
              onClick={handleReset}
              className="flex items-center gap-1.5 px-3 py-1.5 border border-zinc-200 dark:border-zinc-700 rounded-lg text-xs font-semibold text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              title="Reset data"
            >
              <RotateCcw className="w-4 h-4" />
              Reset
            </button>

            {/* Print / Download PDF */}
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-4 py-1.5 bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-50 dark:hover:bg-zinc-150 text-white dark:text-zinc-900 rounded-lg text-xs font-semibold shadow transition-all hover:shadow-md"
            >
              <Printer className="w-4 h-4" />
              Print CV (PDF)
            </button>
          </div>
        </div>
      </header>

      {/* Workspace Split Layout */}
      <main className="flex-1 max-w-8xl w-full mx-auto p-4 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-6 overflow-hidden">
        {/* Left: Questionnaire Form - Hidden in print or when preview-only on mobile */}
        <section
          className={`flex flex-col h-[calc(100vh-140px)] min-h-[500px] md:flex ${
            isPreviewOnly ? "hidden" : "flex"
          } print:hidden`}
        >
          <CVWizard data={cvData} onChange={setCvData} />
        </section>

        {/* Right: Live Preview Container - Hidden in edit-only on mobile, fills space in print */}
        <section
          className={`flex-1 overflow-y-auto h-[calc(100vh-140px)] min-h-[500px] bg-zinc-150 dark:bg-zinc-900/60 p-4 border border-zinc-200 dark:border-zinc-800 rounded-2xl md:flex flex-col items-center select-none ${
            !isPreviewOnly && "hidden md:flex"
          } print:block print:h-auto print:bg-white print:p-0 print:border-none print:shadow-none`}
        >
          {/* Print Style Injections */}
          <style jsx global>{`
            @page {
              size: auto;
              margin: 20mm 15mm;
            }
            @media print {
              body, html {
                background: white !important;
                color: black !important;
                height: auto !important;
                overflow: visible !important;
              }
              header, section.print\\:hidden, button {
                display: none !important;
              }
              .print\\:block {
                display: block !important;
                padding: 0 !important;
                margin: 0 !important;
                border: none !important;
                width: 100% !important;
              }
              .print-avoid-break {
                break-inside: avoid !important;
              }
            }
          `}</style>

          <div className="w-full flex-1 flex flex-col justify-start print:block">
            {activeTemplate === "modern" ? (
              <ModernMinimalist data={cvData} themeColor={themeColor} />
            ) : (
              <ExecutiveClassic data={cvData} themeColor={themeColor} />
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
