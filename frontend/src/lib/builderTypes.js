// Component types available in the builder
export const COMPONENT_TYPES = {
  // Basic elements
  BUTTON: 'button',
  TEXT: 'text',
  INPUT: 'input',
  IMAGE: 'image',
  DIVIDER: 'divider',
  // Layout elements
  CONTAINER: 'container',
  CARD: 'card',
  FLEX: 'flex',
  GRID: 'grid',
};

// Component definitions with default props
export const COMPONENT_DEFINITIONS = {
  [COMPONENT_TYPES.BUTTON]: {
    type: COMPONENT_TYPES.BUTTON,
    label: 'Button',
    icon: 'MousePointerClick',
    category: 'basic',
    color: 'component-button',
    defaultProps: {
      text: 'Button',
      variant: 'default',
      size: 'default',
    },
    defaultClasses: 'px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 font-medium',
    canHaveChildren: false,
  },
  [COMPONENT_TYPES.TEXT]: {
    type: COMPONENT_TYPES.TEXT,
    label: 'Text',
    icon: 'Type',
    category: 'basic',
    color: 'component-text',
    defaultProps: {
      text: 'Text block',
      tag: 'p',
    },
    defaultClasses: 'text-foreground',
    canHaveChildren: false,
  },
  [COMPONENT_TYPES.INPUT]: {
    type: COMPONENT_TYPES.INPUT,
    label: 'Input',
    icon: 'TextCursor',
    category: 'basic',
    color: 'component-input',
    defaultProps: {
      placeholder: 'Enter text...',
      inputType: 'text',
    },
    defaultClasses: 'px-3 py-2 border border-input rounded-md bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring w-full',
    canHaveChildren: false,
  },
  [COMPONENT_TYPES.IMAGE]: {
    type: COMPONENT_TYPES.IMAGE,
    label: 'Image',
    icon: 'ImageIcon',
    category: 'basic',
    color: 'component-image',
    defaultProps: {
      src: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=300&fit=crop',
      alt: 'Image',
    },
    defaultClasses: 'max-w-full h-auto rounded-md',
    canHaveChildren: false,
  },
  [COMPONENT_TYPES.DIVIDER]: {
    type: COMPONENT_TYPES.DIVIDER,
    label: 'Divider',
    icon: 'Minus',
    category: 'basic',
    color: 'component-divider',
    defaultProps: {},
    defaultClasses: 'w-full h-px bg-border my-4',
    canHaveChildren: false,
  },
  [COMPONENT_TYPES.CONTAINER]: {
    type: COMPONENT_TYPES.CONTAINER,
    label: 'Container',
    icon: 'Square',
    category: 'layout',
    color: 'component-container',
    defaultProps: {},
    defaultClasses: 'p-4 bg-card border border-border rounded-lg',
    canHaveChildren: true,
  },
  [COMPONENT_TYPES.CARD]: {
    type: COMPONENT_TYPES.CARD,
    label: 'Card',
    icon: 'CreditCard',
    category: 'layout',
    color: 'component-card',
    defaultProps: {},
    defaultClasses: 'p-6 bg-card border border-border rounded-xl shadow-sm',
    canHaveChildren: true,
  },
  [COMPONENT_TYPES.FLEX]: {
    type: COMPONENT_TYPES.FLEX,
    label: 'Flex',
    icon: 'AlignHorizontalSpaceAround',
    category: 'layout',
    color: 'component-flex',
    defaultProps: {
      direction: 'row',
      justify: 'start',
      align: 'start',
      gap: '4',
    },
    defaultClasses: 'flex p-4 border border-dashed border-border rounded-lg min-h-[100px]',
    canHaveChildren: true,
  },
  [COMPONENT_TYPES.GRID]: {
    type: COMPONENT_TYPES.GRID,
    label: 'Grid',
    icon: 'LayoutGrid',
    category: 'layout',
    color: 'component-grid',
    defaultProps: {
      columns: '2',
      gap: '4',
    },
    defaultClasses: 'grid grid-cols-2 gap-4 p-4 border border-dashed border-border rounded-lg min-h-[100px]',
    canHaveChildren: true,
  },
};

// Categories for grouping components
export const COMPONENT_CATEGORIES = {
  basic: {
    label: 'Basic Elements',
    components: [
      COMPONENT_TYPES.BUTTON,
      COMPONENT_TYPES.TEXT,
      COMPONENT_TYPES.INPUT,
      COMPONENT_TYPES.IMAGE,
      COMPONENT_TYPES.DIVIDER,
    ],
  },
  layout: {
    label: 'Layout',
    components: [
      COMPONENT_TYPES.CONTAINER,
      COMPONENT_TYPES.CARD,
      COMPONENT_TYPES.FLEX,
      COMPONENT_TYPES.GRID,
    ],
  },
};

