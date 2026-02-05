// Component types available in the builder
export const COMPONENT_TYPES = {
  // Basic elements
  BUTTON: 'button',
  TEXT: 'text',
  INPUT: 'input',
  IMAGE: 'image',
  DIVIDER: 'divider',
  
  // Typography
  HEADING: 'heading',
  PARAGRAPH: 'paragraph',
  LINK: 'link',
  BADGE: 'badge',
  CODE: 'code',
  
  // Form Elements
  TEXTAREA: 'textarea',
  CHECKBOX: 'checkbox',
  RADIO: 'radio',
  SELECT: 'select',
  LABEL: 'label',
  
  // Media
  VIDEO: 'video',
  ICON: 'icon',
  AVATAR: 'avatar',
  
  // Layout elements
  CONTAINER: 'container',
  CARD: 'card',
  FLEX: 'flex',
  GRID: 'grid',
  SECTION: 'section',
  HEADER: 'header',
  FOOTER: 'footer',
  SIDEBAR: 'sidebar',
  SPACER: 'spacer',
  
  // Interactive
  ACCORDION: 'accordion',
  TABS: 'tabs',
  MODAL: 'modal',
  TOOLTIP: 'tooltip',
};

// Component definitions with default props
export const COMPONENT_DEFINITIONS = {
  // ============ BASIC ELEMENTS ============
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
    defaultClasses: 'px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 font-medium cursor-pointer',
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
    defaultProps: {
      orientation: 'horizontal',
    },
    defaultClasses: 'w-full h-px bg-border my-4',
    canHaveChildren: false,
  },

  // ============ TYPOGRAPHY ============
  [COMPONENT_TYPES.HEADING]: {
    type: COMPONENT_TYPES.HEADING,
    label: 'Heading',
    icon: 'Heading',
    category: 'typography',
    color: 'component-heading',
    defaultProps: {
      text: 'Heading',
      level: 'h2',
    },
    defaultClasses: 'text-2xl font-bold text-foreground',
    canHaveChildren: false,
  },
  [COMPONENT_TYPES.PARAGRAPH]: {
    type: COMPONENT_TYPES.PARAGRAPH,
    label: 'Paragraph',
    icon: 'AlignLeft',
    category: 'typography',
    color: 'component-text',
    defaultProps: {
      text: 'This is a paragraph of text. You can edit this content and style it using the properties panel.',
    },
    defaultClasses: 'text-base text-foreground leading-relaxed',
    canHaveChildren: false,
  },
  [COMPONENT_TYPES.LINK]: {
    type: COMPONENT_TYPES.LINK,
    label: 'Link',
    icon: 'Link',
    category: 'typography',
    color: 'component-link',
    defaultProps: {
      text: 'Click here',
      href: '#',
      target: '_self',
    },
    defaultClasses: 'text-primary hover:underline cursor-pointer',
    canHaveChildren: false,
  },
  [COMPONENT_TYPES.BADGE]: {
    type: COMPONENT_TYPES.BADGE,
    label: 'Badge',
    icon: 'Tag',
    category: 'typography',
    color: 'component-badge',
    defaultProps: {
      text: 'Badge',
      variant: 'default',
    },
    defaultClasses: 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary text-primary-foreground',
    canHaveChildren: false,
  },
  [COMPONENT_TYPES.CODE]: {
    type: COMPONENT_TYPES.CODE,
    label: 'Code',
    icon: 'Code',
    category: 'typography',
    color: 'component-code',
    defaultProps: {
      text: 'const hello = "world";',
      language: 'javascript',
    },
    defaultClasses: 'font-mono text-sm bg-muted px-2 py-1 rounded text-foreground',
    canHaveChildren: false,
  },

  // ============ FORM ELEMENTS ============
  [COMPONENT_TYPES.TEXTAREA]: {
    type: COMPONENT_TYPES.TEXTAREA,
    label: 'Textarea',
    icon: 'FileText',
    category: 'form',
    color: 'component-input',
    defaultProps: {
      placeholder: 'Enter your message...',
      rows: 4,
    },
    defaultClasses: 'w-full px-3 py-2 border border-input rounded-md bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-y',
    canHaveChildren: false,
  },
  [COMPONENT_TYPES.CHECKBOX]: {
    type: COMPONENT_TYPES.CHECKBOX,
    label: 'Checkbox',
    icon: 'CheckSquare',
    category: 'form',
    color: 'component-checkbox',
    defaultProps: {
      label: 'Check this option',
      checked: false,
    },
    defaultClasses: 'flex items-center gap-2',
    canHaveChildren: false,
  },
  [COMPONENT_TYPES.RADIO]: {
    type: COMPONENT_TYPES.RADIO,
    label: 'Radio',
    icon: 'Circle',
    category: 'form',
    color: 'component-radio',
    defaultProps: {
      label: 'Option',
      name: 'radio-group',
      checked: false,
    },
    defaultClasses: 'flex items-center gap-2',
    canHaveChildren: false,
  },
  [COMPONENT_TYPES.SELECT]: {
    type: COMPONENT_TYPES.SELECT,
    label: 'Select',
    icon: 'ChevronDown',
    category: 'form',
    color: 'component-select',
    defaultProps: {
      placeholder: 'Select an option',
      options: 'Option 1, Option 2, Option 3',
    },
    defaultClasses: 'w-full px-3 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring',
    canHaveChildren: false,
  },
  [COMPONENT_TYPES.LABEL]: {
    type: COMPONENT_TYPES.LABEL,
    label: 'Label',
    icon: 'Tag',
    category: 'form',
    color: 'component-label',
    defaultProps: {
      text: 'Label',
      required: false,
    },
    defaultClasses: 'text-sm font-medium text-foreground',
    canHaveChildren: false,
  },

  // ============ MEDIA ============
  [COMPONENT_TYPES.VIDEO]: {
    type: COMPONENT_TYPES.VIDEO,
    label: 'Video',
    icon: 'Video',
    category: 'media',
    color: 'component-video',
    defaultProps: {
      src: 'https://www.w3schools.com/html/mov_bbb.mp4',
      poster: '',
      controls: true,
      autoplay: false,
      loop: false,
    },
    defaultClasses: 'w-full rounded-lg',
    canHaveChildren: false,
  },
  [COMPONENT_TYPES.ICON]: {
    type: COMPONENT_TYPES.ICON,
    label: 'Icon',
    icon: 'Smile',
    category: 'media',
    color: 'component-icon',
    defaultProps: {
      name: 'Star',
      size: '24',
    },
    defaultClasses: 'text-foreground',
    canHaveChildren: false,
  },
  [COMPONENT_TYPES.AVATAR]: {
    type: COMPONENT_TYPES.AVATAR,
    label: 'Avatar',
    icon: 'User',
    category: 'media',
    color: 'component-avatar',
    defaultProps: {
      src: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
      alt: 'Avatar',
      fallback: 'JD',
      size: 'md',
    },
    defaultClasses: 'rounded-full overflow-hidden',
    canHaveChildren: false,
  },

  // ============ LAYOUT ============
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
  [COMPONENT_TYPES.SECTION]: {
    type: COMPONENT_TYPES.SECTION,
    label: 'Section',
    icon: 'Rows',
    category: 'layout',
    color: 'component-section',
    defaultProps: {},
    defaultClasses: 'py-12 px-6 bg-background',
    canHaveChildren: true,
  },
  [COMPONENT_TYPES.HEADER]: {
    type: COMPONENT_TYPES.HEADER,
    label: 'Header',
    icon: 'PanelTop',
    category: 'layout',
    color: 'component-header',
    defaultProps: {},
    defaultClasses: 'w-full px-6 py-4 bg-card border-b border-border flex items-center justify-between',
    canHaveChildren: true,
  },
  [COMPONENT_TYPES.FOOTER]: {
    type: COMPONENT_TYPES.FOOTER,
    label: 'Footer',
    icon: 'PanelBottom',
    category: 'layout',
    color: 'component-footer',
    defaultProps: {},
    defaultClasses: 'w-full px-6 py-4 bg-card border-t border-border',
    canHaveChildren: true,
  },
  [COMPONENT_TYPES.SIDEBAR]: {
    type: COMPONENT_TYPES.SIDEBAR,
    label: 'Sidebar',
    icon: 'PanelLeft',
    category: 'layout',
    color: 'component-sidebar',
    defaultProps: {
      width: '64',
    },
    defaultClasses: 'w-64 h-full bg-card border-r border-border p-4 flex flex-col',
    canHaveChildren: true,
  },
  [COMPONENT_TYPES.SPACER]: {
    type: COMPONENT_TYPES.SPACER,
    label: 'Spacer',
    icon: 'MoveVertical',
    category: 'layout',
    color: 'component-spacer',
    defaultProps: {
      size: '8',
    },
    defaultClasses: 'h-8',
    canHaveChildren: false,
  },

  // ============ INTERACTIVE ============
  [COMPONENT_TYPES.ACCORDION]: {
    type: COMPONENT_TYPES.ACCORDION,
    label: 'Accordion',
    icon: 'ChevronDown',
    category: 'interactive',
    color: 'component-accordion',
    defaultProps: {
      title: 'Accordion Title',
      content: 'This is the accordion content. Click the header to expand or collapse.',
      defaultOpen: false,
    },
    defaultClasses: 'w-full border border-border rounded-lg overflow-hidden',
    canHaveChildren: false,
  },
  [COMPONENT_TYPES.TABS]: {
    type: COMPONENT_TYPES.TABS,
    label: 'Tabs',
    icon: 'LayoutList',
    category: 'interactive',
    color: 'component-tabs',
    defaultProps: {
      tabs: 'Tab 1, Tab 2, Tab 3',
      activeTab: '0',
    },
    defaultClasses: 'w-full',
    canHaveChildren: false,
  },
  [COMPONENT_TYPES.MODAL]: {
    type: COMPONENT_TYPES.MODAL,
    label: 'Modal',
    icon: 'Maximize2',
    category: 'interactive',
    color: 'component-modal',
    defaultProps: {
      triggerText: 'Open Modal',
      title: 'Modal Title',
      content: 'This is the modal content.',
    },
    defaultClasses: '',
    canHaveChildren: false,
  },
  [COMPONENT_TYPES.TOOLTIP]: {
    type: COMPONENT_TYPES.TOOLTIP,
    label: 'Tooltip',
    icon: 'MessageSquare',
    category: 'interactive',
    color: 'component-tooltip',
    defaultProps: {
      text: 'Hover me',
      tooltip: 'This is a tooltip message',
      position: 'top',
    },
    defaultClasses: 'inline-block',
    canHaveChildren: false,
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
  typography: {
    label: 'Typography',
    components: [
      COMPONENT_TYPES.HEADING,
      COMPONENT_TYPES.PARAGRAPH,
      COMPONENT_TYPES.LINK,
      COMPONENT_TYPES.BADGE,
      COMPONENT_TYPES.CODE,
    ],
  },
  form: {
    label: 'Form Elements',
    components: [
      COMPONENT_TYPES.TEXTAREA,
      COMPONENT_TYPES.CHECKBOX,
      COMPONENT_TYPES.RADIO,
      COMPONENT_TYPES.SELECT,
      COMPONENT_TYPES.LABEL,
    ],
  },
  media: {
    label: 'Media',
    components: [
      COMPONENT_TYPES.VIDEO,
      COMPONENT_TYPES.ICON,
      COMPONENT_TYPES.AVATAR,
    ],
  },
  layout: {
    label: 'Layout',
    components: [
      COMPONENT_TYPES.CONTAINER,
      COMPONENT_TYPES.CARD,
      COMPONENT_TYPES.FLEX,
      COMPONENT_TYPES.GRID,
      COMPONENT_TYPES.SECTION,
      COMPONENT_TYPES.HEADER,
      COMPONENT_TYPES.FOOTER,
      COMPONENT_TYPES.SIDEBAR,
      COMPONENT_TYPES.SPACER,
    ],
  },
  interactive: {
    label: 'Interactive',
    components: [
      COMPONENT_TYPES.ACCORDION,
      COMPONENT_TYPES.TABS,
      COMPONENT_TYPES.MODAL,
      COMPONENT_TYPES.TOOLTIP,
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

// Available icons for the Icon component
export const AVAILABLE_ICONS = [
  'Star', 'Heart', 'Home', 'User', 'Settings', 'Search', 'Mail', 'Phone', 'Calendar', 'Clock',
  'Check', 'X', 'Plus', 'Minus', 'Edit', 'Trash', 'Download', 'Upload', 'Share', 'Copy',
  'Eye', 'EyeOff', 'Lock', 'Unlock', 'Bell', 'BellOff', 'Bookmark', 'Flag', 'Award', 'Gift',
  'ShoppingCart', 'CreditCard', 'Wallet', 'DollarSign', 'Percent', 'TrendingUp', 'TrendingDown',
  'BarChart', 'PieChart', 'Activity', 'Zap', 'Sun', 'Moon', 'Cloud', 'CloudRain', 'Umbrella',
  'Map', 'MapPin', 'Navigation', 'Compass', 'Globe', 'Plane', 'Car', 'Truck', 'Ship', 'Bike',
];
