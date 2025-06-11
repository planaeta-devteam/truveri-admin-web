"use client";

import { useRouter } from "next/navigation";
import { Button } from "../../common";

const CreateBtn = () => {
  const router = useRouter();
  return (
    <Button
      type="LINE"
      text="아티스트 생성"
      width="160px"
      onClick={() => router.push("/artist/create")}
    />
  );
};

export default CreateBtn;
