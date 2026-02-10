import { useState, useEffect } from "react";
import { DndContext, closestCenter } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
  arrayMove,
} from "@dnd-kit/sortable";
import LinkItem from "./LinkItem";

const defaultLinks = [
  { id: 1, title: "Instagram", url: "https://instagram.com", enabled: true },
  { id: 2, title: "LinkedIn", url: "https://linkedin.com", enabled: true },
  { id: 3, title: "Website", url: "https://example.com", enabled: false },
];

export default function LinkList() {
  const [links, setLinks] = useState(() => {
    const saved = localStorage.getItem("links");
    return saved ? JSON.parse(saved) : defaultLinks;
  });

  useEffect(() => {
    localStorage.setItem("links", JSON.stringify(links));
  }, [links]);

  const toggleLink = (id) => {
    setLinks(prev =>
      prev.map(link =>
        link.id === id ? { ...link, enabled: !link.enabled } : link
      )
    );
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    setLinks(items => {
      const oldIndex = items.findIndex(i => i.id === active.id);
      const newIndex = items.findIndex(i => i.id === over.id);
      return arrayMove(items, oldIndex, newIndex);
    });
  };

  return (
    <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <SortableContext
        items={links.map(l => l.id)}
        strategy={verticalListSortingStrategy}
      >
        <div className="space-y-4">
          {links.map(link => (
            <LinkItem
              key={link.id}
              link={link}
              onToggle={toggleLink}
            />
          ))}
        </div>
      </SortableContext>
    </DndContext>
  );
}
