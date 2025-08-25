import axios from "axios";
import { songMyung } from "@/fonts";
import { ECHO_NAME } from "@/constants/digitalcard";
import { uploadFile } from "@/service/common";
import useShareSelectStore from "@/store/useShareSelectStore";

type CheckedData = {
  artType?: keyof typeof ECHO_NAME;
  title?: string;
  titleEn?: string;
  titleEtc?: string;
  artistName?: string[];
  artistNameEn?: string[];
  artistNameEtc?: string[];
  birthDate?: number[];
  deathDate?: number[];
  nationality?: string[];
  size?: {
    width: number | null;
    height: number | null;
    depth: number | null;
    etc: string | null;
  };
  material?: string | null;
  productionYear?: number;
  thumbnailImage: {
    thumbnailImageUrl: string;
    thumbnailImageFileName: string;
  };
  workProof?: {
    workProofUrl: string[];
    workProofFileName: string[];
  };
  artistCertificate: {
    artistCertificateImageUrl: string[];
    artistCertificateFileName: string[];
  };
  workIndex?: {
    workIndexImageUrl: string;
    workIndexImageFileName: string;
  };
  additionalMedia: {
    additionalMediaUrls: string[];
    additionalMediaFileNames: string[];
  };
  artWorkVideo: string[];
  remarkText: string;
  remark: {
    remarkImageUrl: string[];
    remarkImageFileName: string[];
  };
};

