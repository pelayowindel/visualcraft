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
        case COMPONENT_TYPES.BUTTON:
          return `${spaces}<button className="${classes}">\n${spaces}  ${element.props?.text || 'Button'}\n${spaces}</button>`;
        
        case COMPONENT_TYPES.TEXT:
          const Tag = element.props?.tag || 'p';
          return `${spaces}<${Tag} className="${classes}">\n${spaces}  ${element.props?.text || 'Text'}\n${spaces}</${Tag}>`;
        
        case COMPONENT_TYPES.INPUT:
          return `${spaces}<input\n${spaces}  type="${element.props?.inputType || 'text'}"\n${spaces}  placeholder="${element.props?.placeholder || ''}"\n${spaces}  className="${classes}"\n${spaces}/>`;
        
        case COMPONENT_TYPES.IMAGE:
          return `${spaces}<img\n${spaces}  src="${element.props?.src || ''}"\n${spaces}  alt="${element.props?.alt || ''}"\n${spaces}  className="${classes}"\n${spaces}/>`;
        
        case COMPONENT_TYPES.DIVIDER:
          return `${spaces}<div className="${classes}" />`;
        
        case COMPONENT_TYPES.CONTAINER:
        case COMPONENT_TYPES.CARD:
          const containerChildren = element.children && element.children.length > 0
            ? element.children.map(child => generateElementCode(child, indent + 2)).join('\n')
            : `${spaces}  {/* Add content here */}`;
          return `${spaces}<div className="${classes}">\n${containerChildren}\n${spaces}</div>`;
        
        case COMPONENT_TYPES.FLEX:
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
        
        case COMPONENT_TYPES.GRID:
          const gridClasses = [
            classes,
            element.props?.columns ? `grid-cols-${element.props.columns}` : '',
            element.props?.gap ? `gap-${element.props.gap}` : '',
          ].filter(Boolean).join(' ');
          const gridChildren = element.children && element.children.length > 0
            ? element.children.map(child => generateElementCode(child, indent + 2)).join('\n')
            : `${spaces}  {/* Add grid items here */}`;
          return `${spaces}<div className="${gridClasses}">\n${gridChildren}\n${spaces}</div>`;
        
        default:
          return `${spaces}<div className="${classes}">Unknown component</div>`;
      }
    };

    const elementsCode = elements.map(el => generateElementCode(el, 4)).join('\n\n');

    return `import React from 'react';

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
          const tag = element.props?.tag || 'p';
          return `${spaces}<${tag} class="${classes}">${element.props?.text || 'Text'}</${tag}>`;
        
        case COMPONENT_TYPES.INPUT:
          return `${spaces}<input type="${element.props?.inputType || 'text'}" placeholder="${element.props?.placeholder || ''}" class="${classes}" />`;
        
        case COMPONENT_TYPES.IMAGE:
          return `${spaces}<img src="${element.props?.src || ''}" alt="${element.props?.alt || ''}" class="${classes}" />`;
        
        case COMPONENT_TYPES.DIVIDER:
          return `${spaces}<div class="${classes}"></div>`;
        
        case COMPONENT_TYPES.CONTAINER:
        case COMPONENT_TYPES.CARD:
        case COMPONENT_TYPES.FLEX:
        case COMPONENT_TYPES.GRID:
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
        
        default:
          return `${spaces}<div class="${classes}">Unknown</div>`;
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
