"use client";

import Link from "next/link";
import { MENU_LIST } from "../../../../constants/menu";
import { usePathname, useRouter } from "next/navigation";
import { LogoutIcon, MenuArrowIcon, LogoIcon, LogoText } from "@icons/index";
import { useEffect, useState, useRef } from "react";
import S from "./styles.module.scss";
import { deleteServerCookie } from "@/utils/serverCookie";
import { Modal } from "../modal";
import getQueryClient from "@/utils/queryClient";
interface Props {
  id?: string;
}
const Menu = ({ id }: Props) => {
  const MENU = MENU_LIST;

  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState<string>("");
  const subMenuRefs = useRef<Record<string, HTMLUListElement | null>>({});

  const handleMenu = (title: string) => {
    const subMenu = subMenuRefs.current[title];

    if (open === title) {
      if (subMenu) {
        subMenu.style.height = `${subMenu.scrollHeight}px`;
        requestAnimationFrame(() => {
          subMenu.style.height = "0px";
        });
      }
      setOpen("");
    } else {
      if (subMenu) {
        subMenu.style.height = "0px";
        requestAnimationFrame(() => {
          const height = subMenu.scrollHeight;
          subMenu.style.height = `${height}px`;
        });
      }

      if (open && subMenuRefs.current[open]) {
        const prevSubMenu = subMenuRefs.current[open];
        if (prevSubMenu) {
          prevSubMenu.style.height = `${prevSubMenu.scrollHeight}px`;
          requestAnimationFrame(() => {
            prevSubMenu.style.height = "0px";
          });
        }
      }

      setOpen(title);
    }
  };

  const handleLogout = async () => {
    const queryClient = getQueryClient();
    try {
      await deleteServerCookie("accessToken");
      await deleteServerCookie("auth");
      queryClient.clear();
      router.replace("/");
    } catch (error) {
      console.error("로그아웃 실패:", error);
      // Modal.alert({
      //   title: "에러",
      //   content: "로그아웃 처리 중 문제가 발생했습니다.",
      // });
    }
  };

  useEffect(() => {
    const activeMenu = MENU.find((menu) => menu.path === pathname);
    const activeTitle = activeMenu?.title || "";
    setOpen(activeTitle);

    if (activeTitle && subMenuRefs.current[activeTitle]) {
      const activeSubMenu = subMenuRefs.current[activeTitle];
      if (activeSubMenu) {
        activeSubMenu.style.height = `${activeSubMenu.scrollHeight}px`;
      }
    }
  }, []);

  return (
    <div className={S["menuContainer"]}>
      <div className={S["top"]}>
        <div className={S["bi"]}>
          <LogoIcon />
        </div>
        <LogoText height="16px" />
      </div>
      <div className={S["center"]}>
        <div className={S["user"]}>
          <p className={S["email"]}>{id}</p>
          <button
            className={S["logout"]}
            onClick={() =>
              Modal.confirm({
                title: "로그아웃 할까요?",
                confirmBtn: "로그아웃",
                onConfirm: () => {
                  handleLogout();
                },
              })
            }
          >
            로그아웃 <LogoutIcon />
          </button>
        </div>
        <nav className={S["nav"]}>
          <ul className={S["nav-list"]}>
            {MENU.map(({ title, path }) => {
              const isActive =
                pathname.startsWith(path) || pathname.includes(path);
              return (
                <li key={title}>
                  <Link
                    className={`${S["nav-menu"]} ${isActive ? S.active : ""}`}
                    href={path}
                  >
                    {title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
      <div className={S["bottom"]}>
        <LogoText height="20px" />
      </div>
    </div>
  );
};

export default Menu;
