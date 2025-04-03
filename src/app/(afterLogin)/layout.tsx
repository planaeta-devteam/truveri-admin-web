import { PropsWithChildren } from "react";
import S from "./styles.module.scss";
import Menu from "../_components/common/menu";
import { cookies } from "next/headers";

const Layout = ({ children }: PropsWithChildren) => {
  const auth = cookies().get("auth")?.value;
  const email = auth ? JSON.parse(auth).email || "" : "";

  return (
    <div className={S["page_wrap"]}>
      <div className={S["content_wrap"]}>
        <Menu email={email} />
        <main>{children}</main>
      </div>
    </div>
  );
};

export default Layout;
