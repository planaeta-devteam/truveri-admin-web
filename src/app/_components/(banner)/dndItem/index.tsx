import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import S from "./styles.module.scss";

const DndItem = ({ id }: { id: number }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
    position: isDragging ? "relative" : "inherit",
    zIndex: isDragging ? 1000 : 0,
    backdropFilter: isDragging ? "blur(2px)" : undefined,
    backgroundColor: isDragging ? "#ffffff5e" : "#fff",
    boxShadow: isDragging ? "0 0 7px rgb(228, 228, 228)" : undefined,
  };

  return (
    <div ref={setNodeRef} className={S["item"]} style={style}>
      <div
        className={S["handler"]}
        ref={setActivatorNodeRef}
        {...attributes}
        {...listeners}
      >
        ≣
      </div>
      {id}
    </div>
  );
};

export default DndItem;
