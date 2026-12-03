"use client";

import { GripVertical } from "lucide-react";
import { useState } from "react";
import { saveContentOrder } from "@/app/admin/actions";

export type SortableAdminItem = {
  id: string;
  title: string;
  meta?: string;
};

export function AdminSortableList({
  kind,
  initialItems,
}: {
  kind: "service" | "project" | "testimonial";
  initialItems: SortableAdminItem[];
}) {
  const [items, setItems] = useState(initialItems);
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [dirty, setDirty] = useState(false);

  function moveItem(id: string, offset: number) {
    setItems((current) => {
      const from = current.findIndex((item) => item.id === id);
      const to = Math.max(0, Math.min(current.length - 1, from + offset));
      if (from < 0 || from === to) return current;
      const next = [...current];
      const [moved] = next.splice(from, 1);
      next.splice(to, 0, moved);
      return next;
    });
    setDirty(true);
  }

  function dropBefore(targetId: string) {
    if (!draggedId || draggedId === targetId) return;
    setItems((current) => {
      const next = current.filter((item) => item.id !== draggedId);
      const targetIndex = next.findIndex((item) => item.id === targetId);
      const moved = current.find((item) => item.id === draggedId);
      if (!moved || targetIndex < 0) return current;
      next.splice(targetIndex, 0, moved);
      return next;
    });
    setDraggedId(null);
    setDirty(true);
  }

  if (items.length < 2) return null;

  return (
    <section className="admin-panel admin-order-panel">
      <div className="admin-panel-heading">
        <div><h2>Display order</h2><p>Drag items into position, or use the earlier/later controls.</p></div>
      </div>
      <form action={saveContentOrder} onSubmit={() => setDirty(false)}>
        <input type="hidden" name="kind" value={kind} />
        <input type="hidden" name="ids" value={JSON.stringify(items.map((item) => item.id))} />
        <div className="admin-sort-list">
          {items.map((item, index) => (
            <div
              className={`admin-sort-row ${draggedId === item.id ? "dragging" : ""}`}
              draggable
              key={item.id}
              onDragStart={(event) => {
                setDraggedId(item.id);
                event.dataTransfer.effectAllowed = "move";
              }}
              onDragOver={(event) => event.preventDefault()}
              onDrop={() => dropBefore(item.id)}
              onDragEnd={() => setDraggedId(null)}
            >
              <GripVertical size={20} aria-hidden="true" />
              <span><strong>{item.title}</strong>{item.meta ? <small>{item.meta}</small> : null}</span>
              <div>
                <button type="button" onClick={() => moveItem(item.id, -1)} disabled={index === 0}>Move earlier</button>
                <button type="button" onClick={() => moveItem(item.id, 1)} disabled={index === items.length - 1}>Move later</button>
              </div>
            </div>
          ))}
        </div>
        <button className="button button-dark admin-save-order" type="submit" disabled={!dirty}>Save order</button>
      </form>
    </section>
  );
}
