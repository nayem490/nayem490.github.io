import type { LucideIcon } from "lucide-react";
import type { BrandName } from "./data/brandPaths";

export type IconSource = LucideIcon | BrandName;

export interface TitledText { title: string; description: string }
export interface Feature extends TitledText { icon: LucideIcon }
export interface Skill { name: string; icon: IconSource }
export interface SkillGroup { title: string; skills: Skill[] }

export interface Project {
  name: string;
  image: string;
  /** Leave a field undefined to show a marked placeholder. */
  description?: string;
  problem?: string;
  technologies?: string[];
  highlights?: string[];
  demoUrl?: string;
  repoUrl?: string;
}
