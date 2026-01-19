import React from 'react';
import { Briefcase, Cpu, Scale, TrendingUp, Wrench, BookText } from 'lucide-react';

export const getIconForCategory = (category: string) => {
  const iconProps = { className: "w-4 h-4 text-muted-foreground" };
  switch (category?.toLowerCase()) {
    case 'finance':
      return <TrendingUp {...iconProps} />;
    case 'career':
      return <Briefcase {...iconProps} />;
    case 'regulations':
      return <Scale {...iconProps} />;
    case 'skills':
      return <Wrench {...iconProps} />;
    case 'technology':
      return <Cpu {...iconProps} />;
    default:
      return <BookText {...iconProps} />;
  }
};
