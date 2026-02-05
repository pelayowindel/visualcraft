import React from 'react';
import { cn } from '@/lib/utils';
import { useBuilder } from '@/context/BuilderContext';
import { VIEWPORT_SIZES } from '@/lib/builderTypes';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { 
  Undo2, 
  Redo2, 
  Trash2, 
  Monitor, 
  Tablet, 
  Smartphone, 
  Eye,
  EyeOff,
  Code,
  Layers
} from 'lucide-react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

const viewportIcons = {
  desktop: Monitor,
  tablet: Tablet,
  mobile: Smartphone,
};

export const Toolbar = () => {
  const {
    viewport,
    setViewport,
    previewMode,
    setPreviewMode,
    setShowExport,
    undo,
    redo,
    canUndo,
    canRedo,
    clearCanvas,
    elements,
  } = useBuilder();

  return (
    <TooltipProvider delayDuration={300}>
      <div className="h-14 bg-toolbar border-b border-border flex items-center justify-between px-4">
        {/* Left section - Logo and actions */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Layers className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-semibold text-foreground">UI Builder</span>
          </div>

          <Separator orientation="vertical" className="h-6" />

          <div className="flex items-center gap-1">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={undo}
                  disabled={!canUndo}
                  className="h-8 w-8"
                >
                  <Undo2 className="w-4 h-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Undo</TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={redo}
                  disabled={!canRedo}
                  className="h-8 w-8"
                >
                  <Redo2 className="w-4 h-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Redo</TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={clearCanvas}
                  disabled={elements.length === 0}
                  className="h-8 w-8 text-destructive hover:text-destructive"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Clear Canvas</TooltipContent>
            </Tooltip>
          </div>
        </div>

        {/* Center section - Viewport switcher */}
        <div className="flex items-center gap-1 bg-muted p-1 rounded-lg">
          {Object.entries(VIEWPORT_SIZES).map(([key, { label }]) => {
            const Icon = viewportIcons[key];
            return (
              <Tooltip key={key}>
                <TooltipTrigger asChild>
                  <Button
                    variant={viewport === key ? 'secondary' : 'ghost'}
                    size="sm"
                    onClick={() => setViewport(key)}
                    className={cn(
                      'h-8 px-3 gap-2',
                      viewport === key && 'bg-background shadow-sm'
                    )}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="text-xs hidden sm:inline">{label}</span>
                  </Button>
                </TooltipTrigger>
                <TooltipContent>{label}</TooltipContent>
              </Tooltip>
            );
          })}
        </div>

        {/* Right section - Preview and Export */}
        <div className="flex items-center gap-2">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant={previewMode ? 'default' : 'outline'}
                size="sm"
                onClick={() => setPreviewMode(!previewMode)}
                className="gap-2"
              >
                {previewMode ? (
                  <>
                    <EyeOff className="w-4 h-4" />
                    <span className="hidden sm:inline">Exit Preview</span>
                  </>
                ) : (
                  <>
                    <Eye className="w-4 h-4" />
                    <span className="hidden sm:inline">Preview</span>
                  </>
                )}
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              {previewMode ? 'Exit Preview Mode' : 'Preview Mode'}
            </TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="default"
                size="sm"
                onClick={() => setShowExport(true)}
                disabled={elements.length === 0}
                className="gap-2"
              >
                <Code className="w-4 h-4" />
                <span className="hidden sm:inline">Export Code</span>
              </Button>
            </TooltipTrigger>
            <TooltipContent>Export TSX Code</TooltipContent>
          </Tooltip>
        </div>
      </div>
    </TooltipProvider>
  );
};
