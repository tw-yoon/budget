"use client";

import { useState } from "react";

// Drag-to-reorder for a list of rows. A row only becomes draggable while its
// handle is pressed, so text and buttons in it work as usual. The new order
// shows at once and is passed to `save` on drop; the caller reloads from the
// server, after which the local order is dropped.
export function useDragOrder<T>(
  items: T[],
  idOf: (item: T) => string,
  save: (ids: string[]) => Promise<void>
) {
  const [order, setOrder] = useState<string[] | null>(null);
  const [dragging, setDragging] = useState<string | null>(null);
  const [armed, setArmed] = useState<string | null>(null);

  const byId = new Map(items.map((i) => [idOf(i), i]));
  const list = order
    ? order.map((id) => byId.get(id)).filter((i): i is T => i !== undefined)
    : items;

  async function finish() {
    setDragging(null);
    setArmed(null);
    if (order && order.join() !== items.map(idOf).join()) await save(order);
    setOrder(null);
  }

  const rowProps = (id: string) => ({
    draggable: armed === id,
    onDragStart: (e: React.DragEvent) => {
      e.dataTransfer.effectAllowed = "move";
      setDragging(id);
    },
    onDragOver: (e: React.DragEvent) => {
      if (!dragging || !byId.has(dragging)) return;
      e.preventDefault();
      if (dragging === id) return;
      const ids = list.map(idOf);
      const from = ids.indexOf(dragging);
      const to = ids.indexOf(id);
      if (from < 0 || to < 0) return;
      ids.splice(to, 0, ...ids.splice(from, 1));
      setOrder(ids);
    },
    onDrop: (e: React.DragEvent) => e.preventDefault(),
    onDragEnd: finish,
    style: dragging === id ? { opacity: 0.4 } : undefined,
  });

  const handle = (id: string) =>
    items.length > 1 ? (
      <span
        aria-hidden
        title="Drag to reorder"
        onMouseDown={() => setArmed(id)}
        onMouseUp={() => setArmed(null)}
        className="drag-handle absolute bottom-0 left-0 top-0 flex w-[14px] cursor-grab items-center justify-center text-muted2 opacity-0 transition-opacity active:cursor-grabbing"
      >
        <svg width="8" height="12" viewBox="0 0 8 12" fill="currentColor">
          {[2, 6, 10].flatMap((y) => [
            <circle key={`l${y}`} cx="2" cy={y} r="1.1" />,
            <circle key={`r${y}`} cx="6" cy={y} r="1.1" />,
          ])}
        </svg>
      </span>
    ) : null;

  return { list, rowProps, handle };
}

export async function putOrder(url: string, ids: string[]) {
  await fetch(url, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ids }),
  });
}
