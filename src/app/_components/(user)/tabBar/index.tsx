"use client";

import { USER_DETAIL_TAB } from "@/constants/menu";
import Link from "next/link";
import S from "./styles.module.scss";
import { usePathname, useRouter } from "next/navigation";

const tabList = Object.entries(USER_DETAIL_TAB);
interface Props {
  tab: string;
}
const TabBar = ({ tab }: Props) => {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <div className={S["tabbar"]}>
      {tabList.map(([key, label]) => {
        const isActive = tab === key;
        return (
          <button
            key={key}
            type="button"
            className={`${S["tab"]} ${isActive ? S["active"] : ""}`}
            onClick={() => router.replace(`${pathname}?tab=${key}&page=1`)}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
};

export default TabBar;
