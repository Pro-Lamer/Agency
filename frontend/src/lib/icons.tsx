import {
  BarChart3,
  Briefcase,
  Compass,
  House,
  Layers3,
  LayoutGrid,
  LineChart,
  Mail,
  Search,
  Target,
  Users,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { IconName } from '../types/content';

const iconMap: Record<IconName, LucideIcon> = {
  barChart3: BarChart3,
  briefcase: Briefcase,
  compass: Compass,
  house: House,
  layers3: Layers3,
  layoutGrid: LayoutGrid,
  lineChart: LineChart,
  mail: Mail,
  search: Search,
  target: Target,
  users: Users,
};

export function getIcon(name: IconName) {
  return iconMap[name];
}