export const buildDigitalcardLabel = async (id: number, cardTitle: string) => {
  const res = await axios(
    `${process.env.NEXT_PUBLIC_TRUVERI_ADMIN_SERVER_URL}/v1/digital-card/${id}/checked-data?type=CARD`
  );

  const checkedData = res.data as CheckedData;

  const {
    title,
    artists,
    artType,
    material,
    size,
    productionYear,
    additional,
    video,
    guarentee,
    invoice,
    location,
    receipt,
  } = settingData(checkedData);

  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");

  if (!ctx) {
    throw new Error("2D 컨텍스트를 가져올 수 없습니다.");
  }

  canvas.width = 342;
  canvas.height = 538;

  const bg = new Image();
  bg.crossOrigin = "anonymous";
  bg.src = "/assets/images/digitalcard_bg.png";

  bg.onload = async () => {
    // 1. 배경 그리기
    drawImageObjectFit(ctx, bg, canvas.width, canvas.height, "cover");

    const songMyungFamily = songMyung.style.fontFamily
      .split(",")[0]
      .replace(/"/g, "")
      .trim();

    await document.fonts.load(`400 16px ${songMyungFamily}`);
    await document.fonts.load("500 14px Pretendard");
    await document.fonts.load("400 14px Pretendard");

    interface TextPropsType {
      txt?: string;
      y?: number;
    }
    const labelText = ({ txt, y }: TextPropsType) => {
      if (!txt || !y) return;
      ctx.fillStyle = "#92FFCE";
      ctx.font = `400 16px ${songMyungFamily}`;
      ctx.fillText(txt, 24, y);
    };
    const contentText = ({ txt, y }: TextPropsType) => {
      if (!txt || !y) return;
      ctx.fillStyle = "#fff";
      ctx.font = "500 14px Pretendard";
      ctx.fillText(txt, 136, y, 182);
    };
    const subContentText = ({ txt, y }: TextPropsType) => {
      if (!txt || !y) return;

      ctx.fillStyle = "#fff";
      ctx.font = "400 14px Pretendard";
      ctx.fillText(txt, 136, y, 182);
    };

    if (title) {
      labelText({ txt: "Title", y: 34 });
      contentText({ txt: title.title, y: 34 });
      subContentText({ txt: title.titleEn, y: 58 });
    }

    if (artists) {
      labelText({ txt: "Artist", y: 100 });
      contentText({ txt: artists[0].artistName, y: 100 });
      subContentText({ txt: artists[0].artistNameEn, y: 122 });
    }

    // 3. 저장 (Blob → 다운로드)
    canvas.toBlob(async (blob) => {
      if (!blob) return;
      const file = new File([blob], `${cardTitle}_label.jpeg`, {
        type: blob.type,
      });
      const { url } = await uploadFile(file);
      useShareSelectStore.getState().handlePreview({
        type: "CARD",
        title: cardTitle,
        previewUrl: url,
      });
      //   const link = document.createElement("a");
      //   link.href = URL.createObjectURL(blob);
      //   link.download = "result.png";
      //   link.click();
      //   URL.revokeObjectURL(link.href);
    });
  };

  bg.onerror = () => {
    console.error("배경 이미지를 불러올 수 없습니다.");
  };
};

type ObjectFit = "contain" | "cover" | "fill" | "none" | "scale-down";

/**
 * Canvas에 이미지 그리기 (object-fit 흉내)
 * - img: 로드 완료된 HTMLImageElement
 * - fit: contain/cover/fill/none/scale-down
 * - alignX, alignY: 정렬 기준 (0=left/top, 0.5=center, 1=right/bottom)
 */
export function drawImageObjectFit(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  canvasW: number,
  canvasH: number,
  fit: ObjectFit = "contain",
  alignX = 0.5,
  alignY = 0.5
) {
  const iw = img.naturalWidth;
  const ih = img.naturalHeight;

  // 기본 스케일 (fill)
  let scaleX = canvasW / iw;
  let scaleY = canvasH / ih;

  switch (fit) {
    case "contain": {
      const scale = Math.min(scaleX, scaleY);
      scaleX = scaleY = scale;
      break;
    }
    case "cover": {
      const scale = Math.max(scaleX, scaleY);
      scaleX = scaleY = scale;
      break;
    }
    case "none": {
      scaleX = scaleY = 1;
      break;
    }
    case "scale-down": {
      const containScale = Math.min(canvasW / iw, canvasH / ih);
      const scale = Math.min(1, containScale); // 원본보다 키우지 않기
      scaleX = scaleY = scale;
      break;
    }
    case "fill":
    default:
      // 그대로 scaleX/scaleY 유지 (비율 깨짐)
      break;
  }

  const dw = iw * scaleX;
  const dh = ih * scaleY;

  // 정렬(중앙=0.5, 좌상단=0, 우하단=1)
  const dx = (canvasW - dw) * alignX;
  const dy = (canvasH - dh) * alignY;

  // 캔버스 클리어 후 그리기
  ctx.clearRect(0, 0, canvasW, canvasH);
  ctx.drawImage(img, dx, dy, dw, dh);
}
const settingData = (data: CheckedData) => {
  const setSize = (size?: CheckedData["size"]) => {
    if (!size) return undefined;
    if (size.etc) return size.etc;
    if (size.depth)
      return `${size.width}cm x ${size.height}cm x ${size.depth}cm`;
    return `${size.width}cm x ${size.height}cm`;
  };

  const title = data?.title
    ? {
        title: data.title,
        titleEn: data.titleEn,
        titleEtc: data.titleEtc,
      }
    : undefined;

  const artists = data?.artistName
    ? data.artistName.map((name, i) => ({
        artistName: name,
        artistNameEn: data.artistNameEn?.[i],
        artistNameEtc: data.artistNameEtc?.[i],
        birthAndDath: `B. ${data.birthDate?.[i]} ~ ${
          data.deathDate?.[i] || ""
        }`,
        nationality: data.nationality?.[i],
      }))
    : undefined;

  const artType = data?.artType ? ECHO_NAME[data.artType] : undefined;
  const material = data?.material || undefined;

  const size = setSize(data?.size);
  const productionYear = data?.productionYear;

  const additional = data?.additionalMedia
    ? data.additionalMedia.additionalMediaFileNames.map((name, i) => ({
        name,
        url: data.additionalMedia.additionalMediaUrls[i],
      }))
    : undefined;

  const video = data?.artWorkVideo || undefined;
  const guarentee =
    data?.artistCertificate || data?.workProof
      ? {
          artist: data?.artistCertificate
            ? data.artistCertificate.artistCertificateFileName.map(
                (name, i) => ({
                  name,
                  url:
                    data.artistCertificate.artistCertificateImageUrl?.[i] || "",
                })
              )
            : undefined,
          art: data?.workProof
            ? data.workProof.workProofFileName.map((name, i) => ({
                name,
                url: data.workProof?.workProofUrl?.[i] || "",
              }))
            : undefined,
        }
      : undefined;
  const invoice = data?.workIndex
    ? {
        name: data.workIndex.workIndexImageFileName,
        url: data.workIndex.workIndexImageUrl,
      }
    : undefined;

  const location = data?.remarkText;
  const receipt = data?.remark
    ? data.remark.remarkImageFileName.map((name, i) => ({
        name,
        url: data.remark.remarkImageUrl?.[i],
      }))
    : undefined;

  return {
    title,
    artists,
    artType,
    material,
    size,
    productionYear,
    additional,
    video,
    guarentee,
    invoice,
    location,
    receipt,
  };
};
