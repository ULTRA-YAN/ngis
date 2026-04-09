"use client";

import { useState } from "react";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical, Eye, EyeOff, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { SignatureBlock, BlockConfig } from "@/types/blocks";
import { BLOCK_META } from "@/types/blocks";
import { BlockConfigForm } from "./block-configs";
import * as Icons from "lucide-react";

interface BlockListProps {
  blocks: SignatureBlock[];
  onChange: (blocks: SignatureBlock[]) => void;
}

function SortableBlockItem({
  block,
  onToggle,
  onConfigChange,
}: {
  block: SignatureBlock;
  onToggle: () => void;
  onConfigChange: (config: BlockConfig) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: block.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const meta = BLOCK_META[block.type];
  const IconComponent = (Icons as unknown as Record<string, React.ElementType>)[meta.icon] ?? Icons.Square;

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        "border border-[var(--card-border)] rounded-lg bg-[var(--card)] transition-shadow",
        isDragging && "shadow-lg z-10 opacity-80",
        !block.enabled && "opacity-50"
      )}
    >
      {/* Header */}
      <div className="flex items-center gap-2 px-3 py-2.5">
        <button
          {...attributes}
          {...listeners}
          className="cursor-grab active:cursor-grabbing text-[var(--muted)] hover:text-[var(--foreground)] touch-none"
        >
          <GripVertical className="h-4 w-4" />
        </button>
        <IconComponent className="h-4 w-4 text-[var(--accent)]" />
        <span className="flex-1 text-sm font-medium">{meta.label}</span>
        <button
          onClick={onToggle}
          className="text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
          title={block.enabled ? "Hide block" : "Show block"}
        >
          {block.enabled ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
        </button>
        <button
          onClick={() => setExpanded(!expanded)}
          className="text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
        >
          <ChevronRight
            className={cn("h-4 w-4 transition-transform", expanded && "rotate-90")}
          />
        </button>
      </div>

      {/* Config form */}
      {expanded && (
        <div className="border-t border-[var(--card-border)] px-3 py-3">
          <BlockConfigForm config={block.config} onChange={onConfigChange} />
        </div>
      )}
    </div>
  );
}

export default function BlockList({ blocks, onChange }: BlockListProps) {
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      const oldIndex = blocks.findIndex((b) => b.id === active.id);
      const newIndex = blocks.findIndex((b) => b.id === over.id);
      onChange(arrayMove(blocks, oldIndex, newIndex));
    }
  };

  const toggleBlock = (id: string) => {
    onChange(
      blocks.map((b) => (b.id === id ? { ...b, enabled: !b.enabled } : b))
    );
  };

  const updateConfig = (id: string, config: BlockConfig) => {
    onChange(
      blocks.map((b) => (b.id === id ? { ...b, config } : b))
    );
  };

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <SortableContext items={blocks.map((b) => b.id)} strategy={verticalListSortingStrategy}>
        <div className="space-y-2">
          {blocks.map((block) => (
            <SortableBlockItem
              key={block.id}
              block={block}
              onToggle={() => toggleBlock(block.id)}
              onConfigChange={(config) => updateConfig(block.id, config)}
            />
          ))}
        </div>
      </SortableContext>
    </DndContext>
  );
}
