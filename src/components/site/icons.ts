import {
  BadgeDollarSign, Boxes, BrainCircuit, Building2, Church, Cloud, Code2, Compass, Factory, GraduationCap, HeartPulse, Landmark,
  Palette, ShoppingBag, Smartphone, Sparkles, Truck, Utensils, type LucideIcon, type LucideProps,
} from "lucide-react";
import { createElement } from "react";
import type { industryIcons } from "@/lib/content";

export const INDUSTRY_ICONS: Record<(typeof industryIcons)[number], LucideIcon> = {
  health: HeartPulse,
  property: Building2,
  retail: ShoppingBag,
  education: GraduationCap,
  finance: Landmark,
  faith: Church,
  manufacturing: Factory,
  services: Utensils,
  logistics: Truck,
  government: Boxes,
};

const SERVICE_ICONS: [RegExp, LucideIcon][] = [
  [/consult|strategy/i, Compass],
  [/web|site/i, Code2],
  [/mobile|desktop|app/i, Smartphone],
  [/enterprise|system/i, Boxes],
  [/pay|fintech/i, BadgeDollarSign],
  [/ai|automation/i, BrainCircuit],
  [/ui|ux|brand|design/i, Palette],
  [/cloud|support|host/i, Cloud],
];

export const serviceIcon = (title: string): LucideIcon => SERVICE_ICONS.find(([re]) => re.test(title))?.[1] ?? Sparkles;

/** Renders the icon that matches a service title. */
export function ServiceIcon({ title, ...props }: { title: string } & LucideProps) {
  return createElement(serviceIcon(title), props);
}
