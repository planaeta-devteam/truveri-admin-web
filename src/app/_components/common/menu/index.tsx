"use client";

import Link from "next/link";
import { MENU_LIST } from "../../../../constants/menu";
import { usePathname, useRouter } from "next/navigation";
import { MenuArrowIcon } from "@icons/index";
import { useEffect, useState, useRef } from "react";
import S from "./styles.module.scss";
import { deleteServerCookie } from "@/utils/serverCookie";
import { Modal } from "../modal";
interface Props {
  email?: string;
}
const Menu = ({ email }: Props) => {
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
    try {
      await deleteServerCookie("auth");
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
    const activeMenu = MENU.find((menu) =>
      !!menu.submenu
        ? !!menu.submenu.find(({ path }) => path === pathname)
        : menu.path === pathname
    );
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
    <div className={S["menu"]}>
      <div className={S["user"]}>
        <p className={S["email"]}>{email}</p>
        <button
          className={S["logout"]}
          onClick={() =>
            Modal.confirm({
              title: "로그아웃",
              content: "로그아웃하시겠습니까?",
              onConfirm: () => {
                handleLogout();
              },
            })
          }
        >
          로그아웃
        </button>
      </div>
      <nav className={S["nav"]}>
        <ul className={S.menuContainer}>
          {MENU.map(({ title, path, submenu }) => {
            const isActive =
              pathname.startsWith(path) || pathname.includes(path);
            return (
              <li className={S.mainMenu} key={title}>
                {submenu ? (
                  <span
                    className={`${S.title} ${open === title ? S.open : ""} ${
                      isActive ? S.active : ""
                    }`}
                    onClick={() => handleMenu(title)}
                  >
                    {title}
                    <MenuArrowIcon width={20} />
                  </span>
                ) : (
                  <Link
                    className={`${S.title} ${isActive ? S.active : ""}`}
                    href={path}
                  >
                    {title}
                  </Link>
                )}
                {submenu && (
                  <ul
                    className={`${S.subMenuList} ${open ? S.open : ""}`}
                    ref={(el) => {
                      if (el) subMenuRefs.current[title] = el;
                    }}
                  >
                    {submenu.map(({ title, path }) => {
                      let isActive = false;
                      isActive = pathname.startsWith(path);

                      return (
                        <li
                          className={`${S.subMenu} ${isActive ? S.active : ""}`}
                          key={title}
                        >
                          <Link className={S.subTitle} href={path} prefetch>
                            {title}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
};

export default Menu;
