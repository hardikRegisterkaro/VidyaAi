import {
  BarChart3,
  CalendarDays,
  Check,
  Eye,
  Globe,
  GraduationCap,
  Handshake,
  Lightbulb,
  MessageCircle,
  Presentation,
  Shield,
  Target,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react";

/**
 * The CMS stores icons as lucide component names. Anything unmapped falls back
 * to a neutral glyph rather than crashing the page.
 */
const registry: Record<string, LucideIcon> = {
  BarChart3,
  CalendarDays,
  Check,
  Eye,
  Globe,
  GraduationCap,
  Handshake,
  Lightbulb,
  MessageCircle,
  Presentation,
  Shield,
  Target,
  Users,
  Wrench,
};

export function iconFor(name: string): LucideIcon {
  return registry[name] ?? MessageCircle;
}
