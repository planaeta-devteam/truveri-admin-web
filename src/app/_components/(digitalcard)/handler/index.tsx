"use client";

import { useRouter } from "next/navigation";
import { Button } from "../../common";
import S from "./styles.module.scss";

const CreateHandler = () => {
  const router = useRouter();
  return (
    <div className={S["handler"]}>
      <Button
        width="200px"
        type="LINE"
        text="디지털카드 생성"
        onClick={() => router.push("/digitalcard/create-one")}
      />
      {/* <Button
        width="200px"
        type="LINE"
        text="디지털카드 다건 등록"
        onClick={() => router.push("/digitalcard/create-multiple")}
      /> */}
    </div>
  );
};

export default CreateHandler;
