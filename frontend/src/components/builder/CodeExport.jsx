import React, { useState, useMemo } from 'react';
import { Highlight, themes } from 'prism-react-renderer';
import { cn } from '@/lib/utils';
import { useBuilder } from '@/context/BuilderContext';
import { COMPONENT_TYPES } from '@/lib/builderTypes';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Copy, Check, Download, FileCode } from 'lucide-react';
import { toast } from 'sonner';

export const CodeExport = () => {
  const { showExport, setShowExport, elements } = useBuilder();
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState('tsx');

  // Generate TSX code from elements
  const generateTSX = useMemo(() => {
    const generateElementCode = (element, indent = 2) => {
      const spaces = ' '.repeat(indent);
      const classes = element.classes || '';
      
      switch (element.type) {
        // ============ BASIC ============
        case COMPONENT_TYPES.BUTTON:
          return `${spaces}<button className="${classes}">\n${spaces}  ${element.props?.text || 'Button'}\n${spaces}</button>`;
        
        case COMPONENT_TYPES.TEXT: {
          const Tag = element.props?.tag || 'p';
          return `${spaces}<${Tag} className="${classes}">\n${spaces}  ${element.props?.text || 'Text'}\n${spaces}</${Tag}>`;
        }
        
        case COMPONENT_TYPES.INPUT:
          return `${spaces}<input\n${spaces}  type="${element.props?.inputType || 'text'}"\n${spaces}  placeholder="${element.props?.placeholder || ''}"\n${spaces}  className="${classes}"\n${spaces}/>`;
        
        case COMPONENT_TYPES.IMAGE:
          return `${spaces}<img\n${spaces}  src="${element.props?.src || ''}"\n${spaces}  alt="${element.props?.alt || ''}"\n${spaces}  className="${classes}"\n${spaces}/>`;
        
        case COMPONENT_TYPES.DIVIDER:
          return `${spaces}<div className="${classes}" />`;

        // ============ TYPOGRAPHY ============
        case COMPONENT_TYPES.HEADING: {
          const HeadingTag = element.props?.level || 'h2';
          return `${spaces}<${HeadingTag} className="${classes}">\n${spaces}  ${element.props?.text || 'Heading'}\n${spaces}</${HeadingTag}>`;
        }

        case COMPONENT_TYPES.PARAGRAPH:
          return `${spaces}<p className="${classes}">\n${spaces}  ${element.props?.text || 'Paragraph text'}\n${spaces}</p>`;

        case COMPONENT_TYPES.LINK:
          return `${spaces}<a\n${spaces}  href="${element.props?.href || '#'}"\n${spaces}  target="${element.props?.target || '_self'}"\n${spaces}  className="${classes}"\n${spaces}>\n${spaces}  ${element.props?.text || 'Click here'}\n${spaces}</a>`;

        case COMPONENT_TYPES.BADGE:
          return `${spaces}<span className="${classes}">\n${spaces}  ${element.props?.text || 'Badge'}\n${spaces}</span>`;

        case COMPONENT_TYPES.CODE:
          return `${spaces}<code className="${classes}">\n${spaces}  ${element.props?.text || 'const x = 1;'}\n${spaces}</code>`;

        // ============ FORM ============
        case COMPONENT_TYPES.TEXTAREA:
          return `${spaces}<textarea\n${spaces}  placeholder="${element.props?.placeholder || ''}"\n${spaces}  rows={${element.props?.rows || 4}}\n${spaces}  className="${classes}"\n${spaces}/>`;

        case COMPONENT_TYPES.CHECKBOX:
          return `${spaces}<label className="${classes}">\n${spaces}  <input type="checkbox" className="w-4 h-4 mr-2" />\n${spaces}  ${element.props?.label || 'Checkbox'}\n${spaces}</label>`;

        case COMPONENT_TYPES.RADIO:
          return `${spaces}<label className="${classes}">\n${spaces}  <input type="radio" name="${element.props?.name || 'radio'}" className="w-4 h-4 mr-2" />\n${spaces}  ${element.props?.label || 'Radio'}\n${spaces}</label>`;

        case COMPONENT_TYPES.SELECT: {
          const options = (element.props?.options || 'Option 1, Option 2').split(',').map(o => o.trim());
          const optionsCode = options.map(opt => `${spaces}    <option value="${opt}">${opt}</option>`).join('\n');
          return `${spaces}<select className="${classes}">\n${spaces}  <option value="">${element.props?.placeholder || 'Select...'}</option>\n${optionsCode}\n${spaces}</select>`;
        }

        case COMPONENT_TYPES.LABEL:
          return `${spaces}<label className="${classes}">\n${spaces}  ${element.props?.text || 'Label'}${element.props?.required ? ' *' : ''}\n${spaces}</label>`;

        // ============ MEDIA ============
        case COMPONENT_TYPES.VIDEO:
          return `${spaces}<video\n${spaces}  src="${element.props?.src || ''}"\n${spaces}  controls={${element.props?.controls !== false}}\n${spaces}  className="${classes}"\n${spaces}/>`;

        case COMPONENT_TYPES.ICON:
          return `${spaces}<${element.props?.name || 'Star'} size={${element.props?.size || 24}} className="${classes}" />`;

        case COMPONENT_TYPES.AVATAR:
          return `${spaces}<img\n${spaces}  src="${element.props?.src || ''}"\n${spaces}  alt="${element.props?.alt || 'Avatar'}"\n${spaces}  className="${classes} w-12 h-12 rounded-full object-cover"\n${spaces}/>`;

        // ============ LAYOUT ============
        case COMPONENT_TYPES.CONTAINER:
        case COMPONENT_TYPES.CARD:
        case COMPONENT_TYPES.SECTION:
        case COMPONENT_TYPES.HEADER:
        case COMPONENT_TYPES.FOOTER:
        case COMPONENT_TYPES.SIDEBAR: {
          const containerChildren = element.children && element.children.length > 0
            ? element.children.map(child => generateElementCode(child, indent + 2)).join('\n')
            : `${spaces}  {/* Add content here */}`;
          return `${spaces}<div className="${classes}">\n${containerChildren}\n${spaces}</div>`;
        }
        
        case COMPONENT_TYPES.FLEX: {
          const flexClasses = [
            classes,
            element.props?.direction === 'col' ? 'flex-col' : '',
            element.props?.direction === 'row-reverse' ? 'flex-row-reverse' : '',
            element.props?.direction === 'col-reverse' ? 'flex-col-reverse' : '',
            element.props?.justify ? `justify-${element.props.justify}` : '',
            element.props?.align ? `items-${element.props.align}` : '',
            element.props?.gap ? `gap-${element.props.gap}` : '',
          ].filter(Boolean).join(' ');
          const flexChildren = element.children && element.children.length > 0
            ? element.children.map(child => generateElementCode(child, indent + 2)).join('\n')
            : `${spaces}  {/* Add flex items here */}`;
          return `${spaces}<div className="${flexClasses}">\n${flexChildren}\n${spaces}</div>`;
        }
        
        case COMPONENT_TYPES.GRID: {
          const gridClasses = [
            classes,
            element.props?.columns ? `grid-cols-${element.props.columns}` : '',
            element.props?.gap ? `gap-${element.props.gap}` : '',
          ].filter(Boolean).join(' ');
          const gridChildren = element.children && element.children.length > 0
            ? element.children.map(child => generateElementCode(child, indent + 2)).join('\n')
            : `${spaces}  {/* Add grid items here */}`;
          return `${spaces}<div className="${gridClasses}">\n${gridChildren}\n${spaces}</div>`;
        }

        case COMPONENT_TYPES.SPACER:
          return `${spaces}<div className="h-${element.props?.size || 8}" />`;

        // ============ INTERACTIVE ============
        case COMPONENT_TYPES.ACCORDION:
          return `${spaces}{/* Accordion Component */}\n${spaces}<details className="${classes}">\n${spaces}  <summary className="cursor-pointer p-4 font-medium">${element.props?.title || 'Title'}</summary>\n${spaces}  <div className="p-4">${element.props?.content || 'Content'}</div>\n${spaces}</details>`;

        case COMPONENT_TYPES.TABS: {
          const tabs = (element.props?.tabs || 'Tab 1, Tab 2').split(',').map(t => t.trim());
          const tabButtons = tabs.map((tab, i) => `${spaces}    <button className="px-4 py-2">${tab}</button>`).join('\n');
          return `${spaces}{/* Tabs Component */}\n${spaces}<div className="${classes}">\n${spaces}  <div className="flex border-b">\n${tabButtons}\n${spaces}  </div>\n${spaces}  <div className="p-4">{/* Tab content */}</div>\n${spaces}</div>`;
        }

        case COMPONENT_TYPES.MODAL:
          return `${spaces}{/* Modal Component - Use your preferred modal library */}\n${spaces}<button className="px-4 py-2 bg-primary text-primary-foreground rounded">\n${spaces}  ${element.props?.triggerText || 'Open Modal'}\n${spaces}</button>`;

        case COMPONENT_TYPES.TOOLTIP:
          return `${spaces}{/* Tooltip - Use your preferred tooltip library */}\n${spaces}<span className="${classes}" title="${element.props?.tooltip || 'Tooltip'}">\n${spaces}  ${element.props?.text || 'Hover me'}\n${spaces}</span>`;
        
        default:
          return `${spaces}<div className="${classes}">{/* ${element.type} */}</div>`;
      }
    };

    const elementsCode = elements.map(el => generateElementCode(el, 4)).join('\n\n');

    return `import React from 'react';
// Import icons from lucide-react if using Icon components
// import { Star, Heart, ... } from 'lucide-react';

interface ComponentProps {
  className?: string;
}

export const GeneratedComponent: React.FC<ComponentProps> = ({ className }) => {
  return (
    <div className={\`\${className || ''}\`}>
${elementsCode}
    </div>
  );
};

export default GeneratedComponent;`;
  }, [elements]);

  // Generate HTML code
  const generateHTML = useMemo(() => {
    const generateElementHTML = (element, indent = 2) => {
      const spaces = ' '.repeat(indent);
      const classes = element.classes || '';
      
      switch (element.type) {
        case COMPONENT_TYPES.BUTTON:
          return `${spaces}<button class="${classes}">${element.props?.text || 'Button'}</button>`;
        
        case COMPONENT_TYPES.TEXT:
        case COMPONENT_TYPES.PARAGRAPH: {
          const tag = element.props?.tag || 'p';
          return `${spaces}<${tag} class="${classes}">${element.props?.text || 'Text'}</${tag}>`;
        }
        
        case COMPONENT_TYPES.INPUT:
          return `${spaces}<input type="${element.props?.inputType || 'text'}" placeholder="${element.props?.placeholder || ''}" class="${classes}" />`;
        
        case COMPONENT_TYPES.IMAGE:
        case COMPONENT_TYPES.AVATAR:
          return `${spaces}<img src="${element.props?.src || ''}" alt="${element.props?.alt || ''}" class="${classes}" />`;
        
        case COMPONENT_TYPES.DIVIDER:
        case COMPONENT_TYPES.SPACER:
          return `${spaces}<div class="${classes}"></div>`;

        case COMPONENT_TYPES.HEADING: {
          const tag = element.props?.level || 'h2';
          return `${spaces}<${tag} class="${classes}">${element.props?.text || 'Heading'}</${tag}>`;
        }

        case COMPONENT_TYPES.LINK:
          return `${spaces}<a href="${element.props?.href || '#'}" target="${element.props?.target || '_self'}" class="${classes}">${element.props?.text || 'Link'}</a>`;

        case COMPONENT_TYPES.BADGE:
        case COMPONENT_TYPES.CODE:
          const tag = element.type === COMPONENT_TYPES.CODE ? 'code' : 'span';
          return `${spaces}<${tag} class="${classes}">${element.props?.text || ''}</${tag}>`;

        case COMPONENT_TYPES.TEXTAREA:
          return `${spaces}<textarea placeholder="${element.props?.placeholder || ''}" rows="${element.props?.rows || 4}" class="${classes}"></textarea>`;

        case COMPONENT_TYPES.CHECKBOX:
          return `${spaces}<label class="${classes}"><input type="checkbox" class="mr-2" />${element.props?.label || 'Checkbox'}</label>`;

        case COMPONENT_TYPES.RADIO:
          return `${spaces}<label class="${classes}"><input type="radio" name="${element.props?.name || 'radio'}" class="mr-2" />${element.props?.label || 'Radio'}</label>`;

        case COMPONENT_TYPES.SELECT: {
          const options = (element.props?.options || 'Option 1, Option 2').split(',').map(o => o.trim());
          const optionsHTML = options.map(opt => `${spaces}  <option value="${opt}">${opt}</option>`).join('\n');
          return `${spaces}<select class="${classes}">\n${spaces}  <option value="">${element.props?.placeholder || 'Select...'}</option>\n${optionsHTML}\n${spaces}</select>`;
        }

        case COMPONENT_TYPES.LABEL:
          return `${spaces}<label class="${classes}">${element.props?.text || 'Label'}${element.props?.required ? ' *' : ''}</label>`;

        case COMPONENT_TYPES.VIDEO:
          return `${spaces}<video src="${element.props?.src || ''}" ${element.props?.controls !== false ? 'controls' : ''} class="${classes}"></video>`;

        case COMPONENT_TYPES.CONTAINER:
        case COMPONENT_TYPES.CARD:
        case COMPONENT_TYPES.FLEX:
        case COMPONENT_TYPES.GRID:
        case COMPONENT_TYPES.SECTION:
        case COMPONENT_TYPES.HEADER:
        case COMPONENT_TYPES.FOOTER:
        case COMPONENT_TYPES.SIDEBAR: {
          const children = element.children && element.children.length > 0
            ? '\n' + element.children.map(child => generateElementHTML(child, indent + 2)).join('\n') + '\n' + spaces
            : '';
          let finalClasses = classes;
          if (element.type === COMPONENT_TYPES.FLEX) {
            finalClasses = [
              classes,
              element.props?.direction === 'col' ? 'flex-col' : '',
              element.props?.justify ? `justify-${element.props.justify}` : '',
              element.props?.align ? `items-${element.props.align}` : '',
              element.props?.gap ? `gap-${element.props.gap}` : '',
            ].filter(Boolean).join(' ');
          } else if (element.type === COMPONENT_TYPES.GRID) {
            finalClasses = [
              classes,
              element.props?.columns ? `grid-cols-${element.props.columns}` : '',
              element.props?.gap ? `gap-${element.props.gap}` : '',
            ].filter(Boolean).join(' ');
          }
          return `${spaces}<div class="${finalClasses}">${children}</div>`;
        }

        case COMPONENT_TYPES.ACCORDION:
          return `${spaces}<details class="${classes}">\n${spaces}  <summary>${element.props?.title || 'Title'}</summary>\n${spaces}  <p>${element.props?.content || 'Content'}</p>\n${spaces}</details>`;

        case COMPONENT_TYPES.TABS:
          return `${spaces}<!-- Tabs component - implement with JavaScript -->\n${spaces}<div class="${classes}">Tabs: ${element.props?.tabs || 'Tab 1, Tab 2'}</div>`;

        case COMPONENT_TYPES.MODAL:
          return `${spaces}<button class="px-4 py-2 bg-blue-500 text-white rounded">${element.props?.triggerText || 'Open Modal'}</button>`;

        case COMPONENT_TYPES.TOOLTIP:
          return `${spaces}<span class="${classes}" title="${element.props?.tooltip || 'Tooltip'}">${element.props?.text || 'Hover me'}</span>`;
        
        default:
          return `${spaces}<div class="${classes}"><!-- ${element.type} --></div>`;
      }
    };

    const elementsHTML = elements.map(el => generateElementHTML(el, 4)).join('\n');

    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Generated UI</title>
  <script src="https://cdn.tailwindcss.com"></script>
</head>
<body>
  <div class="min-h-screen bg-gray-50">
${elementsHTML}
  </div>
</body>
</html>`;
  }, [elements]);

  const handleCopy = async () => {
    const code = activeTab === 'tsx' ? generateTSX : generateHTML;
    await navigator.clipboard.writeText(code);
    setCopied(true);
    toast.success('Code copied to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const code = activeTab === 'tsx' ? generateTSX : generateHTML;
    const filename = activeTab === 'tsx' ? 'GeneratedComponent.tsx' : 'index.html';
    const blob = new Blob([code], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success(`Downloaded ${filename}`);
  };

  return (
    <Dialog open={showExport} onOpenChange={setShowExport}>
      <DialogContent className="max-w-4xl h-[80vh] flex flex-col">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileCode className="w-5 h-5 text-primary" />
            Export Code
          </DialogTitle>
          <DialogDescription>
            Copy or download the generated code for your UI
          </DialogDescription>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
          <div className="flex items-center justify-between">
            <TabsList>
              <TabsTrigger value="tsx">TSX + Tailwind</TabsTrigger>
              <TabsTrigger value="html">HTML + Tailwind</TabsTrigger>
            </TabsList>

            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={handleCopy}>
                {copied ? (
                  <>
                    <Check className="w-4 h-4 mr-2" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 mr-2" />
                    Copy
                  </>
                )}
              </Button>
              <Button variant="default" size="sm" onClick={handleDownload}>
                <Download className="w-4 h-4 mr-2" />
                Download
              </Button>
            </div>
          </div>

          <TabsContent value="tsx" className="flex-1 mt-4">
            <ScrollArea className="h-full border rounded-lg">
              <Highlight
                theme={themes.github}
                code={generateTSX}
                language="tsx"
              >
                {({ className, style, tokens, getLineProps, getTokenProps }) => (
                  <pre
                    className={cn(className, 'p-4 text-sm font-mono')}
                    style={{ ...style, background: 'transparent' }}
                  >
                    {tokens.map((line, i) => (
                      <div key={i} {...getLineProps({ line })}>
                        <span className="inline-block w-8 text-muted-foreground/50 text-right mr-4 select-none">
                          {i + 1}
                        </span>
                        {line.map((token, key) => (
                          <span key={key} {...getTokenProps({ token })} />
                        ))}
                      </div>
                    ))}
                  </pre>
                )}
              </Highlight>
            </ScrollArea>
          </TabsContent>

          <TabsContent value="html" className="flex-1 mt-4">
            <ScrollArea className="h-full border rounded-lg">
              <Highlight
                theme={themes.github}
                code={generateHTML}
                language="html"
              >
                {({ className, style, tokens, getLineProps, getTokenProps }) => (
                  <pre
                    className={cn(className, 'p-4 text-sm font-mono')}
                    style={{ ...style, background: 'transparent' }}
                  >
                    {tokens.map((line, i) => (
                      <div key={i} {...getLineProps({ line })}>
                        <span className="inline-block w-8 text-muted-foreground/50 text-right mr-4 select-none">
                          {i + 1}
                        </span>
                        {line.map((token, key) => (
                          <span key={key} {...getTokenProps({ token })} />
                        ))}
                      </div>
                    ))}
                  </pre>
                )}
              </Highlight>
            </ScrollArea>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
};
