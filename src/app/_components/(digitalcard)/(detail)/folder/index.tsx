import { useQuery } from "@tanstack/react-query";
import S from "./styles.module.scss";
import { getDigitalCardDetail, getEmbeddedFiles } from "@/service/photocard";
import { format } from "date-fns";
import { useRouter } from "next/navigation";
import useShareSelectStore from "@/store/useShareSelectStore";
import APIS from "@/utils/apis";
import { copyToClipboard, fileDownload } from "@/utils/handler";
import { setFileName } from "@/utils/format";
import Image from "next/image";

interface Props {
  id: number;
  nowTab: string;
}

const Folder = ({ id, nowTab }: Props) => {
  const router = useRouter();

  const { data: digitalcardData } = useQuery({
    queryKey: [APIS.DIGITALCARD_DETAIL.queryKey, id],
    queryFn: () => getDigitalCardDetail(id),
  });

  const { data } = useQuery({
    queryKey: [APIS.EMBEDDED_FILES.queryKey, id],
    queryFn: () => getEmbeddedFiles(id),
  });
  const { setShareType, handlePreview } = useShareSelectStore();

  const introdution = data?.STATEMENT;
  const cardLabel = data?.CARD;
  const sticker = data?.LOGO;

  const artName = digitalcardData?.title;

  return (
    <div className={S["container"]}>
      <div className={S["introdution"]}>
        <h3>작품소개서</h3>
        {introdution ? (
          <div className={S["content"]}>
            <div
              className={S["file"]}
              onClick={() =>
                handlePreview({
                  type: "STATEMENT",
                  title: artName,
                  previewUrl: introdution.url,
                  sharedUrl: introdution.shareUrl!,
                })
              }
            >
              <p className={S["name"]}>
                {setFileName(`작품소개서_${artName}`, "pdf")}
              </p>
              <p className={S["date"]}>
                {format(introdution.createdAt, "yyyy.MM.dd hh:mm")}
              </p>
            </div>
            <div className={S["handler"]}>
              <button
                className={S["share"]}
                onClick={() =>
                  introdution.shareUrl && copyToClipboard(introdution.shareUrl)
                }
              >
                Share
              </button>
              <button
                className={S["download"]}
                onClick={() =>
                  fileDownload(introdution.url, {
                    name: setFileName(`작품소개서_${artName}`),
                    type: "pdf",
                  })
                }
              >
                Download
              </button>
            </div>
          </div>
        ) : (
          <div className={S["content"]}>
            <p>작품소개서를 생성해주세요</p>
            <div className={S["handler"]}>
              <button
                className={S["create"]}
                onClick={() => {
                  setShareType({ shareType: "STATEMENT", digitalCardId: id });
                  if (nowTab !== "ADDED") {
                    router.replace(`/digitalcard/detail/${id}?tab=ADDED`);
                  }
                }}
              >
                Create
              </button>
            </div>
          </div>
        )}
      </div>
      <div className={S["artLabel"]}>
        <h3>작품라벨</h3>
        {cardLabel ? (
          <div className={S["content"]}>
            <div
              className={S["file"]}
              onClick={() =>
                handlePreview({
                  type: "CARD",
                  title: artName,
                  previewUrl: cardLabel.url,
                })
              }
            >
              <p className={S["name"]}>
                {setFileName(`작품라벨_${artName}`, "png")}
              </p>
              <p className={S["date"]}>
                {format(cardLabel.createdAt, "yyyy.MM.dd hh:mm")}
              </p>
            </div>
            <div className={S["handler"]}>
              <button
                className={S["download"]}
                onClick={() =>
                  fileDownload(cardLabel.url, {
                    name: setFileName(`작품라벨_${artName}`),
                    type: "png",
                  })
                }
              >
                Download
              </button>
            </div>
          </div>
        ) : (
          <div className={S["content"]}>
            <p>작품라벨을 생성해주세요</p>
            <div className={S["handler"]}>
              <button
                className={S["create"]}
                onClick={() => {
                  setShareType({ shareType: "CARD", digitalCardId: id });
                  if (nowTab !== "ADDED") {
                    router.replace(`/digitalcard/detail/${id}?tab=ADDED`);
                  }
                }}
              >
                Create
              </button>
            </div>
          </div>
        )}
      </div>
      <div className={S["sticker"]}>
        <h3>스티커</h3>
        {sticker ? (
          <div className={S["content"]}>
            <div className={S["preview"]}>
              <div className={S["thumbnail"]}>
                <Image src={sticker.url} alt={`sticker_${sticker.size}`} fill />
              </div>
              <div
                className={S["file"]}
                onClick={() =>
                  handlePreview({
                    type: "LOGO",
                    title: artName,
                    previewUrl: sticker.url,
                  })
                }
              >
                <p className={S["name"]}>{sticker.size}</p>
                <p className={S["date"]}>
                  {format(sticker.createdAt, "yyyy.MM.dd hh:mm")}
                </p>
              </div>
            </div>
            <div className={S["handler"]}>
              <button
                className={S["download"]}
                onClick={() =>
                  fileDownload(sticker.url, {
                    name: setFileName(`스티커_${artName}`),
                    type: "png",
                  })
                }
              >
                Download
              </button>
            </div>
          </div>
        ) : (
          <div className={S["content"]}>
            <p>스티커를 생성해주세요</p>
            <div className={S["handler"]}>
              <button
                className={S["create"]}
                onClick={() => {
                  if (nowTab !== "ADDED") {
                    router.replace(`/digitalcard/detail/${id}?tab=ADDED`);
                  }
                }}
              >
                Create
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Folder;
