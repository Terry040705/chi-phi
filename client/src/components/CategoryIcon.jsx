import {
  Utensils,
  Car,
  ShoppingBag,
  Gamepad2,
  BookOpen,
  HeartPulse,
  Home,
  Zap,
  MoreHorizontal,
  Briefcase,
  Store,
  Laptop,
  TrendingUp,
  Gift,
  PlusCircle,
  Tag,
  Heart,
} from 'lucide-react';

const ICON_MAP = {
  utensils: Utensils,
  car: Car,
  'shopping-bag': ShoppingBag,
  'gamepad-2': Gamepad2,
  'book-open': BookOpen,
  'heart-pulse': HeartPulse,
  home: Home,
  zap: Zap,
  'more-horizontal': MoreHorizontal,
  briefcase: Briefcase,
  store: Store,
  laptop: Laptop,
  'trending-up': TrendingUp,
  gift: Gift,
  'plus-circle': PlusCircle,
  heart: Heart,
  tag: Tag,
};

export const AVAILABLE_ICONS = Object.keys(ICON_MAP);

export function CategoryIcon({ name, className = 'w-4 h-4', style }) {
  const Icon = ICON_MAP[name] || Tag;
  return <Icon className={className} style={style} />;
}
