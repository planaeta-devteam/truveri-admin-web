import S from "./styles.module.scss";

type DetailData = {
  creater: string;
  createDate: Date;
  productName: string;
  writer: string;
  productSize: string;
  material: string;
  contact: string;
};

const DIGITALCARD_INFO: Record<keyof DetailData, string> = {
  creater: "생성자",
  createDate: "생성일",
  productName: "작품명",
  writer: "작가",
  productSize: "작품크기",
  material: "재료",
  contact: "컨택트",
};

const DetailInfo = () => {
  const DETAIL_MOCK: DetailData = {
    creater: "example1234",
    createDate: new Date(),
    productName: "항아리",
    writer: "김환기",
    productSize: "60cm x 91.5cm",
    material: "판화",
    contact: "example@email.com",
  };

  return (
    <div className={S["container"]}>
      <h3 className={S["title"]}>기본정보</h3>
      <ul className={S["info"]}>
        {(Object.keys(DIGITALCARD_INFO) as Array<keyof DetailData>).map(
          (key) => (
            <li key={key}>
              <label>{DIGITALCARD_INFO[key]}</label>
              <p>
                {key === "createDate"
                  ? DETAIL_MOCK[key].toLocaleDateString()
                  : DETAIL_MOCK[key]}
              </p>
            </li>
          )
        )}
      </ul>
    </div>
  );
};

export default DetailInfo;
