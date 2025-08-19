import { IMAGE_EXTENSION_REGEX, VIDEO_EXTENSION_REGEX } from "@/constants/form";
import { uploadBannerFile } from "@/service/banner";
import { getServerCookie } from "../serverCookie";
import { MENU_LIST } from "@/constants/menu";
import { Toast } from "@/app/_components/common";

export const getAdminLevelFilterMenu = async () => {
  const auth = await getServerCookie("auth");
  if (auth) {
    const parsed = JSON.parse(auth) as { id: string; refreshToken: string };
    // todo :: 권한값 가져오기
    let role = "super";

    if (role === "admin") {
      return MENU_LIST.filter((menu) => menu.level.includes("admin"));
    }

    return MENU_LIST;
  }
};

const dataURLToFile = (dataUrl: string, filename: string): File => {
  const arr = dataUrl.split(",");
  const mimeMatch = arr[0].match(/:(.*?);/);
  const mime = mimeMatch ? mimeMatch[1] : "image/png";
  const bstr = atob(arr[1]);
  let n = bstr.length;
  const u8arr = new Uint8Array(n);

  while (n--) {
    u8arr[n] = bstr.charCodeAt(n);
  }

  return new File([u8arr], filename, { type: mime });
};

interface VideoThumbnailResult {
  file: File;
  width: number;
  height: number;
}
export const getVideoThumbnail = (
  file: File,
  captureTime = 0.5
): Promise<VideoThumbnailResult> => {
  return new Promise((resolve, reject) => {
    const video = document.createElement("video");
    video.src = URL.createObjectURL(file);
    video.crossOrigin = "anonymous";
    video.muted = true;
    video.playsInline = true;

    video.onloadedmetadata = () => {
      video.currentTime = captureTime;
    };

    video.onseeked = () => {
      try {
        const width = video.videoWidth;
        const height = video.videoHeight;
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext("2d");
        if (!ctx) return reject("Canvas context not found");

        ctx.drawImage(video, 0, 0, width, height);
        const dataUrl = canvas.toDataURL("image/png");
        const fileResult = dataURLToFile(dataUrl, "thumbnail.png");

        resolve({ file: fileResult, width, height });
      } catch (err) {
        reject(err);
      }
    };

    video.onerror = (err) => reject(err);
  });
};

export const uploadImage = async (file: File) => {
  const formData = new FormData();
  formData.append("file", file);
  const { url: fileUrl } = await uploadBannerFile(formData);
  return fileUrl;
};

export const uploadVideoWithThumbnail = async (
  file: File
): Promise<[string, string]> => {
  const { file: thumbnail } = await getVideoThumbnail(file);

  const videoFormData = new FormData();
  const thumbnailFormData = new FormData();
  videoFormData.append("file", file);
  thumbnailFormData.append("file", thumbnail);

  const [{ url: videoUrl }, { url: thumbnailUrl }] = await Promise.all([
    uploadBannerFile(videoFormData),
    uploadBannerFile(thumbnailFormData),
  ]);
  return [videoUrl, thumbnailUrl];
};

export const isAcceptedImage = (value: File | string): boolean => {
  const fileName = typeof value === "string" ? value.split("?")[0] : value.name;
  return IMAGE_EXTENSION_REGEX.test(fileName);
};

export const isAcceptedVideo = (value: File | string): boolean => {
  const fileName = typeof value === "string" ? value.split("?")[0] : value.name;
  return VIDEO_EXTENSION_REGEX.test(fileName);
};

export const lockBodyScroll = () => {
  const scrollY = window.scrollY || document.documentElement.scrollTop;
  document.body.style.position = "fixed";
  document.body.style.top = `-${scrollY}px`;
  document.body.style.overflow = "hidden";
  document.body.style.width = "100%";
};

