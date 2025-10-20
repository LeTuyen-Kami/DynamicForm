import React from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

interface DndItemProps {
  id: string;
  children: React.ReactNode;
}

export const DndItem: React.FC<DndItemProps> = ({ id, children }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
    isOver,
  } = useSortable({
    id,
    transition: {
      duration: 150,
      easing: "cubic-bezier(0.25, 1, 0.5, 1)",
    },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.3 : 1,
    zIndex: isDragging ? 1000 : "auto",
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`transition-all duration-150 ease-out ${
        isDragging
          ? "scale-95 shadow-2xl ring-2 ring-blue-500 ring-opacity-50"
          : isOver
          ? "scale-102 shadow-lg"
          : "hover:shadow-md hover:scale-101"
      }`}
    >
      {React.Children.map(children, (child) => {
        if (React.isValidElement(child)) {
          return React.cloneElement(child, {
            dragHandleProps: {
              ...attributes,
              ...listeners,
            },
          } as any);
        }
        return child;
      })}
    </div>
  );
};
