import React from 'react';
import { useDroppable } from '@dnd-kit/core';
import { cn } from '@/lib/utils';
import { useBuilder } from '@/context/BuilderContext';
import { CanvasElement } from './CanvasElement';
import { VIEWPORT_SIZES } from '@/lib/builderTypes';
import { Monitor, Tablet, Smartphone, Layers } from 'lucide-react';

const viewportIcons = {
  desktop: Monitor,
  tablet: Tablet,
  mobile: Smartphone,
};

export const Canvas = () => {
  const { elements, viewport, previewMode, setSelectedId } = useBuilder();
  
  const { setNodeRef, isOver } = useDroppable({
    id: 'canvas-root',
    data: {
      accepts: true,
      isRoot: true,
    },
  });

  const handleCanvasClick = (e) => {
    if (e.target === e.currentTarget) {
      setSelectedId(null);
    }
  };

  const viewportStyle = {
    width: VIEWPORT_SIZES[viewport].width,
    maxWidth: '100%',
  };

  const ViewportIcon = viewportIcons[viewport];

  return (
    <div className="flex-1 bg-canvas overflow-auto p-8">
      <div className="flex flex-col items-center min-h-full">
        {/* Viewport indicator */}
        {!previewMode && (
          <div className="flex items-center gap-2 mb-4 px-3 py-1.5 bg-card rounded-full border border-border shadow-sm">
            <ViewportIcon className="w-4 h-4 text-muted-foreground" />
            <span className="text-xs font-medium text-muted-foreground">
              {VIEWPORT_SIZES[viewport].label}
            </span>
          </div>
        )}

        {/* Canvas area */}
        <div
          ref={setNodeRef}
          onClick={handleCanvasClick}
          style={viewportStyle}
          className={cn(
            'bg-card border border-border rounded-xl shadow-lg min-h-[600px] transition-all duration-300',
            previewMode ? 'p-0' : 'p-6',
            isOver && !previewMode && 'ring-2 ring-primary ring-offset-2 ring-offset-canvas',
          )}
        >
          {elements.length === 0 ? (
            <EmptyCanvas isOver={isOver} previewMode={previewMode} />
          ) : (
            <div className={cn('space-y-4', previewMode && 'p-6')}>
              {elements.map((element, index) => (
                <CanvasElement
                  key={element.id}
                  element={element}
                  index={index}
                  parentId={null}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const EmptyCanvas = ({ isOver, previewMode }) => {
  if (previewMode) {
    return (
      <div className="flex flex-col items-center justify-center h-[500px] text-muted-foreground">
        <Layers className="w-12 h-12 mb-4 opacity-30" />
        <p className="text-sm">No components to preview</p>
      </div>
    );
  }

  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center h-[500px] border-2 border-dashed rounded-lg transition-all duration-200',
        isOver ? 'border-primary bg-primary/5' : 'border-border'
      )}
    >
      <Layers className={cn(
        'w-12 h-12 mb-4 transition-colors duration-200',
        isOver ? 'text-primary' : 'text-muted-foreground/30'
      )} />
      <p className={cn(
        'text-sm font-medium transition-colors duration-200',
        isOver ? 'text-primary' : 'text-muted-foreground'
      )}>
        {isOver ? 'Drop component here' : 'Drag components here to start building'}
      </p>
      <p className="text-xs text-muted-foreground mt-1">
        Drop basic elements or layout containers
      </p>
    </div>
  );
};
