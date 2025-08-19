import { ReactNode } from "react";
import S from "./styles.module.scss";
import { DownIcon, PlusIcon } from "@icons/index";

type IconType = "DOWNLOAD" | "ADD" | ReactNode;
interface Props {
  type?: "FILL" | "LINE" | "POINT" | "DASHED";
  text: string;
  icon?: IconType;
  width?: string;
  height?: string;
  shape?: "SQUARE" | "ROUND" | "PILL";
  color?: "GRAY" | "ERROR" | "DEFAULT";
  submit?: boolean;
  disabled?: boolean;
  customClass?: string;
  onClick?: (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void;
}

const Button = ({
  type = "FILL",
  text,
  icon,
  width = "100%",
  height = "48px",
  shape = "ROUND",
  color = "DEFAULT",
  submit,
  disabled,
  customClass,
  onClick,
}: Props) => {
  const setIcon = (iconType: IconType) => {
    switch (iconType) {
      case "DOWNLOAD":
        return <DownIcon width={20} height={20} />;
      case "ADD":
        return <PlusIcon />;
      default:
        return iconType;
    }
  };
  return (
    <button
      className={`${S["button"]}  ${S[type]} ${S[color]} ${S[shape]} ${customClass} `}
      style={{ width, height }}
      type={submit ? "submit" : "button"}
      disabled={disabled}
      onClick={(e) => {
        if (onClick) {
          e.preventDefault();
          onClick(e);
        }
      }}
    >
      {icon && setIcon(icon)}
      {text}
    </button>
  );
};

export default Button;
