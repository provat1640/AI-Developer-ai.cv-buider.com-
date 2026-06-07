import React, { useState } from "react";
import { CVData, WorkExperience, Education, Skill, Project, Language } from "@/types/cv";
import { z } from "zod";
import {
  User,
  Briefcase,
  GraduationCap,
  Wrench,
  FolderOpen,
  Globe,
  Plus,
  Trash2,
  ChevronLeft,
  ChevronRight,
  Sparkles
} from "lucide-react";

interface CVWizardProps {
  data: CVData;
  onChange: (newData: CVData) => void;
}

type StepId = "personal" | "experience" | "education" | "projects" | "skills" | "languages";

interface AIOptimizeButtonProps {
  text: string;
  onOptimized: (optimizedText: string) => void;
  className?: string;
}

function AIOptimizeButton({ text, onOptimized, className = "" }: AIOptimizeButtonProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleOptimize = async () => {
    if (!text.trim()) {
      alert("Please enter some text to optimize first.");
      return;
    }
    setIsLoading(true);
    setError("");
    try {
      const res = await fetch("/api/generate-cv", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to optimize text.");
      }
      onOptimized(data.optimizedText);
    } catch (err: any) {
      console.error(err);
      setError(err?.message || "Optimization failed.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={`flex flex-col gap-1 items-end ${className}`}>
      <button
        type="button"
        disabled={isLoading}
        onClick={handleOptimize}
        className="flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 hover:text-white dark:hover:text-white bg-indigo-50 dark:bg-indigo-950/40 hover:bg-indigo-600 dark:hover:bg-indigo-600 border border-indigo-200 dark:border-indigo-800/80 hover:border-indigo-600 rounded-lg shadow-sm transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none"
      >
        <Sparkles className={`w-3.5 h-3.5 ${isLoading ? "animate-spin" : ""}`} />
        {isLoading ? "Optimizing..." : "AI Optimize"}
      </button>
      {error && <span className="text-[10px] text-red-500 font-medium">{error}</span>}
    </div>
  );
}

export default function CVWizard({ data, onChange }: CVWizardProps) {
  const [activeStep, setActiveStep] = useState<StepId>("personal");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateField = (field: string, value: string) => {
    let errorMsg = "";
    if (field === "email" && value) {
      const res = z.string().email().safeParse(value);
      if (!res.success) errorMsg = "Please enter a valid email address.";
    } else if (field === "website" && value) {
      let valToTest = value;
      if (!/^https?:\/\//i.test(value)) {
        valToTest = "https://" + value;
      }
      const res = z.string().url().safeParse(valToTest);
      if (!res.success) errorMsg = "Please enter a valid URL (e.g. portfolio.com or https://portfolio.com).";
    } else if ((field === "firstName" || field === "lastName") && !value.trim()) {
      errorMsg = "This field is required.";
    }
    setErrors((prev) => ({ ...prev, [field]: errorMsg }));
  };

  const steps: { id: StepId; label: string; icon: React.ReactNode }[] = [
    { id: "personal", label: "Personal Details", icon: <User className="w-4 h-4" /> },
    { id: "experience", label: "Experience", icon: <Briefcase className="w-4 h-4" /> },
    { id: "education", label: "Education", icon: <GraduationCap className="w-4 h-4" /> },
    { id: "projects", label: "Projects", icon: <FolderOpen className="w-4 h-4" /> },
    { id: "skills", label: "Skills", icon: <Wrench className="w-4 h-4" /> },
    { id: "languages", label: "Languages", icon: <Globe className="w-4 h-4" /> },
  ];

  const updatePersonalDetails = (field: string, value: string) => {
    validateField(field, value);
    onChange({
      ...data,
      personalDetails: {
        ...data.personalDetails,
        [field]: value,
      },
    });
  };

  const handleListChange = <T extends { id: string }>(
    listName: "workExperience" | "education" | "projects" | "skills" | "languages",
    id: string,
    field: keyof T,
    value: any
  ) => {
    const list = data[listName] as any[];
    const updatedList = list.map((item) => {
      if (item.id === id) {
        return { ...item, [field]: value };
      }
      return item;
    });
    onChange({ ...data, [listName]: updatedList });
  };

  const addListItem = (listName: "workExperience" | "education" | "projects" | "skills" | "languages") => {
    let newItem: any;
    const newId = Math.random().toString(36).substring(2, 9);

    if (listName === "workExperience") {
      newItem = {
        id: newId,
        company: "",
        position: "",
        location: "",
        startDate: "",
        endDate: "",
        current: false,
        description: "",
      } as WorkExperience;
    } else if (listName === "education") {
      newItem = {
        id: newId,
        school: "",
        degree: "",
        fieldOfStudy: "",
        location: "",
        startDate: "",
        endDate: "",
        current: false,
        description: "",
      } as Education;
    } else if (listName === "projects") {
      newItem = {
        id: newId,
        name: "",
        description: "",
        technologies: [],
        link: "",
      } as Project;
    } else if (listName === "skills") {
      newItem = {
        id: newId,
        name: "",
        level: "Intermediate",
      } as Skill;
    } else if (listName === "languages") {
      newItem = {
        id: newId,
        name: "",
        proficiency: "Professional",
      } as Language;
    }

    onChange({
      ...data,
      [listName]: [...data[listName], newItem],
    });
  };

  const removeListItem = (
    listName: "workExperience" | "education" | "projects" | "skills" | "languages",
    id: string
  ) => {
    onChange({
      ...data,
      [listName]: (data[listName] as any[]).filter((item) => item.id !== id),
    });
  };

  const currentStepIndex = steps.findIndex((step) => step.id === activeStep);
  const isFirstStep = currentStepIndex === 0;
  const isLastStep = currentStepIndex === steps.length - 1;

  const handleNext = () => {
    if (!isLastStep) {
      setActiveStep(steps[currentStepIndex + 1].id);
    }
  };

  const handlePrev = () => {
    if (!isFirstStep) {
      setActiveStep(steps[currentStepIndex - 1].id);
    }
  };

  return (
    <div className="flex flex-col h-full bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-xl overflow-hidden">
      {/* Wizard Header / Progress indicators */}
      <div className="bg-zinc-50 dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 p-4 sm:p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-indigo-500/10 text-indigo-500 rounded-lg">
              <Sparkles className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-zinc-950 dark:text-zinc-50 tracking-tight">CV Questionnaire</h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">Fill in details step-by-step</p>
            </div>
          </div>
          <div className="text-xs font-mono text-zinc-400 bg-zinc-100 dark:bg-zinc-800 px-2.5 py-1 rounded-md">
            Step {currentStepIndex + 1} of {steps.length}
          </div>
        </div>

        {/* Tabs for quick jumping */}
        <div className="flex overflow-x-auto gap-2 pb-1 scrollbar-thin scrollbar-thumb-zinc-200 dark:scrollbar-thumb-zinc-800">
          {steps.map((step, idx) => {
            const isActive = step.id === activeStep;
            const isCompleted = idx < currentStepIndex;
            return (
              <button
                key={step.id}
                onClick={() => setActiveStep(step.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap transition-all duration-200 ${
                  isActive
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/10"
                    : isCompleted
                    ? "bg-zinc-150 dark:bg-zinc-800/80 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-800"
                    : "text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-300"
                }`}
              >
                {step.icon}
                {step.label}
              </button>
            );
          })}
        </div>

        {/* Global Progress Bar */}
        <div className="w-full bg-zinc-200 dark:bg-zinc-800 h-1.5 rounded-full mt-4 overflow-hidden">
          <div
            className="bg-indigo-600 h-full transition-all duration-300 ease-out"
            style={{ width: `${((currentStepIndex + 1) / steps.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Content Form Body */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {/* STEP 1: Personal Details */}
        {activeStep === "personal" && (
          <div className="space-y-4 animate-fadeIn">
            <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-50 border-b border-zinc-100 dark:border-zinc-800 pb-2">
              Personal Information
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1">First Name</label>
                <input
                  type="text"
                  value={data.personalDetails.firstName}
                  onChange={(e) => updatePersonalDetails("firstName", e.target.value)}
                  placeholder="e.g. John"
                  className={`w-full px-3 py-2 text-sm bg-transparent border ${
                    errors.firstName ? "border-red-500 focus:ring-red-500 focus:border-red-500" : "border-zinc-200 dark:border-zinc-800 focus:ring-indigo-500 focus:border-indigo-500"
                  } rounded-lg focus:outline-none focus:ring-2 text-zinc-800 dark:text-zinc-100`}
                />
                {errors.firstName && <span className="text-[10px] text-red-500 mt-1 block">{errors.firstName}</span>}
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1">Last Name</label>
                <input
                  type="text"
                  value={data.personalDetails.lastName}
                  onChange={(e) => updatePersonalDetails("lastName", e.target.value)}
                  placeholder="e.g. Doe"
                  className={`w-full px-3 py-2 text-sm bg-transparent border ${
                    errors.lastName ? "border-red-500 focus:ring-red-500 focus:border-red-500" : "border-zinc-200 dark:border-zinc-800 focus:ring-indigo-500 focus:border-indigo-500"
                  } rounded-lg focus:outline-none focus:ring-2 text-zinc-800 dark:text-zinc-100`}
                />
                {errors.lastName && <span className="text-[10px] text-red-500 mt-1 block">{errors.lastName}</span>}
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1">Professional Title</label>
                <input
                  type="text"
                  value={data.personalDetails.jobTitle}
                  onChange={(e) => updatePersonalDetails("jobTitle", e.target.value)}
                  placeholder="e.g. Senior Frontend Developer"
                  className="w-full px-3 py-2 text-sm bg-transparent border border-zinc-200 dark:border-zinc-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-zinc-800 dark:text-zinc-100"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1">Email</label>
                <input
                  type="email"
                  value={data.personalDetails.email}
                  onChange={(e) => updatePersonalDetails("email", e.target.value)}
                  placeholder="e.g. john.doe@example.com"
                  className={`w-full px-3 py-2 text-sm bg-transparent border ${
                    errors.email ? "border-red-500 focus:ring-red-500 focus:border-red-500" : "border-zinc-200 dark:border-zinc-800 focus:ring-indigo-500 focus:border-indigo-500"
                  } rounded-lg focus:outline-none focus:ring-2 text-zinc-800 dark:text-zinc-100`}
                />
                {errors.email && <span className="text-[10px] text-red-500 mt-1 block">{errors.email}</span>}
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1">Phone</label>
                <input
                  type="tel"
                  value={data.personalDetails.phone}
                  onChange={(e) => updatePersonalDetails("phone", e.target.value)}
                  placeholder="e.g. +1 (555) 019-2834"
                  className="w-full px-3 py-2 text-sm bg-transparent border border-zinc-200 dark:border-zinc-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-zinc-800 dark:text-zinc-100"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1">Location</label>
                <input
                  type="text"
                  value={data.personalDetails.location}
                  onChange={(e) => updatePersonalDetails("location", e.target.value)}
                  placeholder="e.g. San Francisco, CA"
                  className="w-full px-3 py-2 text-sm bg-transparent border border-zinc-200 dark:border-zinc-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-zinc-800 dark:text-zinc-100"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1">Website / Portfolio</label>
                <input
                  type="text"
                  value={data.personalDetails.website}
                  onChange={(e) => updatePersonalDetails("website", e.target.value)}
                  placeholder="e.g. https://johndoe.dev"
                  className={`w-full px-3 py-2 text-sm bg-transparent border ${
                    errors.website ? "border-red-500 focus:ring-red-500 focus:border-red-500" : "border-zinc-200 dark:border-zinc-800 focus:ring-indigo-500 focus:border-indigo-500"
                  } rounded-lg focus:outline-none focus:ring-2 text-zinc-800 dark:text-zinc-100`}
                />
                {errors.website && <span className="text-[10px] text-red-500 mt-1 block">{errors.website}</span>}
              </div>
              <div className="sm:col-span-2">
                <div className="flex justify-between items-center mb-1">
                  <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400">Professional Summary</label>
                  <AIOptimizeButton
                    text={data.personalDetails.summary}
                    onOptimized={(opt) => updatePersonalDetails("summary", opt)}
                  />
                </div>
                <textarea
                  rows={4}
                  value={data.personalDetails.summary}
                  onChange={(e) => updatePersonalDetails("summary", e.target.value)}
                  placeholder="Summarize your professional profile, skills, and goals..."
                  className="w-full px-3 py-2 text-sm bg-transparent border border-zinc-200 dark:border-zinc-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-zinc-800 dark:text-zinc-100"
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: Work Experience */}
        {activeStep === "experience" && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex justify-between items-center border-b border-zinc-100 dark:border-zinc-800 pb-2">
              <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
                Work Experience
              </h3>
              <button
                type="button"
                onClick={() => addListItem("workExperience")}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg shadow-sm hover:shadow transition-all"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Position
              </button>
            </div>

            {data.workExperience.length === 0 ? (
              <div className="text-center py-8 border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-xl">
                <Briefcase className="w-8 h-8 text-zinc-300 dark:text-zinc-600 mx-auto mb-2" />
                <p className="text-sm text-zinc-500">No work experience added yet.</p>
                <button
                  type="button"
                  onClick={() => addListItem("workExperience")}
                  className="mt-3 text-xs font-semibold text-indigo-600 hover:underline"
                >
                  Add your first position
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                {data.workExperience.map((exp, idx) => (
                  <div
                    key={exp.id}
                    className="p-4 bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-xl relative group space-y-4"
                  >
                    <button
                      type="button"
                      onClick={() => removeListItem("workExperience", exp.id)}
                      className="absolute top-4 right-4 text-zinc-400 hover:text-red-500 p-1 hover:bg-red-50 dark:hover:bg-red-950/20 rounded transition-colors"
                      title="Remove experience"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    <span className="text-xs font-semibold text-indigo-500 font-mono">
                      Position #{idx + 1}
                    </span>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1">Company</label>
                        <input
                          type="text"
                          value={exp.company}
                          onChange={(e) => handleListChange<WorkExperience>("workExperience", exp.id, "company", e.target.value)}
                          placeholder="e.g. Acme Corp"
                          className="w-full px-3 py-1.5 text-sm bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-zinc-800 dark:text-zinc-100"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1">Position</label>
                        <input
                          type="text"
                          value={exp.position}
                          onChange={(e) => handleListChange<WorkExperience>("workExperience", exp.id, "position", e.target.value)}
                          placeholder="e.g. Product Designer"
                          className="w-full px-3 py-1.5 text-sm bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-zinc-800 dark:text-zinc-100"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1">Location</label>
                        <input
                          type="text"
                          value={exp.location}
                          onChange={(e) => handleListChange<WorkExperience>("workExperience", exp.id, "location", e.target.value)}
                          placeholder="e.g. New York, NY"
                          className="w-full px-3 py-1.5 text-sm bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-zinc-800 dark:text-zinc-100"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1">Start Date</label>
                        <input
                          type="text"
                          value={exp.startDate}
                          onChange={(e) => handleListChange<WorkExperience>("workExperience", exp.id, "startDate", e.target.value)}
                          placeholder="e.g. Jan 2024"
                          className="w-full px-3 py-1.5 text-sm bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-zinc-800 dark:text-zinc-100"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1">End Date</label>
                        <input
                          type="text"
                          value={exp.endDate}
                          disabled={exp.current}
                          onChange={(e) => handleListChange<WorkExperience>("workExperience", exp.id, "endDate", e.target.value)}
                          placeholder={exp.current ? "Present" : "e.g. Dec 2025"}
                          className="w-full px-3 py-1.5 text-sm bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-zinc-800 dark:text-zinc-100 disabled:opacity-50"
                        />
                      </div>
                      <div className="flex items-center pt-6">
                        <input
                          type="checkbox"
                          id={`current-job-${exp.id}`}
                          checked={exp.current}
                          onChange={(e) => handleListChange<WorkExperience>("workExperience", exp.id, "current", e.target.checked)}
                          className="rounded border-zinc-300 dark:border-zinc-700 text-indigo-600 focus:ring-indigo-500 h-4 w-4"
                        />
                        <label htmlFor={`current-job-${exp.id}`} className="ml-2 text-xs text-zinc-600 dark:text-zinc-400">
                          I currently work here
                        </label>
                      </div>
                      <div className="sm:col-span-2">
                        <div className="flex justify-between items-center mb-1">
                          <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400">Responsibilities & Accomplishments</label>
                          <AIOptimizeButton
                            text={exp.description}
                            onOptimized={(opt) => handleListChange<WorkExperience>("workExperience", exp.id, "description", opt)}
                          />
                        </div>
                        <textarea
                          rows={3}
                          value={exp.description}
                          onChange={(e) => handleListChange<WorkExperience>("workExperience", exp.id, "description", e.target.value)}
                          placeholder="Describe your role, accomplishments, technologies used, etc..."
                          className="w-full px-3 py-1.5 text-sm bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-zinc-800 dark:text-zinc-100"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* STEP 3: Education */}
        {activeStep === "education" && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex justify-between items-center border-b border-zinc-100 dark:border-zinc-800 pb-2">
              <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
                Education History
              </h3>
              <button
                type="button"
                onClick={() => addListItem("education")}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg shadow-sm hover:shadow transition-all"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Education
              </button>
            </div>

            {data.education.length === 0 ? (
              <div className="text-center py-8 border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-xl">
                <GraduationCap className="w-8 h-8 text-zinc-300 dark:text-zinc-600 mx-auto mb-2" />
                <p className="text-sm text-zinc-500">No education entries added yet.</p>
                <button
                  type="button"
                  onClick={() => addListItem("education")}
                  className="mt-3 text-xs font-semibold text-indigo-600 hover:underline"
                >
                  Add your first degree/school
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                {data.education.map((edu, idx) => (
                  <div
                    key={edu.id}
                    className="p-4 bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-xl relative group space-y-4"
                  >
                    <button
                      type="button"
                      onClick={() => removeListItem("education", edu.id)}
                      className="absolute top-4 right-4 text-zinc-400 hover:text-red-500 p-1 hover:bg-red-50 dark:hover:bg-red-950/20 rounded transition-colors"
                      title="Remove education"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    <span className="text-xs font-semibold text-indigo-500 font-mono">
                      Education #{idx + 1}
                    </span>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1">School / University</label>
                        <input
                          type="text"
                          value={edu.school}
                          onChange={(e) => handleListChange<Education>("education", edu.id, "school", e.target.value)}
                          placeholder="e.g. Stanford University"
                          className="w-full px-3 py-1.5 text-sm bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-zinc-800 dark:text-zinc-100"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1">Degree</label>
                        <input
                          type="text"
                          value={edu.degree}
                          onChange={(e) => handleListChange<Education>("education", edu.id, "degree", e.target.value)}
                          placeholder="e.g. Bachelor of Science"
                          className="w-full px-3 py-1.5 text-sm bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-zinc-800 dark:text-zinc-100"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1">Field of Study</label>
                        <input
                          type="text"
                          value={edu.fieldOfStudy}
                          onChange={(e) => handleListChange<Education>("education", edu.id, "fieldOfStudy", e.target.value)}
                          placeholder="e.g. Computer Science"
                          className="w-full px-3 py-1.5 text-sm bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-zinc-800 dark:text-zinc-100"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1">Location</label>
                        <input
                          type="text"
                          value={edu.location}
                          onChange={(e) => handleListChange<Education>("education", edu.id, "location", e.target.value)}
                          placeholder="e.g. Stanford, CA"
                          className="w-full px-3 py-1.5 text-sm bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-zinc-800 dark:text-zinc-100"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1">Start Date</label>
                        <input
                          type="text"
                          value={edu.startDate}
                          onChange={(e) => handleListChange<Education>("education", edu.id, "startDate", e.target.value)}
                          placeholder="e.g. Sep 2019"
                          className="w-full px-3 py-1.5 text-sm bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-zinc-800 dark:text-zinc-100"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1">End Date</label>
                        <input
                          type="text"
                          value={edu.endDate}
                          disabled={edu.current}
                          onChange={(e) => handleListChange<Education>("education", edu.id, "endDate", e.target.value)}
                          placeholder={edu.current ? "Present" : "e.g. Jun 2023"}
                          className="w-full px-3 py-1.5 text-sm bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-zinc-800 dark:text-zinc-100 disabled:opacity-50"
                        />
                      </div>
                      <div className="flex items-center pt-6">
                        <input
                          type="checkbox"
                          id={`current-edu-${edu.id}`}
                          checked={edu.current}
                          onChange={(e) => handleListChange<Education>("education", edu.id, "current", e.target.checked)}
                          className="rounded border-zinc-300 dark:border-zinc-700 text-indigo-600 focus:ring-indigo-500 h-4 w-4"
                        />
                        <label htmlFor={`current-edu-${edu.id}`} className="ml-2 text-xs text-zinc-600 dark:text-zinc-400">
                          I am currently enrolled
                        </label>
                      </div>
                      <div className="sm:col-span-2">
                        <div className="flex justify-between items-center mb-1">
                          <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400">Relevant Coursework / Extra info</label>
                          <AIOptimizeButton
                            text={edu.description}
                            onOptimized={(opt) => handleListChange<Education>("education", edu.id, "description", opt)}
                          />
                        </div>
                        <textarea
                          rows={2}
                          value={edu.description}
                          onChange={(e) => handleListChange<Education>("education", edu.id, "description", e.target.value)}
                          placeholder="Honors, GPA, specialized research, or coursework..."
                          className="w-full px-3 py-1.5 text-sm bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-zinc-800 dark:text-zinc-100"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* STEP 4: Projects */}
        {activeStep === "projects" && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex justify-between items-center border-b border-zinc-100 dark:border-zinc-800 pb-2">
              <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
                Key Projects
              </h3>
              <button
                type="button"
                onClick={() => addListItem("projects")}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg shadow-sm hover:shadow transition-all"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Project
              </button>
            </div>

            {data.projects.length === 0 ? (
              <div className="text-center py-8 border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-xl">
                <FolderOpen className="w-8 h-8 text-zinc-300 dark:text-zinc-600 mx-auto mb-2" />
                <p className="text-sm text-zinc-500">No projects added yet.</p>
                <button
                  type="button"
                  onClick={() => addListItem("projects")}
                  className="mt-3 text-xs font-semibold text-indigo-600 hover:underline"
                >
                  Add your first project
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                {data.projects.map((proj, idx) => (
                  <div
                    key={proj.id}
                    className="p-4 bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-xl relative group space-y-4"
                  >
                    <button
                      type="button"
                      onClick={() => removeListItem("projects", proj.id)}
                      className="absolute top-4 right-4 text-zinc-400 hover:text-red-500 p-1 hover:bg-red-50 dark:hover:bg-red-950/20 rounded transition-colors"
                      title="Remove project"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    <span className="text-xs font-semibold text-indigo-500 font-mono">
                      Project #{idx + 1}
                    </span>

                    <div className="grid grid-cols-1 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1">Project Name</label>
                        <input
                          type="text"
                          value={proj.name}
                          onChange={(e) => handleListChange<Project>("projects", proj.id, "name", e.target.value)}
                          placeholder="e.g. AI Portfolio Generator"
                          className="w-full px-3 py-1.5 text-sm bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-zinc-800 dark:text-zinc-100"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1">Project Link / URL</label>
                        <input
                          type="text"
                          value={proj.link || ""}
                          onChange={(e) => handleListChange<Project>("projects", proj.id, "link", e.target.value)}
                          placeholder="e.g. https://github.com/johndoe/project"
                          className="w-full px-3 py-1.5 text-sm bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-zinc-800 dark:text-zinc-100"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1">Technologies Used (comma separated)</label>
                        <input
                          type="text"
                          value={proj.technologies.join(", ")}
                          onChange={(e) =>
                            handleListChange<Project>(
                              "projects",
                              proj.id,
                              "technologies",
                              e.target.value.split(",").map((s) => s.trim()).filter(Boolean)
                            )
                          }
                          placeholder="e.g. React, Next.js, Tailwind, Supabase"
                          className="w-full px-3 py-1.5 text-sm bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-zinc-800 dark:text-zinc-100"
                        />
                      </div>
                      <div>
                        <div className="flex justify-between items-center mb-1">
                          <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400">Project Description</label>
                          <AIOptimizeButton
                            text={proj.description}
                            onOptimized={(opt) => handleListChange<Project>("projects", proj.id, "description", opt)}
                          />
                        </div>
                        <textarea
                          rows={2}
                          value={proj.description}
                          onChange={(e) => handleListChange<Project>("projects", proj.id, "description", e.target.value)}
                          placeholder="Summarize what you built, key challenges, and results..."
                          className="w-full px-3 py-1.5 text-sm bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-zinc-800 dark:text-zinc-100"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* STEP 5: Skills */}
        {activeStep === "skills" && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex justify-between items-center border-b border-zinc-100 dark:border-zinc-800 pb-2">
              <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
                Skills & Technologies
              </h3>
              <button
                type="button"
                onClick={() => addListItem("skills")}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg shadow-sm hover:shadow transition-all"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Skill
              </button>
            </div>

            {data.skills.length === 0 ? (
              <div className="text-center py-8 border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-xl">
                <Wrench className="w-8 h-8 text-zinc-300 dark:text-zinc-600 mx-auto mb-2" />
                <p className="text-sm text-zinc-500">No skills added yet.</p>
                <button
                  type="button"
                  onClick={() => addListItem("skills")}
                  className="mt-3 text-xs font-semibold text-indigo-600 hover:underline"
                >
                  Add your first skill
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {data.skills.map((skill, idx) => (
                  <div
                    key={skill.id}
                    className="flex items-center gap-3 p-3 bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-xl relative group"
                  >
                    <div className="flex-1 grid grid-cols-2 gap-3">
                      <div>
                        <input
                          type="text"
                          value={skill.name}
                          onChange={(e) => handleListChange<Skill>("skills", skill.id, "name", e.target.value)}
                          placeholder="e.g. JavaScript"
                          className="w-full px-3 py-1.5 text-sm bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-zinc-800 dark:text-zinc-100"
                        />
                      </div>
                      <div>
                        <select
                          value={skill.level}
                          onChange={(e) => handleListChange<Skill>("skills", skill.id, "level", e.target.value)}
                          className="w-full px-3 py-1.5 text-sm bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-zinc-800 dark:text-zinc-150"
                        >
                          <option value="Beginner">Beginner</option>
                          <option value="Intermediate">Intermediate</option>
                          <option value="Advanced">Advanced</option>
                          <option value="Expert">Expert</option>
                        </select>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeListItem("skills", skill.id)}
                      className="text-zinc-400 hover:text-red-500 p-1 hover:bg-red-50 dark:hover:bg-red-950/20 rounded transition-colors"
                      title="Remove skill"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* STEP 6: Languages */}
        {activeStep === "languages" && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex justify-between items-center border-b border-zinc-100 dark:border-zinc-800 pb-2">
              <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
                Languages
              </h3>
              <button
                type="button"
                onClick={() => addListItem("languages")}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg shadow-sm hover:shadow transition-all"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Language
              </button>
            </div>

            {data.languages.length === 0 ? (
              <div className="text-center py-8 border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-xl">
                <Globe className="w-8 h-8 text-zinc-300 dark:text-zinc-600 mx-auto mb-2" />
                <p className="text-sm text-zinc-500">No languages added yet.</p>
                <button
                  type="button"
                  onClick={() => addListItem("languages")}
                  className="mt-3 text-xs font-semibold text-indigo-600 hover:underline"
                >
                  Add your first language
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {data.languages.map((lang) => (
                  <div
                    key={lang.id}
                    className="flex items-center gap-3 p-3 bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-xl relative group"
                  >
                    <div className="flex-1 grid grid-cols-2 gap-3">
                      <div>
                        <input
                          type="text"
                          value={lang.name}
                          onChange={(e) => handleListChange<Language>("languages", lang.id, "name", e.target.value)}
                          placeholder="e.g. English"
                          className="w-full px-3 py-1.5 text-sm bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-zinc-800 dark:text-zinc-100"
                        />
                      </div>
                      <div>
                        <select
                          value={lang.proficiency}
                          onChange={(e) => handleListChange<Language>("languages", lang.id, "proficiency", e.target.value)}
                          className="w-full px-3 py-1.5 text-sm bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-zinc-800 dark:text-zinc-150"
                        >
                          <option value="Native">Native</option>
                          <option value="Fluent">Fluent</option>
                          <option value="Professional">Professional</option>
                          <option value="Conversational">Conversational</option>
                          <option value="Basic">Basic</option>
                        </select>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeListItem("languages", lang.id)}
                      className="text-zinc-400 hover:text-red-500 p-1 hover:bg-red-50 dark:hover:bg-red-950/20 rounded transition-colors"
                      title="Remove language"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Footer Controls */}
      <div className="bg-zinc-50 dark:bg-zinc-900 border-t border-zinc-200 dark:border-zinc-800 p-4 flex justify-between items-center">
        <button
          type="button"
          disabled={isFirstStep}
          onClick={handlePrev}
          className="flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded-xl transition-all disabled:opacity-30 disabled:pointer-events-none"
        >
          <ChevronLeft className="w-4 h-4" />
          Previous
        </button>

        <button
          type="button"
          disabled={isLastStep}
          onClick={handleNext}
          className="flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-xl shadow-md hover:shadow-lg transition-all disabled:opacity-30 disabled:pointer-events-none"
        >
          Next
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
