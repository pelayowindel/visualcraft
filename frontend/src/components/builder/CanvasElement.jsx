import React from 'react';
import { useDraggable, useDroppable } from '@dnd-kit/core';
import { cn } from '@/lib/utils';
import { useBuilder } from '@/context/BuilderContext';
import { COMPONENT_DEFINITIONS, COMPONENT_TYPES } from '@/lib/builderTypes';
import { GripVertical, Trash2, Copy } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const CanvasElement = ({ element, index, parentId }) => {
  const { selectedId, setSelectedId, deleteElement, duplicateElement, previewMode } = useBuilder();
  const isSelected = selectedId === element.id;
  const definition = COMPONENT_DEFINITIONS[element.type];

  const { attributes, listeners, setNodeRef: setDragRef, isDragging } = useDraggable({
    id: element.id,
    data: {
      type: element.type,
      fromCanvas: true,
      element,
      parentId,
      index,
    },
  });

  const { setNodeRef: setDropRef, isOver } = useDroppable({
    id: `drop-${element.id}`,
    data: {
      accepts: definition?.canHaveChildren,
      parentId: element.id,
      isContainer: definition?.canHaveChildren,
    },
    disabled: !definition?.canHaveChildren || previewMode,
  });

  const handleClick = (e) => {
    if (previewMode) return;
    e.stopPropagation();
    setSelectedId(element.id);
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    deleteElement(element.id);
  };

  const handleDuplicate = (e) => {
    e.stopPropagation();
    duplicateElement(element.id);
  };

  // Render the actual element content
  const renderContent = () => {
    const baseClasses = element.classes || '';
    
    switch (element.type) {
      case COMPONENT_TYPES.BUTTON:
        return (
          <button className={baseClasses} disabled={!previewMode}>
            {element.props?.text || 'Button'}
          </button>
        );
      
      case COMPONENT_TYPES.TEXT:
        const Tag = element.props?.tag || 'p';
        return (
          <Tag className={baseClasses}>
            {element.props?.text || 'Text block'}
          </Tag>
        );
      
      case COMPONENT_TYPES.INPUT:
        return (
          <input
            type={element.props?.inputType || 'text'}
            placeholder={element.props?.placeholder || 'Enter text...'}
            className={baseClasses}
            readOnly={!previewMode}
          />
        );
      
      case COMPONENT_TYPES.IMAGE:
        return (
          <img
            src={element.props?.src || 'https://via.placeholder.com/400x300'}
            alt={element.props?.alt || 'Image'}
            className={baseClasses}
          />
        );
      
      case COMPONENT_TYPES.DIVIDER:
        return <div className={baseClasses} />;
      
      case COMPONENT_TYPES.CONTAINER:
      case COMPONENT_TYPES.CARD:
        return (
          <div 
            ref={setDropRef}
            className={cn(
              baseClasses,
              isOver && !previewMode && 'ring-2 ring-primary ring-inset bg-primary/5'
            )}
          >
            {element.children && element.children.length > 0 ? (
              element.children.map((child, idx) => (
                <CanvasElement
                  key={child.id}
                  element={child}
                  index={idx}
                  parentId={element.id}
                />
              ))
            ) : (
              !previewMode && (
                <div className="flex items-center justify-center min-h-[60px] text-xs text-muted-foreground border border-dashed border-border rounded">
                  Drop elements here
                </div>
              )
            )}
          </div>
        );
      
      case COMPONENT_TYPES.FLEX:
        const flexClasses = cn(
          baseClasses,
          element.props?.direction === 'col' && 'flex-col',
          element.props?.direction === 'row' && 'flex-row',
          element.props?.justify && `justify-${element.props.justify}`,
          element.props?.align && `items-${element.props.align}`,
          element.props?.gap && `gap-${element.props.gap}`,
        );
        return (
          <div 
            ref={setDropRef}
            className={cn(
              flexClasses,
              isOver && !previewMode && 'ring-2 ring-primary ring-inset bg-primary/5'
            )}
          >
            {element.children && element.children.length > 0 ? (
              element.children.map((child, idx) => (
                <CanvasElement
                  key={child.id}
                  element={child}
                  index={idx}
                  parentId={element.id}
                />
              ))
            ) : (
              !previewMode && (
                <div className="flex items-center justify-center flex-1 min-h-[60px] text-xs text-muted-foreground border border-dashed border-border rounded">
                  Drop elements here
                </div>
              )
            )}
          </div>
        );
      
      case COMPONENT_TYPES.GRID:
        const gridClasses = cn(
          baseClasses,
          element.props?.columns && `grid-cols-${element.props.columns}`,
          element.props?.gap && `gap-${element.props.gap}`,
        );
        return (
          <div 
            ref={setDropRef}
            className={cn(
              gridClasses,
              isOver && !previewMode && 'ring-2 ring-primary ring-inset bg-primary/5'
            )}
          >
            {element.children && element.children.length > 0 ? (
              element.children.map((child, idx) => (
                <CanvasElement
                  key={child.id}
                  element={child}
                  index={idx}
                  parentId={element.id}
                />
              ))
            ) : (
              !previewMode && (
                <>
                  {[...Array(parseInt(element.props?.columns || 2))].map((_, i) => (
                    <div key={i} className="flex items-center justify-center min-h-[60px] text-xs text-muted-foreground border border-dashed border-border rounded">
                      Column {i + 1}
                    </div>
                  ))}
                </>
              )
            )}
          </div>
        );
      
      default:
        return <div className={baseClasses}>Unknown component</div>;
    }
  };

  if (previewMode) {
    return renderContent();
  }

  return (
    <div
      ref={setDragRef}
      onClick={handleClick}
      className={cn(
        'relative group',
        isDragging && 'opacity-50',
        isSelected && 'selected-element rounded-lg'
      )}
    >
      {/* Selection controls */}
      {isSelected && (
        <div className="absolute -top-10 left-0 flex items-center gap-1 bg-primary text-primary-foreground rounded-t-md px-2 py-1 shadow-md z-10 animate-fade-in">
          <div
            {...attributes}
            {...listeners}
            className="cursor-grab active:cursor-grabbing p-1 hover:bg-primary-foreground/10 rounded"
          >
            <GripVertical className="w-3 h-3" />
          </div>
          <span className="text-xs font-medium px-1">{definition?.label}</span>
          <Button
            variant="ghost"
            size="icon"
            className="w-6 h-6 p-0 hover:bg-primary-foreground/10 text-primary-foreground"
            onClick={handleDuplicate}
          >
            <Copy className="w-3 h-3" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="w-6 h-6 p-0 hover:bg-destructive/80 text-primary-foreground"
            onClick={handleDelete}
          >
            <Trash2 className="w-3 h-3" />
          </Button>
        </div>
      )}

      {/* Hover indicator */}
      {!isSelected && (
        <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary/30 rounded-lg pointer-events-none transition-colors duration-150" />
      )}

      {renderContent()}
    </div>
  );
};
