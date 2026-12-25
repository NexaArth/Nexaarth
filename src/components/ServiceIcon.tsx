import {
  Cloud,
  Compass,
  Cpu,
  Database,
  Globe,
  Layers,
  PenTool,
  Smartphone,
  Workflow,
} from 'lucide-react';
import type { ServiceIconKey } from '../config/servicesData';

interface ServiceIconProps {
  name: ServiceIconKey;
  className?: string;
}

export function ServiceIcon({ name, className = 'w-5 h-5' }: ServiceIconProps) {
  switch (name) {
    case 'globe':
      return <Globe className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'layers':
      return <Layers className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'smartphone':
      return <Smartphone className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'workflow':
      return <Workflow className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'database':
      return <Database className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'cpu':
      return <Cpu className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'compass':
      return <Compass className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'cloud':
      return <Cloud className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'pen-tool':
      return <PenTool className={className} strokeWidth={1.75} aria-hidden="true" />;
  }
}
