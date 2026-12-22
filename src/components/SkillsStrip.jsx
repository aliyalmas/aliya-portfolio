import React from 'react';
import {
  Atom,
  FileCode2,
  Code2,
  Palette,
  Wind,
  Server,
  Database,
  Terminal,
  Table2,
  BarChart3,
  GitBranch,
} from 'lucide-react';
import { SKILLS_DATA } from '../data';
import { FadeUp } from './MotionPrimitives';

const SKILL_ICONS = {
  Atom,
  FileCode2,
  Code2,
  Palette,
  Wind,
  Server,
  Database,
  Terminal,
  Table2,
  BarChart3,
  GitBranch,
};

export default function SkillsStrip() {
  return (
    <section
      aria-label="Technical skills"
      className="border-y border-[#E6DCCF] bg-[#F1E9DF] py-8 sm:py-10"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <FadeUp>
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 sm:gap-x-7">
            {SKILLS_DATA.items.map((skill) => {
              const Icon = SKILL_ICONS[skill.icon] || Code2;
              return (
                <li
                  key={skill.name}
                  className="inline-flex items-center gap-2 text-xs font-medium text-[#6E625A] sm:text-sm"
                >
                  <Icon className="h-4 w-4 text-[#6B7F5E]" aria-hidden="true" />
                  <span>{skill.name}</span>
                </li>
              );
            })}
          </ul>
        </FadeUp>
      </div>
    </section>
  );
}
