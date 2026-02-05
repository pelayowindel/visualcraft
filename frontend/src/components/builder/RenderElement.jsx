import React, { useState } from 'react';
import { useDraggable, useDroppable } from '@dnd-kit/core';
import { cn } from '@/lib/utils';
import { useBuilder } from '@/context/BuilderContext';
import { COMPONENT_DEFINITIONS, COMPONENT_TYPES, AVAILABLE_ICONS } from '@/lib/builderTypes';
import { GripVertical, Trash2, Copy, ChevronDown, ChevronUp, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import * as LucideIcons from 'lucide-react';

// Dynamic icon component
const DynamicIcon = ({ name, size = 24, className }) => {
  const IconComponent = LucideIcons[name];
  if (!IconComponent) return null;
  return <IconComponent size={parseInt(size)} className={className} />;
};

// Non-recursive renderer for basic elements
const BasicElementRenderer = ({ element, previewMode }) => {
  const baseClasses = element.classes || '';
  const [accordionOpen, setAccordionOpen] = useState(element.props?.defaultOpen || false);
  const [activeTab, setActiveTab] = useState(parseInt(element.props?.activeTab) || 0);
  const [modalOpen, setModalOpen] = useState(false);
  
  switch (element.type) {
    case COMPONENT_TYPES.BUTTON:
      return (
        <button className={baseClasses}>
          {element.props?.text || 'Button'}
        </button>
      );
    
    case COMPONENT_TYPES.TEXT:
      const TextTag = element.props?.tag || 'p';
      return React.createElement(TextTag, { className: baseClasses }, element.props?.text || 'Text block');
    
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

    // ============ TYPOGRAPHY ============
    case COMPONENT_TYPES.HEADING: {
      const HeadingTag = element.props?.level || 'h2';
      return React.createElement(HeadingTag, { className: baseClasses }, element.props?.text || 'Heading');
    }

    case COMPONENT_TYPES.PARAGRAPH:
      return (
        <p className={baseClasses}>
          {element.props?.text || 'This is a paragraph of text.'}
        </p>
      );

    case COMPONENT_TYPES.LINK:
      return (
        <a
          href={previewMode ? element.props?.href : '#'}
          target={element.props?.target || '_self'}
          className={baseClasses}
          onClick={(e) => !previewMode && e.preventDefault()}
        >
          {element.props?.text || 'Click here'}
        </a>
      );

    case COMPONENT_TYPES.BADGE:
      return (
        <span className={baseClasses}>
          {element.props?.text || 'Badge'}
        </span>
      );

    case COMPONENT_TYPES.CODE:
      return (
        <code className={baseClasses}>
          {element.props?.text || 'const hello = "world";'}
        </code>
      );

    // ============ FORM ELEMENTS ============
    case COMPONENT_TYPES.TEXTAREA:
      return (
        <textarea
          placeholder={element.props?.placeholder || 'Enter your message...'}
          rows={element.props?.rows || 4}
          className={baseClasses}
          readOnly={!previewMode}
        />
      );

    case COMPONENT_TYPES.CHECKBOX:
      return (
        <label className={baseClasses}>
          <input
            type="checkbox"
            checked={element.props?.checked || false}
            readOnly={!previewMode}
            className="w-4 h-4 rounded border-input text-primary focus:ring-primary"
          />
          <span className="text-sm text-foreground">{element.props?.label || 'Check this option'}</span>
        </label>
      );

    case COMPONENT_TYPES.RADIO:
      return (
        <label className={baseClasses}>
          <input
            type="radio"
            name={element.props?.name || 'radio-group'}
            checked={element.props?.checked || false}
            readOnly={!previewMode}
            className="w-4 h-4 border-input text-primary focus:ring-primary"
          />
          <span className="text-sm text-foreground">{element.props?.label || 'Option'}</span>
        </label>
      );

    case COMPONENT_TYPES.SELECT: {
      const options = (element.props?.options || 'Option 1, Option 2, Option 3').split(',').map(o => o.trim());
      return (
        <select className={baseClasses} disabled={!previewMode}>
          <option value="">{element.props?.placeholder || 'Select an option'}</option>
          {options.map((opt, idx) => (
            <option key={idx} value={opt}>{opt}</option>
          ))}
        </select>
      );
    }

    case COMPONENT_TYPES.LABEL:
      return (
        <label className={baseClasses}>
          {element.props?.text || 'Label'}
          {element.props?.required && <span className="text-destructive ml-1">*</span>}
        </label>
      );

    // ============ MEDIA ============
    case COMPONENT_TYPES.VIDEO:
      return (
        <video
          src={element.props?.src}
          poster={element.props?.poster}
          controls={element.props?.controls !== false}
          autoPlay={element.props?.autoplay && previewMode}
          loop={element.props?.loop}
          className={baseClasses}
        >
          Your browser does not support the video tag.
        </video>
      );

    case COMPONENT_TYPES.ICON:
      return (
        <div className={baseClasses}>
          <DynamicIcon 
            name={element.props?.name || 'Star'} 
            size={element.props?.size || '24'}
          />
        </div>
      );

    case COMPONENT_TYPES.AVATAR: {
      const sizeClasses = {
        sm: 'w-8 h-8',
        md: 'w-12 h-12',
        lg: 'w-16 h-16',
        xl: 'w-24 h-24',
      };
      const sizeClass = sizeClasses[element.props?.size || 'md'];
      return (
        <div className={cn(baseClasses, sizeClass)}>
          {element.props?.src ? (
            <img
              src={element.props.src}
              alt={element.props?.alt || 'Avatar'}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-muted flex items-center justify-center text-muted-foreground font-medium">
              {element.props?.fallback || 'JD'}
            </div>
          )}
        </div>
      );
    }

    // ============ LAYOUT (Non-container) ============
    case COMPONENT_TYPES.SPACER: {
      const spacerSizes = {
        '2': 'h-2', '4': 'h-4', '6': 'h-6', '8': 'h-8',
        '12': 'h-12', '16': 'h-16', '24': 'h-24', '32': 'h-32',
      };
      return (
        <div className={cn(spacerSizes[element.props?.size || '8'], 'w-full bg-muted/30 border border-dashed border-border rounded')} />
      );
    }

    // ============ INTERACTIVE ============
    case COMPONENT_TYPES.ACCORDION:
      return (
        <div className={baseClasses}>
          <button
            onClick={() => previewMode && setAccordionOpen(!accordionOpen)}
            className="w-full px-4 py-3 flex items-center justify-between bg-muted/50 hover:bg-muted transition-colors"
          >
            <span className="font-medium text-foreground">{element.props?.title || 'Accordion Title'}</span>
            {accordionOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
          {accordionOpen && (
            <div className="px-4 py-3 text-foreground bg-card">
              {element.props?.content || 'This is the accordion content.'}
            </div>
          )}
        </div>
      );

    case COMPONENT_TYPES.TABS: {
      const tabs = (element.props?.tabs || 'Tab 1, Tab 2, Tab 3').split(',').map(t => t.trim());
      return (
        <div className={baseClasses}>
          <div className="flex border-b border-border">
            {tabs.map((tab, idx) => (
              <button
                key={idx}
                onClick={() => previewMode && setActiveTab(idx)}
                className={cn(
                  'px-4 py-2 text-sm font-medium transition-colors',
                  activeTab === idx
                    ? 'text-primary border-b-2 border-primary'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="p-4 text-foreground">
            Content for {tabs[activeTab]}
          </div>
        </div>
      );
    }

    case COMPONENT_TYPES.MODAL:
      return (
        <div className={baseClasses}>
          <button
            onClick={() => previewMode && setModalOpen(true)}
            className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90"
          >
            {element.props?.triggerText || 'Open Modal'}
          </button>
          {modalOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
              <div className="bg-card border border-border rounded-lg shadow-lg w-full max-w-md p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-foreground">
                    {element.props?.title || 'Modal Title'}
                  </h3>
                  <button
                    onClick={() => setModalOpen(false)}
                    className="text-muted-foreground hover:text-foreground"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <p className="text-foreground">
                  {element.props?.content || 'This is the modal content.'}
                </p>
              </div>
            </div>
          )}
        </div>
      );

    case COMPONENT_TYPES.TOOLTIP:
      return (
        <div className={cn(baseClasses, 'relative group')}>
          <span className="cursor-help underline decoration-dotted">
            {element.props?.text || 'Hover me'}
          </span>
          <div className={cn(
            'absolute z-10 px-3 py-2 text-sm bg-foreground text-background rounded-md',
            'opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none',
            'whitespace-nowrap',
            element.props?.position === 'bottom' ? 'top-full mt-2' : 'bottom-full mb-2',
            'left-1/2 -translate-x-1/2'
          )}>
            {element.props?.tooltip || 'This is a tooltip message'}
          </div>
        </div>
      );
    
    default:
      return <div className={baseClasses}>Unknown component: {element.type}</div>;
  }
};

// Container renderer with children support
const ContainerRenderer = ({ element, childElements, dropRef, isOver, previewMode }) => {
  const baseClasses = element.classes || '';
  
  const containerContent = childElements && childElements.length > 0 ? (
    childElements
  ) : (
    !previewMode && (
      <div className="flex items-center justify-center min-h-[60px] text-xs text-muted-foreground border border-dashed border-border rounded">
        Drop elements here
      </div>
    )
  );
  
  return (
    <div 
      ref={dropRef}
      className={cn(
        baseClasses,
        isOver && !previewMode && 'ring-2 ring-primary ring-inset bg-primary/5'
      )}
    >
      {containerContent}
    </div>
  );
};

// Flex renderer
const FlexRenderer = ({ element, childElements, dropRef, isOver, previewMode }) => {
  const baseClasses = element.classes || '';
  const flexClasses = cn(
    baseClasses,
    element.props?.direction === 'col' && 'flex-col',
    element.props?.direction === 'row-reverse' && 'flex-row-reverse',
    element.props?.direction === 'col-reverse' && 'flex-col-reverse',
    element.props?.justify && `justify-${element.props.justify}`,
    element.props?.align && `items-${element.props.align}`,
    element.props?.gap && `gap-${element.props.gap}`,
  );
  
  const containerContent = childElements && childElements.length > 0 ? (
    childElements
  ) : (
    !previewMode && (
      <div className="flex items-center justify-center flex-1 min-h-[60px] text-xs text-muted-foreground border border-dashed border-border rounded">
        Drop elements here
      </div>
    )
  );
  
  return (
    <div 
      ref={dropRef}
      className={cn(
        flexClasses,
        isOver && !previewMode && 'ring-2 ring-primary ring-inset bg-primary/5'
      )}
    >
      {containerContent}
    </div>
  );
};

// Grid renderer
const GridRenderer = ({ element, childElements, dropRef, isOver, previewMode }) => {
  const baseClasses = element.classes || '';
  const gridClasses = cn(
    baseClasses,
    element.props?.columns && `grid-cols-${element.props.columns}`,
    element.props?.gap && `gap-${element.props.gap}`,
  );
  
  const hasChildren = childElements && childElements.length > 0;
  
  return (
    <div 
      ref={dropRef}
      className={cn(
        gridClasses,
        isOver && !previewMode && 'ring-2 ring-primary ring-inset bg-primary/5'
      )}
    >
      {hasChildren ? (
        childElements
      ) : (
        !previewMode && (
          Array.from({ length: parseInt(element.props?.columns || 2) }).map((_, i) => (
            <div key={i} className="flex items-center justify-center min-h-[60px] text-xs text-muted-foreground border border-dashed border-border rounded">
              Column {i + 1}
            </div>
          ))
        )
      )}
    </div>
  );
};

// Main render element component
export const RenderElement = ({ element, index, parentId }) => {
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
    disabled: previewMode,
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

  // Render children for container elements
  const childrenElements = element.children?.map((child, idx) => (
    <RenderElement
      key={child.id}
      element={child}
      index={idx}
      parentId={element.id}
    />
  ));

  // Check if this is a container type
  const containerTypes = [
    COMPONENT_TYPES.CONTAINER,
    COMPONENT_TYPES.CARD,
    COMPONENT_TYPES.FLEX,
    COMPONENT_TYPES.GRID,
    COMPONENT_TYPES.SECTION,
    COMPONENT_TYPES.HEADER,
    COMPONENT_TYPES.FOOTER,
    COMPONENT_TYPES.SIDEBAR,
  ];
  const isContainerType = containerTypes.includes(element.type);

  // Render the content based on type
  const renderContent = () => {
    if (!isContainerType) {
      return <BasicElementRenderer element={element} previewMode={previewMode} />;
    }

    switch (element.type) {
      case COMPONENT_TYPES.FLEX:
        return (
          <FlexRenderer 
            element={element} 
            childElements={childrenElements}
            dropRef={setDropRef}
            isOver={isOver}
            previewMode={previewMode}
          />
        );
      case COMPONENT_TYPES.GRID:
        return (
          <GridRenderer 
            element={element} 
            childElements={childrenElements}
            dropRef={setDropRef}
            isOver={isOver}
            previewMode={previewMode}
          />
        );
      default:
        // All other containers use the same renderer
        return (
          <ContainerRenderer 
            element={element} 
            childElements={childrenElements}
            dropRef={setDropRef}
            isOver={isOver}
            previewMode={previewMode}
          />
        );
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

      {!isSelected && (
        <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary/30 rounded-lg pointer-events-none transition-colors duration-150" />
      )}

      {renderContent()}
    </div>
  );
};
