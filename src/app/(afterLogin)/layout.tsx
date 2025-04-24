import { PropsWithChildren } from "react";
import S from "./styles.module.scss";
import Menu from "../_components/common/menu";
import { cookies } from "next/headers";
import LoadingPage from "../_components/common/loading";

const Layout = ({ children }: PropsWithChildren) => {
  const auth = cookies().get("auth")?.value;
  const id = auth ? JSON.parse(auth).id || "" : "";

  return (
    <div className={S["page_wrap"]}>
      <div className={S["content_wrap"]}>
        <Menu id={id} />
        <main>
          <LoadingPage />
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
