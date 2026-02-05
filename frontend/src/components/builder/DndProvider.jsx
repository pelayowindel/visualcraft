import React, { useState } from 'react';
import {
  DndContext,
  DragOverlay,
  MouseSensor,
  TouchSensor,
  useSensor,
  useSensors,
  pointerWithin,
  rectIntersection,
} from '@dnd-kit/core';
import { cn } from '@/lib/utils';
import { useBuilder } from '@/context/BuilderContext';
import { COMPONENT_DEFINITIONS } from '@/lib/builderTypes';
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

export const DndProvider = ({ children }) => {
  const { addElement, moveElement } = useBuilder();
  const [activeId, setActiveId] = useState(null);
  const [activeData, setActiveData] = useState(null);

  const sensors = useSensors(
    useSensor(MouseSensor, {
      activationConstraint: {
        distance: 5,
      },
    }),
    useSensor(TouchSensor, {
      activationConstraint: {
        delay: 100,
        tolerance: 5,
      },
    })
  );

  const handleDragStart = (event) => {
    const { active } = event;
    setActiveId(active.id);
    setActiveData(active.data.current);
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;
    
    setActiveId(null);
    setActiveData(null);

    if (!over) return;

    const activeData = active.data.current;
    const overData = over.data.current;

    // Check if we're dropping from palette or moving from canvas
    if (activeData.fromPalette) {
      // Adding new element from palette
      const componentType = activeData.type;
      
      if (overData.isRoot) {
        // Drop on root canvas
        addElement(componentType, null);
      } else if (overData.isContainer && overData.accepts) {
        // Drop on a container
        addElement(componentType, overData.parentId);
      }
    } else if (activeData.fromCanvas) {
      // Moving existing element
      const sourceElement = activeData.element;
      
      if (overData.isRoot && sourceElement.id !== over.id) {
        // Move to root level
        moveElement(sourceElement.id, null, -1);
      } else if (overData.isContainer && overData.accepts && sourceElement.id !== overData.parentId) {
        // Move into a container
        moveElement(sourceElement.id, overData.parentId, -1);
      }
    }
  };

  const handleDragCancel = () => {
    setActiveId(null);
    setActiveData(null);
  };

  // Custom collision detection
  const collisionDetection = (args) => {
    // First, let's try rectIntersection for more precise detection
    const rectCollisions = rectIntersection(args);
    
    if (rectCollisions.length > 0) {
      // Prioritize containers over the root canvas
      const containerCollision = rectCollisions.find(
        (collision) => collision.data?.droppableContainer?.data?.current?.isContainer
      );
      if (containerCollision) return [containerCollision];
      return rectCollisions;
    }
    
    // Fallback to pointer intersection
    return pointerWithin(args);
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={collisionDetection}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDragCancel={handleDragCancel}
    >
      {children}
      <DragOverlay dropAnimation={null}>
        {activeId && activeData ? (
          <DragOverlayContent data={activeData} />
        ) : null}
      </DragOverlay>
    </DndContext>
  );
};

const DragOverlayContent = ({ data }) => {
  const definition = COMPONENT_DEFINITIONS[data.type];
  if (!definition) return null;

  const Icon = iconMap[definition.icon] || Square;

  return (
    <div
      className={cn(
        'flex items-center gap-2 px-3 py-2 rounded-lg shadow-lg',
        'bg-card border border-primary',
        'pointer-events-none'
      )}
    >
      <div
        className={cn(
          'w-8 h-8 rounded flex items-center justify-center',
          'bg-primary/10 text-primary'
        )}
      >
        <Icon className="w-4 h-4" />
      </div>
      <span className="text-sm font-medium">{definition.label}</span>
    </div>
  );
};
