import { useParams } from "next/navigation";
import S from "../styles.module.scss";
import { useState } from "react";
import useShareSelectStore from "@/store/useShareSelectStore";
import { useQuery } from "@tanstack/react-query";
import APIS from "@/utils/apis";
import {
  LogoItemType,
  downLoadLogoByDigitalCard,
  getLogoDetail,
} from "@/service/logo";
import { fileDownload } from "@/utils/handler";
import { SelectBox, Toast } from "@/app/_components/common";
import ModalWrap from "..";
import Image from "next/image";

const DPI_OPTIONS = [
  { id: "required", name: "설정 필요" },
  { id: "300", name: "300 DPI" },
  { id: "600", name: "600 DPI" },
  { id: "900", name: "900 DPI" },
  { id: "1200", name: "1200 DPI" },
  { id: "2400", name: "2400 DPI" },
];

const StickerModal = () => {
  const digitalcardId = Number(useParams().id as string);
  const [selectSticker, setSelectSticker] = useState<LogoItemType | null>(null);
  const [selectedDpi, setSelectedDpi] = useState(DPI_OPTIONS[0]);
  const modalClose = useShareSelectStore().modalClose;

  const { data } = useQuery({
    queryKey: [APIS.LOGO_FILE.queryKey],
    queryFn: () => getLogoDetail(),
  });

  const isDpiRequired = selectedDpi.id === "required";

  const handleStickerEmbedding = async (selectSticker: LogoItemType) => {
    try {
      const dpi = parseInt(selectedDpi.id, 10);
      let embedSize = 2;
      if (dpi > 600) {
        embedSize = (dpi / 300) * 2;
      }

      const { embeddedUrls } = await downLoadLogoByDigitalCard(
        digitalcardId,
        selectSticker.size,
        embedSize
      );

      const fileUrl = embeddedUrls[0];
      fileDownload(fileUrl, {
        name: `sticker_${selectSticker?.size}`,
        type: "png",
      });
    } catch (err) {
      Toast({ title: "스티커 임베딩 실패" });
    }
  };

  return (
    <ModalWrap>
      <div className={S["content"]}>
        <p className={S["sticker-title"]}>스티커 생성</p>
        <p className={S["sticker-hint"]}>
          생성할 스티커 사이즈를 선택해 주세요
        </p>
        <ul className={S["content-sticker"]}>
          {data?.map((sticker) => {
            const size = +sticker.size.split("_")[1];

            return (
              <li
                key={sticker.id}
                className={`${S["sticker"]} ${
                  selectSticker?.id === sticker.id ? S["active"] : ""
                }`}
                onClick={() =>
                  setSelectSticker(
                    selectSticker?.id !== sticker.id ? sticker : null
                  )
                }
              >
                <div className={S["sticker-size"]}>{`${size}x${size}cm`}</div>
                <div className={`${S["sticker-item"]} `}>
                  <Image
                    className={S["SIZE"]}
                    style={{ ["--size" as any]: `${size}cm` }}
                    width={118 * +size}
                    height={118 * +size}
                    src={sticker.logoUrl}
                    alt={sticker.size}
                    unoptimized
                  />
                </div>
              </li>
            );
          })}
        </ul>
        <div className={S["sticker-dpi"]}>
          <p className={S["sticker-dpi-title"]}>스티커 DPI 선택</p>
          <SelectBox
            options={DPI_OPTIONS}
            selected={selectedDpi}
            onChange={setSelectedDpi}
            width="100%"
          />
        </div>
      </div>
      <div className={S["handler"]}>
        <button className={S["close"]} onClick={() => modalClose()}>
          닫기
        </button>
        <button
          className={S["download"]}
          onClick={() => {
            if (!selectSticker || isDpiRequired) return;
            handleStickerEmbedding(selectSticker);
          }}
          disabled={!selectSticker || isDpiRequired}
        >
          다운로드
        </button>
      </div>
    </ModalWrap>
  );
};

export default StickerModal;
