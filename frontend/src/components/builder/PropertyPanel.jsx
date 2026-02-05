import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import { useBuilder } from '@/context/BuilderContext';
import { COMPONENT_DEFINITIONS, TAILWIND_OPTIONS, COMPONENT_TYPES, AVAILABLE_ICONS } from '@/lib/builderTypes';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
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

  // Common text input component
  const TextPropInput = ({ label, propKey, placeholder, multiline = false }) => (
    <div className="space-y-2">
      <Label className="text-xs">{label}</Label>
      {multiline ? (
        <Textarea
          value={element.props?.[propKey] || ''}
          onChange={(e) => handlePropChange(propKey, e.target.value)}
          placeholder={placeholder}
          rows={4}
        />
      ) : (
        <Input
          value={element.props?.[propKey] || ''}
          onChange={(e) => handlePropChange(propKey, e.target.value)}
          placeholder={placeholder}
        />
      )}
    </div>
  );

  // Common select component
  const SelectProp = ({ label, propKey, options, defaultValue }) => (
    <div className="space-y-2">
      <Label className="text-xs">{label}</Label>
      <Select
        value={element.props?.[propKey] || defaultValue}
        onValueChange={(value) => handlePropChange(propKey, value)}
      >
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {options.map(({ value, label }) => (
            <SelectItem key={value} value={value}>{label}</SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );

  // Common switch component
  const SwitchProp = ({ label, propKey, defaultValue = false }) => (
    <div className="flex items-center justify-between">
      <Label className="text-xs">{label}</Label>
      <Switch
        checked={element.props?.[propKey] ?? defaultValue}
        onCheckedChange={(checked) => handlePropChange(propKey, checked)}
      />
    </div>
  );

  switch (element.type) {
    // ============ BASIC ============
    case COMPONENT_TYPES.BUTTON:
      return (
        <div className="space-y-4">
          <TextPropInput label="Button Text" propKey="text" placeholder="Enter button text" />
        </div>
      );

    case COMPONENT_TYPES.TEXT:
      return (
        <div className="space-y-4">
          <TextPropInput label="Text Content" propKey="text" placeholder="Enter text content" multiline />
          <SelectProp
            label="HTML Tag"
            propKey="tag"
            defaultValue="p"
            options={[
              { value: 'p', label: 'Paragraph (p)' },
              { value: 'span', label: 'Span' },
              { value: 'div', label: 'Div' },
            ]}
          />
        </div>
      );

    case COMPONENT_TYPES.INPUT:
      return (
        <div className="space-y-4">
          <TextPropInput label="Placeholder" propKey="placeholder" placeholder="Enter placeholder text" />
          <SelectProp
            label="Input Type"
            propKey="inputType"
            defaultValue="text"
            options={[
              { value: 'text', label: 'Text' },
              { value: 'email', label: 'Email' },
              { value: 'password', label: 'Password' },
              { value: 'number', label: 'Number' },
              { value: 'tel', label: 'Phone' },
              { value: 'url', label: 'URL' },
              { value: 'date', label: 'Date' },
            ]}
          />
        </div>
      );

    case COMPONENT_TYPES.IMAGE:
      return (
        <div className="space-y-4">
          <TextPropInput label="Image URL" propKey="src" placeholder="https://example.com/image.jpg" />
          <TextPropInput label="Alt Text" propKey="alt" placeholder="Describe the image" />
        </div>
      );

    case COMPONENT_TYPES.DIVIDER:
      return (
        <div className="text-sm text-muted-foreground text-center py-4">
          No configurable props for divider
        </div>
      );

    // ============ TYPOGRAPHY ============
    case COMPONENT_TYPES.HEADING:
      return (
        <div className="space-y-4">
          <TextPropInput label="Heading Text" propKey="text" placeholder="Enter heading text" />
          <SelectProp
            label="Heading Level"
            propKey="level"
            defaultValue="h2"
            options={[
              { value: 'h1', label: 'H1 - Main Heading' },
              { value: 'h2', label: 'H2 - Section Heading' },
              { value: 'h3', label: 'H3 - Subsection' },
              { value: 'h4', label: 'H4 - Small Heading' },
              { value: 'h5', label: 'H5 - Minor Heading' },
              { value: 'h6', label: 'H6 - Smallest' },
            ]}
          />
        </div>
      );

    case COMPONENT_TYPES.PARAGRAPH:
      return (
        <div className="space-y-4">
          <TextPropInput label="Paragraph Text" propKey="text" placeholder="Enter paragraph text" multiline />
        </div>
      );

    case COMPONENT_TYPES.LINK:
      return (
        <div className="space-y-4">
          <TextPropInput label="Link Text" propKey="text" placeholder="Click here" />
          <TextPropInput label="URL" propKey="href" placeholder="https://example.com" />
          <SelectProp
            label="Target"
            propKey="target"
            defaultValue="_self"
            options={[
              { value: '_self', label: 'Same Window' },
              { value: '_blank', label: 'New Tab' },
            ]}
          />
        </div>
      );

    case COMPONENT_TYPES.BADGE:
      return (
        <div className="space-y-4">
          <TextPropInput label="Badge Text" propKey="text" placeholder="Badge" />
        </div>
      );

    case COMPONENT_TYPES.CODE:
      return (
        <div className="space-y-4">
          <TextPropInput label="Code Content" propKey="text" placeholder="const x = 1;" multiline />
        </div>
      );

    // ============ FORM ============
    case COMPONENT_TYPES.TEXTAREA:
      return (
        <div className="space-y-4">
          <TextPropInput label="Placeholder" propKey="placeholder" placeholder="Enter placeholder" />
          <SelectProp
            label="Rows"
            propKey="rows"
            defaultValue="4"
            options={[
              { value: '2', label: '2 rows' },
              { value: '3', label: '3 rows' },
              { value: '4', label: '4 rows' },
              { value: '6', label: '6 rows' },
              { value: '8', label: '8 rows' },
            ]}
          />
        </div>
      );

    case COMPONENT_TYPES.CHECKBOX:
      return (
        <div className="space-y-4">
          <TextPropInput label="Label" propKey="label" placeholder="Check this option" />
          <SwitchProp label="Default Checked" propKey="checked" />
        </div>
      );

    case COMPONENT_TYPES.RADIO:
      return (
        <div className="space-y-4">
          <TextPropInput label="Label" propKey="label" placeholder="Option" />
          <TextPropInput label="Group Name" propKey="name" placeholder="radio-group" />
          <SwitchProp label="Default Checked" propKey="checked" />
        </div>
      );

    case COMPONENT_TYPES.SELECT:
      return (
        <div className="space-y-4">
          <TextPropInput label="Placeholder" propKey="placeholder" placeholder="Select an option" />
          <TextPropInput label="Options (comma separated)" propKey="options" placeholder="Option 1, Option 2, Option 3" />
        </div>
      );

    case COMPONENT_TYPES.LABEL:
      return (
        <div className="space-y-4">
          <TextPropInput label="Label Text" propKey="text" placeholder="Label" />
          <SwitchProp label="Required" propKey="required" />
        </div>
      );

    // ============ MEDIA ============
    case COMPONENT_TYPES.VIDEO:
      return (
        <div className="space-y-4">
          <TextPropInput label="Video URL" propKey="src" placeholder="https://example.com/video.mp4" />
          <TextPropInput label="Poster Image" propKey="poster" placeholder="https://example.com/poster.jpg" />
          <SwitchProp label="Show Controls" propKey="controls" defaultValue={true} />
          <SwitchProp label="Autoplay" propKey="autoplay" />
          <SwitchProp label="Loop" propKey="loop" />
        </div>
      );

    case COMPONENT_TYPES.ICON:
      return (
        <div className="space-y-4">
          <div className="space-y-2">
            <Label className="text-xs">Icon Name</Label>
            <Select
              value={element.props?.name || 'Star'}
              onValueChange={(value) => handlePropChange('name', value)}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="max-h-[300px]">
                {AVAILABLE_ICONS.map((icon) => (
                  <SelectItem key={icon} value={icon}>{icon}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <SelectProp
            label="Size"
            propKey="size"
            defaultValue="24"
            options={[
              { value: '16', label: '16px - Small' },
              { value: '20', label: '20px - Medium' },
              { value: '24', label: '24px - Default' },
              { value: '32', label: '32px - Large' },
              { value: '48', label: '48px - XL' },
              { value: '64', label: '64px - 2XL' },
            ]}
          />
        </div>
      );

    case COMPONENT_TYPES.AVATAR:
      return (
        <div className="space-y-4">
          <TextPropInput label="Image URL" propKey="src" placeholder="https://example.com/avatar.jpg" />
          <TextPropInput label="Alt Text" propKey="alt" placeholder="User name" />
          <TextPropInput label="Fallback Text" propKey="fallback" placeholder="JD" />
          <SelectProp
            label="Size"
            propKey="size"
            defaultValue="md"
            options={[
              { value: 'sm', label: 'Small (32px)' },
              { value: 'md', label: 'Medium (48px)' },
              { value: 'lg', label: 'Large (64px)' },
              { value: 'xl', label: 'XL (96px)' },
            ]}
          />
        </div>
      );

    // ============ LAYOUT ============
    case COMPONENT_TYPES.FLEX:
      return (
        <div className="space-y-4">
          <SelectProp
            label="Direction"
            propKey="direction"
            defaultValue="row"
            options={[
              { value: 'row', label: 'Row' },
              { value: 'row-reverse', label: 'Row Reverse' },
              { value: 'col', label: 'Column' },
              { value: 'col-reverse', label: 'Column Reverse' },
            ]}
          />
          <SelectProp
            label="Justify Content"
            propKey="justify"
            defaultValue="start"
            options={[
              { value: 'start', label: 'Start' },
              { value: 'center', label: 'Center' },
              { value: 'end', label: 'End' },
              { value: 'between', label: 'Space Between' },
              { value: 'around', label: 'Space Around' },
              { value: 'evenly', label: 'Space Evenly' },
            ]}
          />
          <SelectProp
            label="Align Items"
            propKey="align"
            defaultValue="start"
            options={[
              { value: 'start', label: 'Start' },
              { value: 'center', label: 'Center' },
              { value: 'end', label: 'End' },
              { value: 'baseline', label: 'Baseline' },
              { value: 'stretch', label: 'Stretch' },
            ]}
          />
          <SelectProp
            label="Gap"
            propKey="gap"
            defaultValue="4"
            options={[
              { value: '0', label: 'None' },
              { value: '1', label: '4px' },
              { value: '2', label: '8px' },
              { value: '4', label: '16px' },
              { value: '6', label: '24px' },
              { value: '8', label: '32px' },
            ]}
          />
        </div>
      );

    case COMPONENT_TYPES.GRID:
      return (
        <div className="space-y-4">
          <SelectProp
            label="Columns"
            propKey="columns"
            defaultValue="2"
            options={[
              { value: '1', label: '1 Column' },
              { value: '2', label: '2 Columns' },
              { value: '3', label: '3 Columns' },
              { value: '4', label: '4 Columns' },
              { value: '5', label: '5 Columns' },
              { value: '6', label: '6 Columns' },
            ]}
          />
          <SelectProp
            label="Gap"
            propKey="gap"
            defaultValue="4"
            options={[
              { value: '0', label: 'None' },
              { value: '2', label: '8px' },
              { value: '4', label: '16px' },
              { value: '6', label: '24px' },
              { value: '8', label: '32px' },
            ]}
          />
        </div>
      );

    case COMPONENT_TYPES.SPACER:
      return (
        <div className="space-y-4">
          <SelectProp
            label="Height"
            propKey="size"
            defaultValue="8"
            options={[
              { value: '2', label: '8px' },
              { value: '4', label: '16px' },
              { value: '6', label: '24px' },
              { value: '8', label: '32px' },
              { value: '12', label: '48px' },
              { value: '16', label: '64px' },
              { value: '24', label: '96px' },
              { value: '32', label: '128px' },
            ]}
          />
        </div>
      );

    case COMPONENT_TYPES.SIDEBAR:
      return (
        <div className="space-y-4">
          <SelectProp
            label="Width"
            propKey="width"
            defaultValue="64"
            options={[
              { value: '48', label: '192px (w-48)' },
              { value: '56', label: '224px (w-56)' },
              { value: '64', label: '256px (w-64)' },
              { value: '72', label: '288px (w-72)' },
              { value: '80', label: '320px (w-80)' },
            ]}
          />
        </div>
      );

    // ============ INTERACTIVE ============
    case COMPONENT_TYPES.ACCORDION:
      return (
        <div className="space-y-4">
          <TextPropInput label="Title" propKey="title" placeholder="Accordion Title" />
          <TextPropInput label="Content" propKey="content" placeholder="Accordion content..." multiline />
          <SwitchProp label="Default Open" propKey="defaultOpen" />
        </div>
      );

    case COMPONENT_TYPES.TABS:
      return (
        <div className="space-y-4">
          <TextPropInput label="Tab Labels (comma separated)" propKey="tabs" placeholder="Tab 1, Tab 2, Tab 3" />
          <SelectProp
            label="Default Active Tab"
            propKey="activeTab"
            defaultValue="0"
            options={[
              { value: '0', label: 'First Tab' },
              { value: '1', label: 'Second Tab' },
              { value: '2', label: 'Third Tab' },
            ]}
          />
        </div>
      );

    case COMPONENT_TYPES.MODAL:
      return (
        <div className="space-y-4">
          <TextPropInput label="Trigger Button Text" propKey="triggerText" placeholder="Open Modal" />
          <TextPropInput label="Modal Title" propKey="title" placeholder="Modal Title" />
          <TextPropInput label="Modal Content" propKey="content" placeholder="Modal content..." multiline />
        </div>
      );

    case COMPONENT_TYPES.TOOLTIP:
      return (
        <div className="space-y-4">
          <TextPropInput label="Trigger Text" propKey="text" placeholder="Hover me" />
          <TextPropInput label="Tooltip Text" propKey="tooltip" placeholder="Tooltip message" />
          <SelectProp
            label="Position"
            propKey="position"
            defaultValue="top"
            options={[
              { value: 'top', label: 'Top' },
              { value: 'bottom', label: 'Bottom' },
            ]}
          />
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
    
    const categoryOptions = TAILWIND_OPTIONS[category] || [];
    newClasses = newClasses.filter((c) => !categoryOptions.includes(c));
    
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
