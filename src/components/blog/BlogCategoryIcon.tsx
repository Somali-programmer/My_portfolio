import { Code2, Coffee, Cpu, Palette, Tag } from 'lucide-react';
import type { BlogCategory } from '@/types/portfolio';

export function BlogCategoryIcon({
  category,
  className,
}: {
  category: BlogCategory;
  className?: string;
}) {
  switch (category) {
    case 'Engineering':
      return <Code2 className={className} aria-hidden="true" />;
    case 'UI & Design':
      return <Palette className={className} aria-hidden="true" />;
    case 'Tech Industry':
      return <Cpu className={className} aria-hidden="true" />;
    case 'Lifestyle':
      return <Coffee className={className} aria-hidden="true" />;
    default:
      return <Tag className={className} aria-hidden="true" />;
  }
}
