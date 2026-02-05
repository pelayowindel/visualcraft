import React from 'react';
import { BuilderProvider } from '@/context/BuilderContext';
import { DndProvider } from '@/components/builder/DndProvider';
import { Toolbar } from '@/components/builder/Toolbar';
import { ComponentPalette } from '@/components/builder/ComponentPalette';
import { Canvas } from '@/components/builder/Canvas';
import { PropertyPanel } from '@/components/builder/PropertyPanel';
import { CodeExport } from '@/components/builder/CodeExport';
import { Toaster } from '@/components/ui/sonner';

export const Builder = () => {
  return (
    <BuilderProvider>
      <DndProvider>
        <div className="h-screen flex flex-col bg-background">
          <Toolbar />
          <div className="flex-1 flex overflow-hidden">
            <ComponentPalette />
            <Canvas />
            <PropertyPanel />
          </div>
          <CodeExport />
        </div>
        <Toaster position="bottom-right" />
      </DndProvider>
    </BuilderProvider>
  );
};

export default Builder;
