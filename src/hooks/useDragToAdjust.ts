import { useState, useCallback, useRef, useEffect } from "react";
import React from "react";

interface DragState {
  isDragging: boolean;
  startY: number;
  originalValue: number;
}

export function useDragToAdjust(
  initialValue: number,
  onAdjust: (newValue: number) => void,
  pixelsPerMinute: number = 2
) {
  const [dragState, setDragState] = useState<DragState>({
    isDragging: false,
    startY: 0,
    originalValue: initialValue,
  });

  const dragRef = useRef<HTMLDivElement>(null);

  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      
      setDragState({
        isDragging: true,
        startY: e.clientY,
        originalValue: initialValue,
      });

      document.body.style.cursor = "ns-resize";
    },
    [initialValue]
  );

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!dragState.isDragging) return;

      const deltaY = dragState.startY - e.clientY; // Inverted: up = positive
      const deltaMinutes = Math.round(deltaY / pixelsPerMinute);
      const newValue = dragState.originalValue + deltaMinutes * 60; // Convert to seconds

      if (newValue !== initialValue) {
        onAdjust(newValue);
      }
    },
    [dragState, initialValue, onAdjust, pixelsPerMinute]
  );

  const handleMouseUp = useCallback(() => {
    if (dragState.isDragging) {
      setDragState({
        isDragging: false,
        startY: 0,
        originalValue: 0,
      });
      document.body.style.cursor = "";
    }
  }, [dragState.isDragging]);

  // Attach global listeners when dragging
  useEffect(() => {
    if (dragState.isDragging) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);

      return () => {
        window.removeEventListener("mousemove", handleMouseMove);
        window.removeEventListener("mouseup", handleMouseUp);
      };
    }
  }, [dragState.isDragging, handleMouseMove, handleMouseUp]);

  return {
    dragRef,
    handleMouseDown,
    isDragging: dragState.isDragging,
  };
}

