import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

export default function LinkItem({ link, onToggle }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({ id: link.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={`bg-white p-4 rounded-xl shadow flex items-center justify-between
        cursor-grab transition-opacity duration-200
        ${!link.enabled ? "opacity-50" : ""}`}
    >
      {/* LEFT CONTENT */}
      <div>
        <p className="font-semibold">{link.title}</p>
        <p className="text-sm text-gray-500">{link.url}</p>
      </div>

      {/* TOGGLE  */}
      <button
        onPointerDown={(e) => e.stopPropagation()}  
        onClick={() => onToggle(link.id)}
        className={`relative w-12 h-6 rounded-full transition-colors duration-300
          ${link.enabled ? "bg-purple-600" : "bg-gray-300"}`}
      >
        <span
          className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full
            transition-transform duration-300
            ${link.enabled ? "translate-x-6" : "translate-x-0"}`}
        />
      </button>
    </div>
  );
}
