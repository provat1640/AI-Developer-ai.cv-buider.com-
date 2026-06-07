import React from "react";
import { CVData } from "@/types/cv";

interface TemplateProps {
  data: CVData;
  themeColor?: "indigo" | "rose" | "emerald" | "slate";
}

export default function ExecutiveClassic({ data, themeColor = "indigo" }: TemplateProps) {
  const { personalDetails, workExperience, education, skills, projects, languages } = data;

  const headerInfo = [
    personalDetails.email && `Email: ${personalDetails.email}`,
    personalDetails.phone && `Phone: ${personalDetails.phone}`,
    personalDetails.location && `Location: ${personalDetails.location}`,
    personalDetails.website && `Website: ${personalDetails.website.replace(/^https?:\/\//, "")}`,
  ]
    .filter(Boolean)
    .join("  |  ");

  const borderClass = {
    indigo: "border-indigo-900",
    rose: "border-rose-900",
    emerald: "border-emerald-900",
    slate: "border-gray-800",
  }[themeColor];

  const titleColorClass = {
    indigo: "text-indigo-700",
    rose: "text-rose-700",
    emerald: "text-emerald-700",
    slate: "text-gray-600",
  }[themeColor];

  const sectionHeaderClass = {
    indigo: "text-indigo-900 border-indigo-900",
    rose: "text-rose-900 border-rose-900",
    emerald: "text-emerald-900 border-emerald-900",
    slate: "text-gray-800 border-gray-800",
  }[themeColor];

  return (
    <div className="w-full max-w-[800px] mx-auto p-12 bg-white text-gray-900 shadow-lg border border-gray-200 font-serif print:shadow-none print:border-none print:p-0">
      {/* Header - Centered and formal */}
      <header className={`text-center mb-8 border-b-2 pb-6 ${borderClass}`}>
        <h1 className="text-3xl font-bold tracking-normal text-gray-900 capitalize font-serif mb-1">
          {personalDetails.firstName || "John"} {personalDetails.lastName || "Doe"}
        </h1>
        <p className={`text-sm font-semibold tracking-widest uppercase mb-3 font-sans ${titleColorClass}`}>
          {personalDetails.jobTitle || "Software Executive"}
        </p>
        {headerInfo && (
          <div className="text-xs text-gray-500 font-sans tracking-wide">
            {headerInfo}
          </div>
        )}
        {personalDetails.summary && (
          <div className="mt-4 max-w-xl mx-auto">
            <p className="text-xs leading-relaxed text-gray-600 font-serif italic text-justify">
              {personalDetails.summary}
            </p>
          </div>
        )}
      </header>

      {/* Main Content */}
      <div className="space-y-6">
        {/* Work Experience */}
        {workExperience && workExperience.length > 0 && (
          <section>
            <h2 className={`text-sm font-bold uppercase tracking-wider border-b pb-1 mb-3 font-sans ${sectionHeaderClass}`}>
              Professional Experience
            </h2>
            <div className="space-y-4">
              {workExperience.map((exp) => (
                <div key={exp.id} className="print-avoid-break">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline">
                    <div className="text-sm font-bold text-gray-900">
                      {exp.position} <span className="font-normal text-gray-600">at {exp.company}</span>
                    </div>
                    <div className="text-xs font-semibold text-gray-500 font-sans sm:text-right">
                      {exp.startDate} &ndash; {exp.current ? "Present" : exp.endDate}
                    </div>
                  </div>
                  {exp.location && (
                    <div className="text-xs text-gray-500 font-sans italic">{exp.location}</div>
                  )}
                  {exp.description && (
                    <div className="mt-1.5 text-xs text-gray-700 leading-relaxed whitespace-pre-line text-justify pl-4 list-disc">
                      {exp.description}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education */}
        {education && education.length > 0 && (
          <section>
            <h2 className={`text-sm font-bold uppercase tracking-wider border-b pb-1 mb-3 font-sans ${sectionHeaderClass}`}>
              Education
            </h2>
            <div className="space-y-4">
              {education.map((edu) => (
                <div key={edu.id} className="print-avoid-break">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline">
                    <div className="text-sm font-bold text-gray-900">
                      {edu.degree}{edu.fieldOfStudy ? `, ${edu.fieldOfStudy}` : ""}
                    </div>
                    <div className="text-xs font-semibold text-gray-500 font-sans sm:text-right">
                      {edu.startDate} &ndash; {edu.current ? "Present" : edu.endDate}
                    </div>
                  </div>
                  <div className="text-xs text-gray-600 font-sans">
                    {edu.school}{edu.location ? ` — ${edu.location}` : ""}
                  </div>
                  {edu.description && (
                    <div className="mt-1 text-xs text-gray-700 leading-relaxed whitespace-pre-line text-justify">
                      {edu.description}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Projects */}
        {projects && projects.length > 0 && (
          <section>
            <h2 className={`text-sm font-bold uppercase tracking-wider border-b pb-1 mb-3 font-sans ${sectionHeaderClass}`}>
              Key Projects
            </h2>
            <div className="space-y-4">
              {projects.map((proj) => (
                <div key={proj.id} className="print-avoid-break">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline">
                    <div className="text-sm font-bold text-gray-900">
                      {proj.name}
                      {proj.link && (
                        <a
                          href={proj.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-normal text-blue-800 hover:underline ml-2 font-sans"
                        >
                          (Link)
                        </a>
                      )}
                    </div>
                    {proj.technologies && proj.technologies.length > 0 && (
                      <div className="text-xs text-gray-500 font-sans font-medium">
                        {proj.technologies.join(", ")}
                      </div>
                    )}
                  </div>
                  {proj.description && (
                    <p className="mt-1 text-xs text-gray-700 leading-relaxed text-justify">
                      {proj.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Grid for Skills and Languages */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-gray-200 pt-4">
          {/* Skills */}
          {skills && skills.length > 0 && (
            <section>
              <h2 className={`text-sm font-bold uppercase tracking-wider border-b pb-1 mb-2 font-sans ${sectionHeaderClass}`}>
                Skills & Expertise
              </h2>
              <div className="text-xs leading-relaxed text-gray-700">
                {skills.map((skill, index) => (
                  <span key={skill.id}>
                    <span className="font-bold">{skill.name}</span>
                    {skill.level && <span className="text-gray-500 font-sans"> ({skill.level})</span>}
                    {index < skills.length - 1 ? ", " : ""}
                  </span>
                ))}
              </div>
            </section>
          )}

          {/* Languages */}
          {languages && languages.length > 0 && (
            <section>
              <h2 className={`text-sm font-bold uppercase tracking-wider border-b pb-1 mb-2 font-sans ${sectionHeaderClass}`}>
                Languages
              </h2>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {languages.map((lang) => (
                  <div key={lang.id}>
                    <span className="font-bold text-gray-900">{lang.name}</span>
                    <span className="text-gray-500 font-sans block">{lang.proficiency}</span>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
