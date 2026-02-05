import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import { useBuilder } from '@/context/BuilderContext';
import { COMPONENT_DEFINITIONS, TAILWIND_OPTIONS, COMPONENT_TYPES } from '@/lib/builderTypes';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Settings, Paintbrush, Code, X, Plus, ChevronDown, ChevronRight } from 'lucide-react';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';

export const PropertyPanel = () => {
  const { selectedId, findElement, updateElement } = useBuilder();
  const element = selectedId ? findElement(selectedId) : null;

  if (!element) {
    return (
      <div className="w-80 bg-sidebar border-l border-border flex flex-col h-full">
        <div className="p-4 border-b border-border">
          <h2 className="text-sm font-semibold text-foreground">Properties</h2>
        </div>
        <div className="flex-1 flex items-center justify-center text-muted-foreground text-sm p-6 text-center">
          <div>
            <Settings className="w-10 h-10 mx-auto mb-3 opacity-30" />
            <p>Select an element to edit its properties</p>
          </div>
        </div>
      </div>
    );
  }

  const definition = COMPONENT_DEFINITIONS[element.type];

  return (
    <div className="w-80 bg-sidebar border-l border-border flex flex-col h-full">
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-foreground">{definition?.label} Properties</h2>
          <Badge variant="outline" className="text-xs">
            {element.type}
          </Badge>
        </div>
      </div>

      <Tabs defaultValue="props" className="flex-1 flex flex-col">
        <TabsList className="mx-4 mt-4 grid grid-cols-3">
          <TabsTrigger value="props" className="text-xs">
            <Settings className="w-3 h-3 mr-1" />
            Props
          </TabsTrigger>
          <TabsTrigger value="style" className="text-xs">
            <Paintbrush className="w-3 h-3 mr-1" />
            Style
          </TabsTrigger>
          <TabsTrigger value="classes" className="text-xs">
            <Code className="w-3 h-3 mr-1" />
            Classes
          </TabsTrigger>
        </TabsList>

        <ScrollArea className="flex-1">
          <TabsContent value="props" className="p-4 space-y-4 mt-0">
            <PropsEditor element={element} updateElement={updateElement} />
          </TabsContent>

          <TabsContent value="style" className="p-4 space-y-4 mt-0">
            <StyleEditor element={element} updateElement={updateElement} />
          </TabsContent>

          <TabsContent value="classes" className="p-4 space-y-4 mt-0">
            <ClassesEditor element={element} updateElement={updateElement} />
          </TabsContent>
        </ScrollArea>
      </Tabs>
    </div>
  );
};

