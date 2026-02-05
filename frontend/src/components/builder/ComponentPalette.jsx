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
  LayoutGrid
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
          definition.color === 'component-button' && 'bg-primary/10 text-primary group-hover:bg-primary/20',
          definition.color === 'component-text' && 'bg-foreground/10 text-foreground group-hover:bg-foreground/20',
          definition.color === 'component-input' && 'bg-muted text-muted-foreground group-hover:bg-muted/80',
          definition.color === 'component-image' && 'bg-success/10 text-success group-hover:bg-success/20',
          definition.color === 'component-divider' && 'bg-muted text-muted-foreground group-hover:bg-muted/80',
          definition.color === 'component-container' && 'bg-accent/10 text-accent group-hover:bg-accent/20',
          definition.color === 'component-card' && 'bg-purple-500/10 text-purple-500 group-hover:bg-purple-500/20',
          definition.color === 'component-flex' && 'bg-emerald-500/10 text-emerald-500 group-hover:bg-emerald-500/20',
          definition.color === 'component-grid' && 'bg-pink-500/10 text-pink-500 group-hover:bg-pink-500/20',
        )}
      >
        <Icon className="w-5 h-5" />
      </div>
      <span className="text-xs font-medium text-foreground/80">{definition.label}</span>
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
