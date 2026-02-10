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
      className={`bg-white p-4 rounded-xl shadow
        flex items-center justify-between
        ${!link.enabled ? "opacity-50" : ""}`}
    >
      {/* LEFT: DRAG HANDLE ONLY */}
      <div className="flex items-center gap-3">
        <span
          {...attributes}
          {...listeners}
          className="cursor-grab text-xl select-none touch-manipulation"
        >
          ☰
        </span>

        <div>
          <p className="font-semibold">{link.title}</p>
          <p className="text-sm text-gray-500">{link.url}</p>
        </div>
      </div>

      {/* RIGHT: TOGGLE (HARD STOP EVENTS) */}
      <button
        type="button"
        onPointerDown={(e) => {
          e.preventDefault();
          e.stopPropagation();
        }}
        onTouchStart={(e) => {
          e.preventDefault();
          e.stopPropagation();
        }}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          onToggle(link.id);
        }}
        className={`relative w-12 h-6 rounded-full
          transition-colors duration-300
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