export const unlockBodyScroll = () => {
  const scrollY = document.body.style.top;
  document.body.style.position = "";
  document.body.style.top = "";
  document.body.style.overflow = "";
  document.body.style.width = "";

  // 원래 스크롤 위치로 복원
  if (scrollY) {
    window.scrollTo(0, parseInt(scrollY || "0") * -1);
  }
};

export const extractErrorCode = (errorMessage: string): string | null => {
  const match = errorMessage.match(/\(ERROR:(.*?)\)/);
  return match ? match[1] : null;
};

export const splitFilename = (filename: string) => {
  const dotIndex = filename.lastIndexOf(".");
  return {
    name: dotIndex !== -1 ? filename.slice(0, dotIndex) : filename,
    extension: dotIndex !== -1 ? filename.slice(dotIndex + 1) : "",
  };
};

export const parseJwt = (token: string): any => {
  try {
    const base64Url = token.split(".")[1]; // payload 부분
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");

    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split("")
        .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
        .join("")
    );

    return JSON.parse(jsonPayload);
  } catch (e) {
    return null;
  }
};

export const setJSONString = <T extends string | object>(
  data: T[]
): string | null => (data && data.length ? JSON.stringify(data) : null);

export const parseJSONString = (data: string | number | null) => {
  try {
    if (typeof data === "string") {
      return JSON.parse(data);
    } else if (typeof data === "number") {
      return data;
    } else {
      return "";
    }
  } catch {
    return data;
  }
};

export function debounce<T extends (...args: any[]) => void>(
  callback: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timer: ReturnType<typeof setTimeout> | null = null;

  return (...args: Parameters<T>) => {
    if (timer) {
      clearTimeout(timer);
    }

    timer = setTimeout(() => {
      callback(...args);
    }, delay);
  };
}

/**
 * 파일 용량 제한
 * @param fileSize file의 size
 * @param maxMb MB
 * @param errMsg 토스트로 보여줄 메세지
 * @returns
 */
export const checkFileSize = (
  fileSize: number,
  maxMb: number,
  errMsg?: string
) => {
  if (fileSize > maxMb * 1024 * 1024) {
    Toast({ title: errMsg || `${maxMb}MB 초과하는 파일은 업로드 불가합니다` });
    return false;
  }

  return true;
};

export function decodeJWT(token: string) {
  try {
    const base64Url = token.split(".")[1]; // payload 부분
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split("")
        .map((c) => "%" + c.charCodeAt(0).toString(16).padStart(2, "0"))
        .join("")
    );
    return JSON.parse(jsonPayload);
  } catch (e) {
    console.error("Invalid JWT:", e);
    return null;
  }
}

export function isTokenValid(token?: string): boolean {
  if (!token) return false;

  const payload = decodeJWT(token);
  if (!payload || typeof payload.exp !== "number") return false;

  const now = Math.floor(Date.now() / 1000); // 현재 시간 (초)
  console.log("--payload::", payload.exp, now, payload.exp > now);
  return payload.exp > now; // 만료되지 않았으면 true
}

export const handleYearInputChange = (value: string) => {
  const input = value.replace(/\D/g, ""); // 숫자만
  if (!input) {
    return null;
  }

  const year = String(Number(input)).padStart(4, "0");

  const newDate = new Date(`${year}-01-01`);
  return newDate;
};

export const copyToClipboard = async (text: string) => {
  try {
    await navigator.clipboard.writeText(text);
    Toast({
      title: "클립보드에 복사되었습니다.",
    });
  } catch (err) {
    Toast({
      title: "클립보드 복사 실패",
    });
  }
};

export const fileDownload = async (
  url: string,
  file: { name: string; type: string }
) => {
  const res = await fetch(url);
  const blob = await res.blob();

  const blobUrl = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = blobUrl;
  a.download = `${file.name}.${file.type}`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);

  URL.revokeObjectURL(blobUrl);
};

export const overUploadMaxLength = (max: number, count: number) => {
  if (max < count) {
    Toast({ title: `최대 ${max}개까지 업로드 가능합니다` });
    return true;
  }

  return false;
};
