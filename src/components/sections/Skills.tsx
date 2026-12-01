"use client";

import { skillGroups } from "@/src/data/skills";
import { SectionHeading } from "@/src/components/common/SectionHeading";

export function Skills() {
  const allSkills = skillGroups.flatMap((group) => group.skills);

  return (
    <section id="skills" className="py-24 lg:py-32 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Skills"
          title="Technologies I Work With"
          description="A comprehensive set of tools and technologies I use to build modern web applications."
        />

        <div className="flex flex-wrap gap-3 justify-center">
          {allSkills.map((skill) => (
            <div key={skill.id} className="px-4 py-2 rounded-lg text-sm">
              {skill.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
