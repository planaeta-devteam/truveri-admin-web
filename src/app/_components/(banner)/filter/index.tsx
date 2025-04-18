"use client";

import { useState } from "react";
import Button from "../../common/button";
import { TextInput } from "../../common/input";
import S from "./styles.module.scss";
import { SearchIcon } from "@icons/index";

const BannerFilter = () => {
  const [txt, setTxt] = useState("");
  return (
    <div className={S["searchbar"]}>
      <TextInput
        value={txt}
        placeholder="배너명을 입력해 주세요."
        onChange={setTxt}
        icon={
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              width: "20px",
              height: "20px",
              fontSize: "19px",
              borderRadius: "50%",
              backgroundColor: "#ddd",
              color: "#fff",
            }}
          >
            x
          </div>
        }
      />
      <Button text="검색" width="120px" submit />
    </div>
  );
};

export default BannerFilter;
