"use client";

import { useRouter } from "next/navigation";
import { Button } from "../../common";

const CreateHandler = () => {
  const router = useRouter();
  return (
    <>
      <Button
        width="200px"
        text="디지털카드 등록"
        onClick={() => router.push("/digitalcard/create-one")}
      />
      <Button
        width="200px"
        text="디지털카드 다건 등록"
        onClick={() => router.push("/digitalcard/create-multiple")}
      />
    </>
  );
};

export default CreateHandler;
