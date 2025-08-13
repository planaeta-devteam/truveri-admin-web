"use client";

import { getLogoDetail } from "@/service/logo";
import APIS from "@/utils/apis";
import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import S from "./styles.module.scss";
import Preview from "../preview";

const List = () => {
  const { data } = useQuery({
    queryKey: [APIS.LOGO_FILE.queryKey],
    queryFn: () => getLogoDetail(),
  });
  return (
    <div>
      <ul className={S["list"]}>
        {data?.map(({ id, logoUrl, size }) => (
          <li key={`${id}_${logoUrl}`}>
            <p className={S["size"]}>사이즈 : {size.split("_")[1]}cm</p>
            <Preview id={id} imgUrl={logoUrl} size={size.split("_")[1]} />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default List;