// Viewport sizes for preview
export const VIEWPORT_SIZES = {
  desktop: { width: '100%', label: 'Desktop', icon: 'Monitor' },
  tablet: { width: '768px', label: 'Tablet', icon: 'Tablet' },
  mobile: { width: '375px', label: 'Mobile', icon: 'Smartphone' },
};

// Tailwind class categories for the property editor
export const TAILWIND_CATEGORIES = {
  spacing: {
    label: 'Spacing',
    properties: ['padding', 'margin'],
  },
  sizing: {
    label: 'Sizing',
    properties: ['width', 'height', 'minWidth', 'minHeight', 'maxWidth', 'maxHeight'],
  },
  typography: {
    label: 'Typography',
    properties: ['fontSize', 'fontWeight', 'textAlign', 'textColor', 'lineHeight', 'letterSpacing'],
  },
  background: {
    label: 'Background',
    properties: ['backgroundColor', 'backgroundOpacity'],
  },
  border: {
    label: 'Border',
    properties: ['borderWidth', 'borderColor', 'borderRadius', 'borderStyle'],
  },
  effects: {
    label: 'Effects',
    properties: ['shadow', 'opacity'],
  },
  layout: {
    label: 'Layout',
    properties: ['display', 'position', 'flexDirection', 'justifyContent', 'alignItems', 'gap'],
  },
};

// Common Tailwind class options
export const TAILWIND_OPTIONS = {
  padding: ['p-0', 'p-1', 'p-2', 'p-3', 'p-4', 'p-5', 'p-6', 'p-8', 'p-10', 'p-12', 'px-1', 'px-2', 'px-3', 'px-4', 'px-6', 'px-8', 'py-1', 'py-2', 'py-3', 'py-4', 'py-6', 'py-8'],
  margin: ['m-0', 'm-1', 'm-2', 'm-3', 'm-4', 'm-5', 'm-6', 'm-8', 'm-auto', 'mx-auto', 'mx-1', 'mx-2', 'mx-4', 'my-1', 'my-2', 'my-4', 'mt-1', 'mt-2', 'mt-4', 'mb-1', 'mb-2', 'mb-4'],
  width: ['w-auto', 'w-full', 'w-1/2', 'w-1/3', 'w-2/3', 'w-1/4', 'w-3/4', 'w-16', 'w-24', 'w-32', 'w-48', 'w-64', 'w-96'],
  height: ['h-auto', 'h-full', 'h-8', 'h-10', 'h-12', 'h-16', 'h-24', 'h-32', 'h-48', 'h-64', 'h-screen'],
  fontSize: ['text-xs', 'text-sm', 'text-base', 'text-lg', 'text-xl', 'text-2xl', 'text-3xl', 'text-4xl', 'text-5xl'],
  fontWeight: ['font-normal', 'font-medium', 'font-semibold', 'font-bold'],
  textAlign: ['text-left', 'text-center', 'text-right', 'text-justify'],
  textColor: ['text-foreground', 'text-muted-foreground', 'text-primary', 'text-secondary-foreground', 'text-destructive', 'text-success'],
  backgroundColor: ['bg-transparent', 'bg-background', 'bg-card', 'bg-muted', 'bg-primary', 'bg-secondary', 'bg-accent', 'bg-destructive', 'bg-success'],
  borderWidth: ['border-0', 'border', 'border-2', 'border-4'],
  borderColor: ['border-border', 'border-primary', 'border-muted', 'border-destructive', 'border-transparent'],
  borderRadius: ['rounded-none', 'rounded-sm', 'rounded', 'rounded-md', 'rounded-lg', 'rounded-xl', 'rounded-2xl', 'rounded-full'],
  borderStyle: ['border-solid', 'border-dashed', 'border-dotted'],
  shadow: ['shadow-none', 'shadow-sm', 'shadow', 'shadow-md', 'shadow-lg', 'shadow-xl'],
  opacity: ['opacity-0', 'opacity-25', 'opacity-50', 'opacity-75', 'opacity-100'],
  display: ['block', 'inline-block', 'inline', 'flex', 'inline-flex', 'grid', 'hidden'],
  flexDirection: ['flex-row', 'flex-row-reverse', 'flex-col', 'flex-col-reverse'],
  justifyContent: ['justify-start', 'justify-center', 'justify-end', 'justify-between', 'justify-around', 'justify-evenly'],
  alignItems: ['items-start', 'items-center', 'items-end', 'items-baseline', 'items-stretch'],
  gap: ['gap-0', 'gap-1', 'gap-2', 'gap-3', 'gap-4', 'gap-6', 'gap-8'],
  gridCols: ['grid-cols-1', 'grid-cols-2', 'grid-cols-3', 'grid-cols-4', 'grid-cols-6', 'grid-cols-12'],
};
