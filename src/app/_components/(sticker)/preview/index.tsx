"use client";

import { useEffect, useState } from "react";
import { FileInput } from "../../common";
import Image from "next/image";
import S from "./styles.module.scss";
import Dnd from "../../common/dnd";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateLogo } from "@/service/logo";
import APIS from "@/utils/apis";

interface Props {
  id: number;
  imgUrl: string;
  size: string;
}
const Preview = ({ id, imgUrl, size }: Props) => {
  const qc = useQueryClient();
  const [isModify, setIsModify] = useState(false);
  const [sticker, setSticker] = useState<File | string>(imgUrl);

  const { mutate } = useMutation({
    mutationFn: ({ id, file }: { id: number; file: File }) =>
      updateLogo(id, file),
    onSuccess: async () => {
      await qc.refetchQueries({ queryKey: [APIS.LOGO_FILE.queryKey] });
      setIsModify(false);
    },
  });

  useEffect(() => {
    if (!isModify) {
      setSticker(imgUrl);
    }
  }, [isModify]);

  const readonly = !isModify;

  return (
    <>
      <Dnd
        customClass={`${S["logoWrap"]} ${readonly ? S["readonly"] : ""}`}
        highlightClass={S["highlight"]}
        accept="image/*"
        handleFiles={(file) => setSticker(file[0])}
        readonly={readonly}
      >
        <Image
          className={S["SIZE"]}
          style={{ ["--size" as any]: `${size}cm` }}
          width={118 * +size}
          height={118 * +size}
          src={
            typeof sticker === "string" ? sticker : URL.createObjectURL(sticker)
          }
          alt={`logo_${size}`}
          unoptimized
        />
      </Dnd>
      <div className={S["handler"]}>
        {isModify ? (
          <>
            <button className={S["cancel"]} onClick={() => setIsModify(false)}>
              취소
            </button>
            <button
              className={S["confirm"]}
              disabled={typeof sticker === "string"}
              onClick={() => {
                if (!(sticker instanceof File)) return;

                mutate({ id, file: sticker });
              }}
            >
              완료
            </button>
          </>
        ) : (
          <button className={S["modify"]} onClick={() => setIsModify(true)}>
            수정
          </button>
        )}
      </div>
    </>
  );
};

export default Preview;
