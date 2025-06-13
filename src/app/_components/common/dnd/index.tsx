"use client";

import {
  InputHTMLAttributes,
  PropsWithChildren,
  useRef,
  useState,
} from "react";

interface Props extends PropsWithChildren {
  customClass?: string;
  highlightClass?: string;
  readonly?: boolean;
  multiple?: boolean;
  accept?: InputHTMLAttributes<HTMLInputElement>["accept"];
  handleFiles: (files: File[]) => void;
}

const Dnd = ({
  customClass,
  highlightClass,
  readonly,
  multiple,
  accept,
  handleFiles,
  children,
}: Props) => {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [highlight, setHighlight] = useState(false);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setHighlight(false);
    if (e.dataTransfer.files && e.dataTransfer.files) {
      handleFiles([...e.dataTransfer.files]);
      e.dataTransfer.clearData();
    }
  };

  return (
    <div
      className={`${customClass || ""} ${
        highlight && highlightClass ? highlightClass : ""
      }`}
      onDragOver={(e) => {
        e.preventDefault();
        setHighlight(true);
      }}
      onDragLeave={() => setHighlight(false)}
      onDrop={readonly ? undefined : handleDrop}
      onClick={readonly ? undefined : () => inputRef.current?.click()}
    >
      {children}
      <input
        type="file"
        ref={inputRef}
        hidden
        multiple={multiple}
        accept={accept}
        onChange={(e) => {
          if (e.target.files) {
            handleFiles([...e.target.files]);
          }
          e.target.value = "";
        }}
      />
    </div>
  );
};

export default Dnd;
