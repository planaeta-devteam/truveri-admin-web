import React, { useEffect, useRef, useState } from "react";
import S from "./styles.module.scss";

interface Props {
  openZoom: boolean;
  zoomOut: () => void;
  img: string;
  objectFit?: "cover" | "contain";
}
const ImageZoom = ({
  openZoom,
  zoomOut,
  img,
  objectFit = "contain",
}: Props) => {
  const imageRef = useRef<HTMLImageElement>(null);
  const [modalSize, setModalSize] = useState({ width: 0, height: 0 });
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const start = useRef({ x: 0, y: 0 });
  const initialPinchDistance = useRef<number | null>(null);

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? -0.1 : 0.1;
    setScale((prev) => Math.min(Math.max(prev + delta, 1), 5));
  };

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

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length === 2) {
      const nativeTouches = e.nativeEvent.touches;
      const dist = getTouchDistance(nativeTouches[0], nativeTouches[1]);
      if (initialPinchDistance.current == null) {
        initialPinchDistance.current = dist;
        return;
      }

      const scaleFactor = dist / initialPinchDistance.current;
      const newScale = Math.min(Math.max(scale * scaleFactor, 1), 5);
      setScale(newScale);
    }
  };

  const handleTouchEnd = () => {
    initialPinchDistance.current = null;
  };

  const getTouchDistance = (touch1: Touch, touch2: Touch) => {
    const dx = touch1.clientX - touch2.clientX;
    const dy = touch1.clientY - touch2.clientY;
    return Math.sqrt(dx * dx + dy * dy);
  };

  useEffect(() => {
    if (!openZoom || !img) return;

    const imgEl = imageRef.current;
    if (!imgEl) return;

    const updateModalSize = () => {
      const imgW = imgEl.naturalWidth;
      const imgH = imgEl.naturalHeight;
      const winW = window.innerWidth * 0.9; // 90dvw
      const winH = window.innerHeight * 0.9; // 90dvh

      const imgRatio = imgW / imgH;
      const winRatio = winW / winH;

      let width = 0;
      let height = 0;

      if (imgRatio > winRatio) {
        // 가로 기준으로 맞춤
        width = winW;
        height = winW / imgRatio;
      } else {
        // 세로 기준으로 맞춤
        height = winH;
        width = winH * imgRatio;
      }

      setModalSize({ width, height });
    };

    const handleLoad = () => {
      updateModalSize();
    };

    if (imgEl.complete && imgEl.naturalWidth !== 0) {
      updateModalSize();
    } else {
      imgEl.addEventListener("load", handleLoad);
    }

    window.addEventListener("resize", updateModalSize);
    return () => {
      window.removeEventListener("resize", updateModalSize);
      imgEl.removeEventListener("load", handleLoad);
    };
  }, [openZoom, img]);

  useEffect(() => {
    if (scale === 1) {
      setPosition({ x: 0, y: 0 });
    }
  }, [scale]);

  return (
    openZoom &&
    img && (
      <>
        <div className={S["zoom"]}>
          <div
            className={S["zoom-modal"]}
            style={{
              width: modalSize.width,
              height: modalSize.height,
              position: "fixed",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              overflow: "hidden",
              backgroundColor: "#fff",
              zIndex: 9999,
            }}
            onWheel={handleWheel}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <img
              ref={imageRef}
              src={img}
              alt="작품 대표이미지"
              style={{
                transform:
                  scale === 1
                    ? "scale(1) translate(0, 0)"
                    : `scale(${scale}) translate(${position.x / scale}px, ${
                        position.y / scale
                      }px)`,
                objectFit,
                cursor: isDragging
                  ? "grabbing"
                  : scale === 1
                  ? "default"
                  : "grab",
                transition: isDragging ? "none" : "transform 0.1s ease-out",
              }}
              draggable={false}
            />
          </div>
        </div>
        <div className={S["zoom-dimm"]} onClick={zoomOut} />
      </>
    )
  );
};

export default ImageZoom;
