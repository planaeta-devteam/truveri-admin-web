"use client";

import { USER_DETAIL_TAB } from "@/constants/menu";
import Link from "next/link";
import S from "./styles.module.scss";
import { usePathname } from "next/navigation";

const tabList = Object.entries(USER_DETAIL_TAB);
interface Props {
  tab: string;
}
const TabBar = ({ tab }: Props) => {
  const pathname = usePathname();

  return (
    <div className={S["tabbar"]}>
      {tabList.map(([key, label]) => {
        const isActive = tab === key;
        return (
          <Link
            key={key}
            className={`${S["tab"]} ${isActive ? S["active"] : ""}`}
            href={`${pathname}?tab=${key}&page=1`}
            replace={true}
          >
            {label}
          </Link>
        );
      })}
    </div>
  );
};

export default TabBar;
