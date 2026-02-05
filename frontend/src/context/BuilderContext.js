import React, { createContext, useContext, useState, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { COMPONENT_DEFINITIONS } from '@/lib/builderTypes';

const BuilderContext = createContext(null);

export const useBuilder = () => {
  const context = useContext(BuilderContext);
  if (!context) {
    throw new Error('useBuilder must be used within a BuilderProvider');
  }
  return context;
};

export const BuilderProvider = ({ children }) => {
  // Canvas elements tree
  const [elements, setElements] = useState([]);
  // Currently selected element
  const [selectedId, setSelectedId] = useState(null);
  // Preview viewport size
  const [viewport, setViewport] = useState('desktop');
  // History for undo/redo
  const [history, setHistory] = useState([[]]);
  const [historyIndex, setHistoryIndex] = useState(0);
  // Code export modal
  const [showExport, setShowExport] = useState(false);
  // Preview mode
  const [previewMode, setPreviewMode] = useState(false);

  // Save to history
  const saveHistory = useCallback((newElements) => {
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push(newElements);
    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);
  }, [history, historyIndex]);

  // Create a new element from component type
  const createElement = useCallback((componentType, parentId = null) => {
    const definition = COMPONENT_DEFINITIONS[componentType];
    if (!definition) return null;

    return {
      id: uuidv4(),
      type: componentType,
      props: { ...definition.defaultProps },
      classes: definition.defaultClasses,
      children: definition.canHaveChildren ? [] : undefined,
      parentId,
    };
  }, []);

  // Add element to canvas or parent
  const addElement = useCallback((componentType, parentId = null, index = -1) => {
    const newElement = createElement(componentType, parentId);
    if (!newElement) return;

    setElements((prev) => {
      let newElements;
      
      if (parentId) {
        // Add to parent's children
        newElements = addToParent(prev, parentId, newElement, index);
      } else {
        // Add to root
        if (index >= 0) {
          newElements = [...prev.slice(0, index), newElement, ...prev.slice(index)];
        } else {
          newElements = [...prev, newElement];
        }
      }
      
      saveHistory(newElements);
      return newElements;
    });

    setSelectedId(newElement.id);
    return newElement.id;
  }, [createElement, saveHistory]);

  // Helper to add element to parent's children
  const addToParent = (elements, parentId, newElement, index) => {
    return elements.map((el) => {
      if (el.id === parentId) {
        const newChildren = el.children ? [...el.children] : [];
        if (index >= 0) {
          newChildren.splice(index, 0, newElement);
        } else {
          newChildren.push(newElement);
        }
        return { ...el, children: newChildren };
      }
      if (el.children) {
        return { ...el, children: addToParent(el.children, parentId, newElement, index) };
      }
      return el;
    });
  };

  // Update element properties
  const updateElement = useCallback((id, updates) => {
    setElements((prev) => {
      const newElements = updateInTree(prev, id, updates);
      saveHistory(newElements);
      return newElements;
    });
  }, [saveHistory]);

  // Helper to update element in tree
  const updateInTree = (elements, id, updates) => {
    return elements.map((el) => {
      if (el.id === id) {
        return { ...el, ...updates };
      }
      if (el.children) {
        return { ...el, children: updateInTree(el.children, id, updates) };
      }
      return el;
    });
  };

  // Delete element
  const deleteElement = useCallback((id) => {
    setElements((prev) => {
      const newElements = removeFromTree(prev, id);
      saveHistory(newElements);
      return newElements;
    });
    if (selectedId === id) {
      setSelectedId(null);
    }
  }, [selectedId, saveHistory]);

  // Helper to remove element from tree
  const removeFromTree = (elements, id) => {
    return elements.filter((el) => {
      if (el.id === id) return false;
      if (el.children) {
        el.children = removeFromTree(el.children, id);
      }
      return true;
    });
  };

  // Move element
  const moveElement = useCallback((sourceId, targetParentId, targetIndex) => {
    setElements((prev) => {
      // Find and remove the source element
      let sourceElement = null;
      const findAndRemove = (elements) => {
        return elements.filter((el) => {
          if (el.id === sourceId) {
            sourceElement = { ...el };
            return false;
          }
          if (el.children) {
            el.children = findAndRemove(el.children);
          }
          return true;
        });
      };

      let newElements = findAndRemove([...prev].map(el => ({...el, children: el.children ? [...el.children] : undefined})));
      
      if (!sourceElement) return prev;

      // Add to new location
      sourceElement.parentId = targetParentId;
      
      if (targetParentId) {
        newElements = addToParent(newElements, targetParentId, sourceElement, targetIndex);
      } else {
        if (targetIndex >= 0) {
          newElements = [...newElements.slice(0, targetIndex), sourceElement, ...newElements.slice(targetIndex)];
        } else {
          newElements.push(sourceElement);
        }
      }

      saveHistory(newElements);
      return newElements;
    });
  }, [saveHistory]);

  // Duplicate element
  const duplicateElement = useCallback((id) => {
    const findElement = (elements) => {
      for (const el of elements) {
        if (el.id === id) return el;
        if (el.children) {
          const found = findElement(el.children);
          if (found) return found;
        }
      }
      return null;
    };

    const element = findElement(elements);
    if (!element) return;

    const duplicateWithNewIds = (el) => ({
      ...el,
      id: uuidv4(),
      children: el.children ? el.children.map(duplicateWithNewIds) : undefined,
    });

    const newElement = duplicateWithNewIds(element);

    setElements((prev) => {
      let newElements;
      if (element.parentId) {
        newElements = addToParent(prev, element.parentId, newElement, -1);
      } else {
        newElements = [...prev, newElement];
      }
      saveHistory(newElements);
      return newElements;
    });

    setSelectedId(newElement.id);
  }, [elements, saveHistory]);

  // Find element by ID
  const findElement = useCallback((id) => {
    const search = (elements) => {
      for (const el of elements) {
        if (el.id === id) return el;
        if (el.children) {
          const found = search(el.children);
          if (found) return found;
        }
      }
      return null;
    };
    return search(elements);
  }, [elements]);

  // Undo
  const undo = useCallback(() => {
    if (historyIndex > 0) {
      setHistoryIndex(historyIndex - 1);
      setElements(history[historyIndex - 1]);
    }
  }, [history, historyIndex]);

  // Redo
  const redo = useCallback(() => {
    if (historyIndex < history.length - 1) {
      setHistoryIndex(historyIndex + 1);
      setElements(history[historyIndex + 1]);
    }
  }, [history, historyIndex]);

  // Clear canvas
  const clearCanvas = useCallback(() => {
    setElements([]);
    setSelectedId(null);
    saveHistory([]);
  }, [saveHistory]);

  const value = {
    elements,
    setElements,
    selectedId,
    setSelectedId,
    viewport,
    setViewport,
    showExport,
    setShowExport,
    previewMode,
    setPreviewMode,
    addElement,
    updateElement,
    deleteElement,
    moveElement,
    duplicateElement,
    findElement,
    undo,
    redo,
    canUndo: historyIndex > 0,
    canRedo: historyIndex < history.length - 1,
    clearCanvas,
  };

  return (
    <BuilderContext.Provider value={value}>
      {children}
    </BuilderContext.Provider>
  );
};
