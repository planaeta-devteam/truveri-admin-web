import React, { useRef, useState } from "react";
import S from "./styles.module.scss";

const ImageZoom = ({ src }: { src: string }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const start = useRef({ x: 0, y: 0 });

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(true);
    start.current = { x: e.clientX - position.x, y: e.clientY - position.y };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const newX = e.clientX - start.current.x;
    const newY = e.clientY - start.current.y;
    setPosition({ x: newX, y: newY });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  return (
    <div
      className={S["zoom-container"]}
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onMouseDown={handleMouseDown}
    >
      <img
        ref={imageRef}
        src={src}
        alt="zoom"
        className={S["zoom-image"]}
        style={{
          transform: `scale(2) translate(${position.x / 2}px, ${
            position.y / 2
          }px)`,
          cursor: isDragging ? "grabbing" : "grab",
        }}
        draggable={false}
      />
    </div>
  );
};

export default ImageZoom;
