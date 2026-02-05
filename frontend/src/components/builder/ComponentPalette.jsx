import React from 'react';
import { useDraggable } from '@dnd-kit/core';
import { 
  MousePointerClick, 
  Type, 
  TextCursor, 
  ImageIcon, 
  Minus, 
  Square,
  CreditCard,
  AlignHorizontalSpaceAround,
  LayoutGrid,
  // Typography
  Heading,
  AlignLeft,
  Link,
  Tag,
  Code,
  // Form
  FileText,
  CheckSquare,
  Circle,
  ChevronDown,
  // Media
  Video,
  Smile,
  User,
  // Layout
  Rows,
  PanelTop,
  PanelBottom,
  PanelLeft,
  MoveVertical,
  // Interactive
  LayoutList,
  Maximize2,
  MessageSquare,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { COMPONENT_CATEGORIES, COMPONENT_DEFINITIONS } from '@/lib/builderTypes';
import { ScrollArea } from '@/components/ui/scroll-area';

const iconMap = {
  MousePointerClick,
  Type,
  TextCursor,
  ImageIcon,
  Minus,
  Square,
  CreditCard,
  AlignHorizontalSpaceAround,
  LayoutGrid,
  // Typography
  Heading,
  AlignLeft,
  Link,
  Tag,
  Code,
  // Form
  FileText,
  CheckSquare,
  Circle,
  ChevronDown,
  // Media
  Video,
  Smile,
  User,
  // Layout
  Rows,
  PanelTop,
  PanelBottom,
  PanelLeft,
  MoveVertical,
  // Interactive
  LayoutList,
  Maximize2,
  MessageSquare,
};

// Color mapping for component categories
const colorMap = {
  'component-button': 'bg-primary/10 text-primary group-hover:bg-primary/20',
  'component-text': 'bg-foreground/10 text-foreground group-hover:bg-foreground/20',
  'component-input': 'bg-muted text-muted-foreground group-hover:bg-muted/80',
  'component-image': 'bg-success/10 text-success group-hover:bg-success/20',
  'component-divider': 'bg-muted text-muted-foreground group-hover:bg-muted/80',
  'component-container': 'bg-accent/10 text-accent group-hover:bg-accent/20',
  'component-card': 'bg-purple-500/10 text-purple-500 group-hover:bg-purple-500/20',
  'component-flex': 'bg-emerald-500/10 text-emerald-500 group-hover:bg-emerald-500/20',
  'component-grid': 'bg-pink-500/10 text-pink-500 group-hover:bg-pink-500/20',
  // Typography
  'component-heading': 'bg-blue-500/10 text-blue-500 group-hover:bg-blue-500/20',
  'component-link': 'bg-cyan-500/10 text-cyan-500 group-hover:bg-cyan-500/20',
  'component-badge': 'bg-orange-500/10 text-orange-500 group-hover:bg-orange-500/20',
  'component-code': 'bg-slate-500/10 text-slate-500 group-hover:bg-slate-500/20',
  // Form
  'component-checkbox': 'bg-indigo-500/10 text-indigo-500 group-hover:bg-indigo-500/20',
  'component-radio': 'bg-violet-500/10 text-violet-500 group-hover:bg-violet-500/20',
  'component-select': 'bg-teal-500/10 text-teal-500 group-hover:bg-teal-500/20',
  'component-label': 'bg-slate-500/10 text-slate-500 group-hover:bg-slate-500/20',
  // Media
  'component-video': 'bg-red-500/10 text-red-500 group-hover:bg-red-500/20',
  'component-icon': 'bg-yellow-500/10 text-yellow-500 group-hover:bg-yellow-500/20',
  'component-avatar': 'bg-rose-500/10 text-rose-500 group-hover:bg-rose-500/20',
  // Layout
  'component-section': 'bg-sky-500/10 text-sky-500 group-hover:bg-sky-500/20',
  'component-header': 'bg-lime-500/10 text-lime-500 group-hover:bg-lime-500/20',
  'component-footer': 'bg-amber-500/10 text-amber-500 group-hover:bg-amber-500/20',
  'component-sidebar': 'bg-fuchsia-500/10 text-fuchsia-500 group-hover:bg-fuchsia-500/20',
  'component-spacer': 'bg-gray-500/10 text-gray-500 group-hover:bg-gray-500/20',
  // Interactive
  'component-accordion': 'bg-emerald-500/10 text-emerald-500 group-hover:bg-emerald-500/20',
  'component-tabs': 'bg-blue-500/10 text-blue-500 group-hover:bg-blue-500/20',
  'component-modal': 'bg-purple-500/10 text-purple-500 group-hover:bg-purple-500/20',
  'component-tooltip': 'bg-cyan-500/10 text-cyan-500 group-hover:bg-cyan-500/20',
};

const DraggableComponent = ({ type, definition }) => {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `palette-${type}`,
    data: {
      type,
      fromPalette: true,
    },
  });

  const Icon = iconMap[definition.icon] || Square;
  const colorClass = colorMap[definition.color] || 'bg-muted text-muted-foreground group-hover:bg-muted/80';

  return (
    <div
      ref={setNodeRef}
      {...attributes}
      {...listeners}
      className={cn(
        'flex flex-col items-center gap-2 p-3 rounded-lg border border-border',
        'bg-card hover:bg-muted/50 cursor-grab active:cursor-grabbing',
        'transition-all duration-200 hover:border-primary/30 hover:shadow-sm',
        'group select-none',
        isDragging && 'opacity-50 scale-95'
      )}
    >
      <div 
        className={cn(
          'w-10 h-10 rounded-lg flex items-center justify-center',
          'transition-colors duration-200',
          colorClass
        )}
      >
        <Icon className="w-5 h-5" />
      </div>
      <span className="text-xs font-medium text-foreground/80 text-center leading-tight">{definition.label}</span>
    </div>
  );
};

export const ComponentPalette = () => {
  return (
    <div className="w-64 bg-sidebar border-r border-border flex flex-col h-full">
      <div className="p-4 border-b border-border">
        <h2 className="text-sm font-semibold text-foreground">Components</h2>
        <p className="text-xs text-muted-foreground mt-1">Drag to canvas</p>
      </div>
      
      <ScrollArea className="flex-1">
        <div className="p-4 space-y-6">
          {Object.entries(COMPONENT_CATEGORIES).map(([key, category]) => (
            <div key={key}>
              <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">
                {category.label}
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {category.components.map((type) => (
                  <DraggableComponent
                    key={type}
                    type={type}
                    definition={COMPONENT_DEFINITIONS[type]}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
};
