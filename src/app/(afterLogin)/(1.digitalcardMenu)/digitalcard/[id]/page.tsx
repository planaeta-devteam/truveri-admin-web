import DetailInfo from "@/app/_components/(digitalcard)/(detail)/info";
import CardInfo from "@/app/_components/(digitalcard)/(detail)/cardInfo";
import PageContainer from "@/app/_components/common/pageContainer";
import PageTitle from "@/app/_components/common/pageTitle";
import S from "./styles.module.scss";
import { IdParams, PageSearchParams } from "@/types/params";
import { redirect } from "next/navigation";
import { DIGITALCARD_DETAIL_TAB } from "@/constants/filter";
import Link from "next/link";
import ModifyHistory from "@/app/_components/(digitalcard)/(detail)/modifyHistory";
import OpenRequest from "@/app/_components/(digitalcard)/(detail)/openRequest";

interface Props {
  params: IdParams;
  searchParams?: PageSearchParams;
}
const DigitalCardDetail = (params: Props) => {
  const nowTab = params.searchParams?.tab;
  const id = params.params.id;

  if (!nowTab)
    redirect(`/digitalcard/${id}?tab=${DIGITALCARD_DETAIL_TAB[0].id}`);
  return (
    // <PageContainer>
    //         </PageContainer>
    <>
      <PageTitle title="디지털카드 상세 정보" />
      <div className={S["container"]}>
        <DetailInfo />
        <div className={S["right"]}>
          <div className={S["tabbar"]}>
            {DIGITALCARD_DETAIL_TAB.map((tab) => (
              <Link
                key={tab.id}
                className={`${S["tab"]} ${
                  nowTab === tab.id ? S["active"] : ""
                }`}
                href={`/digitalcard/${id}?tab=${tab.id}`}
              >
                {tab.name}
              </Link>
            ))}
          </div>
          {nowTab === "added" && <CardInfo />}
          {nowTab === "history" && <ModifyHistory />}
          {nowTab === "request" && <OpenRequest />}
        </div>
      </div>
    </>
  );
};

export default DigitalCardDetail;
