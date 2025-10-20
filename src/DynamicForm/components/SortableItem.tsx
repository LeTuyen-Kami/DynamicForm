import React from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Button, Space } from "antd";
import { Icon } from "@iconify/react";

interface SortableItemProps {
  id: string;
  children: React.ReactNode;
  isActive?: boolean;
  onSelect?: (id: string) => void;
  onDelete?: (id: string) => void;
  onCopy?: (id: string) => void;
  fieldLabel?: string;
  gridSpan?: number;
}

export const SortableItem: React.FC<SortableItemProps> = ({
  id,
  children,
  isActive = false,
  onSelect,
  onDelete,
  onCopy,
  fieldLabel,
  gridSpan,
}) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const gridSpanClass = `col-span-${gridSpan}`;

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`relative border-2 rounded-lg transition-all duration-200 cursor-pointer gap-3 ${gridSpanClass} ${
        isActive
          ? "border-blue-500 bg-blue-50"
          : "hover:border-gray-300 hover:bg-gray-50"
      }`}
      onClick={() => onSelect?.(id)}
    >
      <div className="flex border-b border-gray-200 p-2 py-1 items-center">
        <div
          {...attributes}
          {...listeners}
          className="text-gray-400 text-lg cursor-grab hover:text-blue-600 hover:bg-blue-50 p-2 rounded-lg transition-all duration-200 hover:scale-110 active:cursor-grabbing active:scale-95 w-fit"
          title="Drag to reorder"
        >
          <Icon icon="mdi:drag-vertical" />
        </div>
        <p className="text-sm font-semibold text-gray-700 ">
          {fieldLabel || "Field"}
        </p>
      </div>
      <div className="w-full p-2">
        <div className="flex-1">{children}</div>
      </div>
      {/* Drag Handle */}

      {/* Action Buttons */}
      <Space.Compact className="absolute top-2 right-2">
        {/* Copy Button */}
        <Button
          variant="filled"
          icon={<Icon icon="mdi:content-copy" />}
          className="w-6 h-6 min-w-6 p-0 flex items-center justify-center hover:scale-110 transition-transform"
          onClick={(e) => {
            e.stopPropagation();
            onCopy?.(id);
          }}
          title="Copy field"
        />
        {/* Delete Button */}
        <Button
          danger
          variant="filled"
          icon={<Icon icon="mdi:trash-can" />}
          className="w-6 h-6 min-w-6 p-0 flex items-center justify-center hover:scale-110 transition-transform"
          onClick={(e) => {
            e.stopPropagation();
            onDelete?.(id);
          }}
          title="Delete field"
        />
      </Space.Compact>
    </div>
  );
};
