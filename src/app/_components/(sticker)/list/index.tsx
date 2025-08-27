"use client";

import { getLogoDetail, updateLogo } from "@/service/logo";
import APIS from "@/utils/apis";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import S from "./styles.module.scss";
import { useRef, useState } from "react";
import { CheckBoxIcon } from "@icons/index";
import Image from "next/image";

const List = () => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  // const [isModify, setIsModify] = useState(false);
  const [active, setActive] = useState<number | null>(null);
  const [previewFile, setPreviewFile] = useState<File | null>(null);

  const qc = useQueryClient();

  const { data } = useQuery({
    queryKey: [APIS.LOGO_FILE.queryKey],
    queryFn: () => getLogoDetail(),
  });

  const { mutate } = useMutation({
    mutationFn: ({ id, file }: { id: number; file: File }) =>
      updateLogo(id, file),
    onSuccess: async () => {
      await qc.refetchQueries({ queryKey: [APIS.LOGO_FILE.queryKey] });
      setPreviewFile(null);
      setActive(null);
    },
  });

  return (
    <>
      <div className={S["container"]}>
        <div className={S["content"]}>
          <div className={S["title"]}>TRUVERI</div>
          <ul className={S["list"]}>
            {data?.map(({ id, logoUrl, size }, index) => (
              <li key={`${id}_${logoUrl}`}>
                <div className={S["logo"]}>
                  <div className={S["logo-preview"]}>
                    <Image
                      style={{
                        width: `${size.split("_")[1]}cm`,
                        height: `${size.split("_")[1]}cm`,
                      }}
                      src={
                        active === id && previewFile
                          ? typeof previewFile === "string"
                            ? previewFile
                            : URL.createObjectURL(previewFile)
                          : logoUrl
                      }
                      alt={size}
                      width={180}
                      height={180}
                    />
                  </div>
                </div>
                {/* <Preview
                  id={id}
                  imgUrl={
                    active === id && previewFile
                      ? typeof previewFile === "string"
                        ? previewFile
                        : URL.createObjectURL(previewFile)
                      : logoUrl
                  }
                  size={size.split("_")[1]}
                  readonly
                  readonly={active !== id}
                  setSticker={(file) => {
                    const prevSticker = [...sticker];
                    prevSticker[index] = file;
                    setSticker(prevSticker);
                  }}
                /> */}
                <div className={S["size"]}>
                  <div
                    className={`${S["checkbox"]} ${
                      !!previewFile ? S["disabled"] : ""
                    }`}
                    onClick={() => {
                      if (!!previewFile) return;
                      setActive((prev) => (prev === id ? null : id));
                    }}
                  >
                    {active === id ? <CheckBoxIcon /> : <></>}
                  </div>
                  <p className={S["size-txt"]}>
                    {size.split("_")[1]}cm x {size.split("_")[1]}cm
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className={S["handler"]}>
          {active && previewFile ? (
            <>
              <button
                className={S["cancel"]}
                onClick={() => setPreviewFile(null)}
              >
                취소
              </button>
              <button
                className={S["confirm"]}
                onClick={() => {
                  mutate({ id: active, file: previewFile });
                }}
              >
                완료
              </button>
            </>
          ) : (
            <>
              <button
                className={S["modify"]}
                disabled={!active}
                onClick={() => {
                  fileInputRef.current?.click();
                  //  setIsModify(true)
                }}
              >
                수정
              </button>
              <input
                type="file"
                accept="image/*" // 이미지 파일만 선택
                ref={fileInputRef}
                style={{ display: "none" }}
                onChange={(e) => {
                  if (e.target.files?.length) {
                    const file = e.target.files[0];
                    setPreviewFile(file);
                  }
                }}
              />
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default List;
