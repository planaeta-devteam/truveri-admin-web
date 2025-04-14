import Link from "next/link";
import S from "./styles.module.scss";

const CardInfo = () => {
  const DETAIL_MOCK = {
    quarantee: {
      label: "작품보증서",
      file: {
        url: "https://snaptag.co.kr/_next/image?url=https%3A%2F%2Flabcode-core.s3.ap-northeast-2.amazonaws.com%2Fmedia%2Fcustomer%2FsourceImage%2F2025-3-25%2F%255B%25EC%258A%25A4%25EB%2583%2585%25ED%2583%259C%25EA%25B7%25B8%255D%2520%25EB%25B6%2581%25EC%2595%2584%25EC%259D%25B4%25ED%2594%25BC%25EC%258A%25A4%2520%25EC%258F%25A0%25EB%25B6%2581%2520%25EB%25B3%25B4%25EB%258F%2584%25EC%259E%2590%25EB%25A3%258C%2520%25EC%259D%25B4%25EB%25AF%25B8%25EC%25A7%2580.png&w=1920&q=75",
        fileName: "작품보증서.jpg",
      },
    },
    confirmation: {
      label: "작가확인서",
      file: {
        url: "",
        fileName: "작가확인서.jpg",
      },
    },
    invoce: {
      label: "작품인보이스",
      file: {
        url: "",
        fileName: "작품인보이스.jpg",
      },
    },
    otherImage: {
      label: "추가이미지/영상",
      fileList: [
        { url: "", fileName: "추가이미지1.jpg" },
        {
          url: "https://youtu.be/jZsDV66VNMo?si=Q76QS-Qxi_zT33-3",
          fileName: "추가영상1",
        },
      ],
    },
    profile: {
      label: "작가 약력",
      file: {
        url: "https://labcode-core.s3.ap-northeast-2.amazonaws.com/homepage/ko/[스냅태그]+LAB+Guard+소개서_240403.pdf",
        fileName: "작가 약력.pdf",
      },
    },
  };
  return (
    <div className={S["container"]}>
      <ul className={S["info"]}>
        <li>
          <label>{DETAIL_MOCK["quarantee"].label}</label>
          <div>
            <Link href={DETAIL_MOCK["quarantee"].file.url} target="_blank">
              {DETAIL_MOCK["quarantee"].file.fileName}
            </Link>
          </div>
        </li>
        <li>
          <label>{DETAIL_MOCK["otherImage"].label}</label>
          <div className={S["list"]}>
            {DETAIL_MOCK["otherImage"].fileList.map((file) => (
              <Link href={file.url} target="_blank">
                {file.fileName}
              </Link>
            ))}
          </div>
        </li>
        <li>
          <label>{DETAIL_MOCK["profile"].label}</label>
          <div>
            <Link href={DETAIL_MOCK["profile"].file.url} target="_blank">
              {DETAIL_MOCK["profile"].file.fileName}
            </Link>
          </div>
        </li>
      </ul>
    </div>
  );
};

export default CardInfo;