const PropsEditor = ({ element, updateElement }) => {
  const handlePropChange = (key, value) => {
    updateElement(element.id, {
      props: { ...element.props, [key]: value },
    });
  };

  switch (element.type) {
    case COMPONENT_TYPES.BUTTON:
      return (
        <div className="space-y-4">
          <div className="space-y-2">
            <Label className="text-xs">Button Text</Label>
            <Input
              value={element.props?.text || ''}
              onChange={(e) => handlePropChange('text', e.target.value)}
              placeholder="Enter button text"
            />
          </div>
        </div>
      );

    case COMPONENT_TYPES.TEXT:
      return (
        <div className="space-y-4">
          <div className="space-y-2">
            <Label className="text-xs">Text Content</Label>
            <Textarea
              value={element.props?.text || ''}
              onChange={(e) => handlePropChange('text', e.target.value)}
              placeholder="Enter text content"
              rows={4}
            />
          </div>
          <div className="space-y-2">
            <Label className="text-xs">HTML Tag</Label>
            <Select
              value={element.props?.tag || 'p'}
              onValueChange={(value) => handlePropChange('tag', value)}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="p">Paragraph (p)</SelectItem>
                <SelectItem value="h1">Heading 1 (h1)</SelectItem>
                <SelectItem value="h2">Heading 2 (h2)</SelectItem>
                <SelectItem value="h3">Heading 3 (h3)</SelectItem>
                <SelectItem value="h4">Heading 4 (h4)</SelectItem>
                <SelectItem value="span">Span</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      );

    case COMPONENT_TYPES.INPUT:
      return (
        <div className="space-y-4">
          <div className="space-y-2">
            <Label className="text-xs">Placeholder</Label>
            <Input
              value={element.props?.placeholder || ''}
              onChange={(e) => handlePropChange('placeholder', e.target.value)}
              placeholder="Enter placeholder text"
            />
          </div>
          <div className="space-y-2">
            <Label className="text-xs">Input Type</Label>
            <Select
              value={element.props?.inputType || 'text'}
              onValueChange={(value) => handlePropChange('inputType', value)}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="text">Text</SelectItem>
                <SelectItem value="email">Email</SelectItem>
                <SelectItem value="password">Password</SelectItem>
                <SelectItem value="number">Number</SelectItem>
                <SelectItem value="tel">Phone</SelectItem>
                <SelectItem value="url">URL</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      );

    case COMPONENT_TYPES.IMAGE:
      return (
        <div className="space-y-4">
          <div className="space-y-2">
            <Label className="text-xs">Image URL</Label>
            <Input
              value={element.props?.src || ''}
              onChange={(e) => handlePropChange('src', e.target.value)}
              placeholder="https://example.com/image.jpg"
            />
          </div>
          <div className="space-y-2">
            <Label className="text-xs">Alt Text</Label>
            <Input
              value={element.props?.alt || ''}
              onChange={(e) => handlePropChange('alt', e.target.value)}
              placeholder="Describe the image"
            />
          </div>
        </div>
      );

    case COMPONENT_TYPES.FLEX:
      return (
        <div className="space-y-4">
          <div className="space-y-2">
            <Label className="text-xs">Direction</Label>
            <Select
              value={element.props?.direction || 'row'}
              onValueChange={(value) => handlePropChange('direction', value)}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="row">Row</SelectItem>
                <SelectItem value="row-reverse">Row Reverse</SelectItem>
                <SelectItem value="col">Column</SelectItem>
                <SelectItem value="col-reverse">Column Reverse</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label className="text-xs">Justify Content</Label>
            <Select
              value={element.props?.justify || 'start'}
              onValueChange={(value) => handlePropChange('justify', value)}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="start">Start</SelectItem>
                <SelectItem value="center">Center</SelectItem>
                <SelectItem value="end">End</SelectItem>
                <SelectItem value="between">Space Between</SelectItem>
                <SelectItem value="around">Space Around</SelectItem>
                <SelectItem value="evenly">Space Evenly</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label className="text-xs">Align Items</Label>
            <Select
              value={element.props?.align || 'start'}
              onValueChange={(value) => handlePropChange('align', value)}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="start">Start</SelectItem>
                <SelectItem value="center">Center</SelectItem>
                <SelectItem value="end">End</SelectItem>
                <SelectItem value="baseline">Baseline</SelectItem>
                <SelectItem value="stretch">Stretch</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label className="text-xs">Gap</Label>
            <Select
              value={element.props?.gap || '4'}
              onValueChange={(value) => handlePropChange('gap', value)}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {['0', '1', '2', '3', '4', '6', '8', '10', '12'].map((gap) => (
                  <SelectItem key={gap} value={gap}>
                    {gap === '0' ? 'None' : `${gap} (${parseInt(gap) * 4}px)`}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      );

    case COMPONENT_TYPES.GRID:
      return (
        <div className="space-y-4">
          <div className="space-y-2">
            <Label className="text-xs">Columns</Label>
            <Select
              value={element.props?.columns || '2'}
              onValueChange={(value) => handlePropChange('columns', value)}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {['1', '2', '3', '4', '5', '6', '12'].map((cols) => (
                  <SelectItem key={cols} value={cols}>
                    {cols} {cols === '1' ? 'Column' : 'Columns'}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label className="text-xs">Gap</Label>
            <Select
              value={element.props?.gap || '4'}
              onValueChange={(value) => handlePropChange('gap', value)}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {['0', '1', '2', '3', '4', '6', '8', '10', '12'].map((gap) => (
                  <SelectItem key={gap} value={gap}>
                    {gap === '0' ? 'None' : `${gap} (${parseInt(gap) * 4}px)`}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      );

    default:
      return (
        <div className="text-sm text-muted-foreground text-center py-4">
          No configurable props for this element
        </div>
      );
  }
};

const StyleEditor = ({ element, updateElement }) => {
  const [openSections, setOpenSections] = useState(['spacing']);

  const toggleSection = (section) => {
    setOpenSections((prev) =>
      prev.includes(section) ? prev.filter((s) => s !== section) : [...prev, section]
    );
  };

  const currentClasses = element.classes?.split(' ') || [];

  const hasClass = (cls) => currentClasses.includes(cls);

  const toggleClass = (cls, category) => {
    let newClasses = [...currentClasses];
    
    // Remove any existing class from the same category
    const categoryOptions = TAILWIND_OPTIONS[category] || [];
    newClasses = newClasses.filter((c) => !categoryOptions.includes(c));
    
    // Add the new class if it's not the one being removed
    if (!hasClass(cls)) {
      newClasses.push(cls);
    }
    
    updateElement(element.id, { classes: newClasses.join(' ').trim() });
  };

  const styleCategories = [
    { key: 'spacing', label: 'Spacing', options: [
      { key: 'padding', label: 'Padding' },
      { key: 'margin', label: 'Margin' },
    ]},
    { key: 'sizing', label: 'Sizing', options: [
      { key: 'width', label: 'Width' },
      { key: 'height', label: 'Height' },
    ]},
    { key: 'typography', label: 'Typography', options: [
      { key: 'fontSize', label: 'Font Size' },
      { key: 'fontWeight', label: 'Font Weight' },
      { key: 'textAlign', label: 'Text Align' },
      { key: 'textColor', label: 'Text Color' },
    ]},
    { key: 'background', label: 'Background', options: [
      { key: 'backgroundColor', label: 'Background Color' },
    ]},
    { key: 'border', label: 'Border', options: [
      { key: 'borderWidth', label: 'Border Width' },
      { key: 'borderColor', label: 'Border Color' },
      { key: 'borderRadius', label: 'Border Radius' },
    ]},
    { key: 'effects', label: 'Effects', options: [
      { key: 'shadow', label: 'Shadow' },
      { key: 'opacity', label: 'Opacity' },
    ]},
  ];

  return (
    <div className="space-y-2">
      {styleCategories.map((category) => (
        <Collapsible
          key={category.key}
          open={openSections.includes(category.key)}
          onOpenChange={() => toggleSection(category.key)}
        >
          <CollapsibleTrigger className="flex items-center justify-between w-full p-2 hover:bg-muted/50 rounded-md transition-colors">
            <span className="text-sm font-medium">{category.label}</span>
            {openSections.includes(category.key) ? (
              <ChevronDown className="w-4 h-4 text-muted-foreground" />
            ) : (
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            )}
          </CollapsibleTrigger>
          <CollapsibleContent className="pt-2 pb-4 px-2 space-y-3">
            {category.options.map((option) => (
              <div key={option.key} className="space-y-2">
                <Label className="text-xs text-muted-foreground">{option.label}</Label>
                <div className="flex flex-wrap gap-1">
                  {(TAILWIND_OPTIONS[option.key] || []).slice(0, 12).map((cls) => (
                    <button
                      key={cls}
                      onClick={() => toggleClass(cls, option.key)}
                      className={cn(
                        'px-2 py-1 text-xs rounded border transition-colors',
                        hasClass(cls)
                          ? 'bg-primary text-primary-foreground border-primary'
                          : 'bg-card border-border hover:border-primary/50'
                      )}
                    >
                      {cls}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </CollapsibleContent>
        </Collapsible>
      ))}
    </div>
  );
};

const ClassesEditor = ({ element, updateElement }) => {
  const [newClass, setNewClass] = useState('');
  const currentClasses = element.classes?.split(' ').filter(Boolean) || [];

  const addClass = () => {
    if (newClass.trim() && !currentClasses.includes(newClass.trim())) {
      const updatedClasses = [...currentClasses, newClass.trim()].join(' ');
      updateElement(element.id, { classes: updatedClasses });
      setNewClass('');
    }
  };

  const removeClass = (cls) => {
    const updatedClasses = currentClasses.filter((c) => c !== cls).join(' ');
    updateElement(element.id, { classes: updatedClasses });
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addClass();
    }
  };

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label className="text-xs">Add Tailwind Class</Label>
        <div className="flex gap-2">
          <Input
            value={newClass}
            onChange={(e) => setNewClass(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="e.g., bg-blue-500"
            className="flex-1"
          />
          <Button size="sm" onClick={addClass} disabled={!newClass.trim()}>
            <Plus className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="space-y-2">
        <Label className="text-xs">Current Classes</Label>
        <div className="flex flex-wrap gap-1.5 p-3 bg-muted/50 rounded-lg min-h-[80px]">
          {currentClasses.length > 0 ? (
            currentClasses.map((cls, idx) => (
              <Badge
                key={`${cls}-${idx}`}
                variant="secondary"
                className="group cursor-pointer hover:bg-destructive hover:text-destructive-foreground transition-colors"
                onClick={() => removeClass(cls)}
              >
                {cls}
                <X className="w-3 h-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
              </Badge>
            ))
          ) : (
            <span className="text-xs text-muted-foreground">No classes applied</span>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <Label className="text-xs">Raw Classes String</Label>
        <Textarea
          value={element.classes || ''}
          onChange={(e) => updateElement(element.id, { classes: e.target.value })}
          placeholder="Enter classes separated by spaces"
          rows={3}
          className="font-mono text-xs"
        />
      </div>
    </div>
  );
};
