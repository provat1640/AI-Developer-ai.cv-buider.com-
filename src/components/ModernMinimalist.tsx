import React from "react";
import { CVData } from "@/types/cv";

interface TemplateProps {
  data: CVData;
  themeColor?: "indigo" | "rose" | "emerald" | "slate";
}

export default function ModernMinimalist({ data, themeColor = "indigo" }: TemplateProps) {
  const { personalDetails, workExperience, education, skills, projects, languages } = data;

  const accentColorClass = {
    indigo: "text-indigo-600",
    rose: "text-rose-600",
    emerald: "text-emerald-600",
    slate: "text-zinc-600",
  }[themeColor];

  return (
    <div className="w-full max-w-[800px] mx-auto p-8 sm:p-12 bg-white text-zinc-800 shadow-lg border border-zinc-100 font-sans print:shadow-none print:border-none print:p-0">
      {/* Header */}
      <header className="mb-8 border-b border-zinc-100 pb-6">
        <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-4">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900 uppercase">
              {personalDetails.firstName || "John"}{" "}
              <span className="text-zinc-500 font-light">
                {personalDetails.lastName || "Doe"}
              </span>
            </h1>
            <p className="text-lg font-medium text-zinc-600 mt-1 tracking-wide">
              {personalDetails.jobTitle || "Software Engineer"}
            </p>
          </div>
          <div className="text-sm text-zinc-500 flex flex-col md:items-end gap-1 font-mono">
            {personalDetails.email && (
              <a href={`mailto:${personalDetails.email}`} className="hover:underline">
                {personalDetails.email}
              </a>
            )}
            {personalDetails.phone && <span>{personalDetails.phone}</span>}
            {personalDetails.location && <span>{personalDetails.location}</span>}
            {personalDetails.website && (
              <a href={personalDetails.website} target="_blank" rel="noopener noreferrer" className="hover:underline">
                {personalDetails.website.replace(/^https?:\/\//, "")}
              </a>
            )}
          </div>
        </div>
        {personalDetails.summary && (
          <div className="mt-6">
            <p className="text-sm leading-relaxed text-zinc-600 font-light italic">
              {personalDetails.summary}
            </p>
          </div>
        )}
      </header>

      {/* Main Content */}
      <div className="space-y-8">
        {/* Work Experience */}
        {workExperience && workExperience.length > 0 && (
          <section>
            <h2 className={`text-xs font-semibold uppercase tracking-[0.2em] mb-4 border-b border-zinc-100 pb-1 ${accentColorClass}`}>
              Experience
            </h2>
            <div className="space-y-6">
              {workExperience.map((exp) => (
                <div key={exp.id} className="group print-avoid-break">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1">
                    <div>
                      <h3 className="text-base font-semibold text-zinc-900">{exp.position}</h3>
                      <p className="text-sm font-medium text-zinc-600">
                        {exp.company}
                        {exp.location && <span className="text-zinc-400 font-normal"> &bull; {exp.location}</span>}
                      </p>
                    </div>
                    <div className="text-xs text-zinc-400 font-mono sm:text-right mt-1">
                      {exp.startDate} &ndash; {exp.current ? "Present" : exp.endDate}
                    </div>
                  </div>
                  {exp.description && (
                    <div className="mt-2 text-sm text-zinc-600 font-light leading-relaxed whitespace-pre-line">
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
            <h2 className={`text-xs font-semibold uppercase tracking-[0.2em] mb-4 border-b border-zinc-100 pb-1 ${accentColorClass}`}>
              Education
            </h2>
            <div className="space-y-6">
              {education.map((edu) => (
                <div key={edu.id} className="print-avoid-break">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1">
                    <div>
                      <h3 className="text-base font-semibold text-zinc-900">
                        {edu.degree}{edu.fieldOfStudy ? ` in ${edu.fieldOfStudy}` : ""}
                      </h3>
                      <p className="text-sm font-medium text-zinc-600">
                        {edu.school}
                        {edu.location && <span className="text-zinc-400 font-normal"> &bull; {edu.location}</span>}
                      </p>
                    </div>
                    <div className="text-xs text-zinc-400 font-mono sm:text-right mt-1">
                      {edu.startDate} &ndash; {edu.current ? "Present" : edu.endDate}
                    </div>
                  </div>
                  {edu.description && (
                    <div className="mt-2 text-sm text-zinc-600 font-light leading-relaxed whitespace-pre-line">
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
            <h2 className={`text-xs font-semibold uppercase tracking-[0.2em] mb-4 border-b border-zinc-100 pb-1 ${accentColorClass}`}>
              Projects
            </h2>
            <div className="space-y-6">
              {projects.map((proj) => (
                <div key={proj.id} className="print-avoid-break">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1">
                    <h3 className="text-base font-semibold text-zinc-900 flex items-center gap-2">
                      {proj.name}
                      {proj.link && (
                        <a
                          href={proj.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-mono font-normal text-zinc-400 hover:text-zinc-600 hover:underline"
                        >
                          [link]
                        </a>
                      )}
                    </h3>
                    {proj.technologies && proj.technologies.length > 0 && (
                      <div className="text-[11px] font-mono text-zinc-400">
                        {proj.technologies.join(", ")}
                      </div>
                    )}
                  </div>
                  {proj.description && (
                    <p className="mt-1 text-sm text-zinc-600 font-light leading-relaxed">
                      {proj.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Grid for Skills and Languages */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-zinc-100 pt-6">
          {/* Skills */}
          {skills && skills.length > 0 && (
            <section>
              <h2 className={`text-xs font-semibold uppercase tracking-[0.2em] mb-3 ${accentColorClass}`}>
                Skills
              </h2>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill.id}
                    className="inline-flex items-center px-2.5 py-1 rounded border border-zinc-100 text-xs font-medium text-zinc-700 bg-zinc-50"
                  >
                    {skill.name}
                    {skill.level && (
                      <span className="text-[10px] text-zinc-400 ml-1.5 font-normal">
                        ({skill.level})
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </section>
          )}

          {/* Languages */}
          {languages && languages.length > 0 && (
            <section>
              <h2 className={`text-xs font-semibold uppercase tracking-[0.2em] mb-3 ${accentColorClass}`}>
                Languages
              </h2>
              <div className="grid grid-cols-2 gap-2">
                {languages.map((lang) => (
                  <div key={lang.id} className="text-sm">
                    <span className="font-semibold text-zinc-800">{lang.name}</span>
                    <span className="text-xs text-zinc-400 block">{lang.proficiency}</span>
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

