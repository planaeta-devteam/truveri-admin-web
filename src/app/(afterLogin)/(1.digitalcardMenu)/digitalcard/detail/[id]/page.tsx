import PageTitle from "@/app/_components/common/pageTitle";
import { IdParams, PageSearchParams } from "@/types/params";
import { RedirectType, redirect } from "next/navigation";
import getQueryClient from "@/utils/queryClient";
import APIS from "@/utils/apis";
import { getDigitalCardDetail, getDigitalCardExtra } from "@/service/photocard";
import { HydrationBoundary, dehydrate } from "@tanstack/react-query";
import { PageContainer } from "@/app/_components/common";
import DigitalcardPage from "@/app/_components/(digitalcard)/pages";
import { DIGITALCARD_DETAIL_TAB } from "@/constants/menu";

interface Props {
  params: IdParams;
  searchParams?: PageSearchParams;
}
const DigitalCardDetail = async (params: Props) => {
  const tab = params.searchParams?.tab;
  const id = Number(params.params.id);

  if (!tab) {
    const searchParams = new URLSearchParams();

    const firstTabKey = Object.keys(DIGITALCARD_DETAIL_TAB)[0];
    if (!tab) searchParams.set("tab", firstTabKey);

    redirect(
      `/digitalcard/detail/${id}?${searchParams.toString()}`,
      "replace" as RedirectType
    );
  }

  const qc = getQueryClient();

  await Promise.all([
    qc.prefetchQuery({
      queryKey: [APIS.DIGITALCARD_DETAIL.queryKey, id],
      queryFn: () => getDigitalCardDetail(Number(id)),
    }),
    qc.prefetchQuery({
      queryKey: [APIS.DIGITALCARD_EXTRA.queryKey, id],
      queryFn: () => getDigitalCardExtra(Number(id)),
    }),
  ]);

  return (
    <PageContainer>
      <PageTitle title="디지털카드 상세 정보" />
      <HydrationBoundary state={dehydrate(qc)}>
        <DigitalcardPage id={id} nowTab={tab} />
      </HydrationBoundary>
    </PageContainer>
  );
};

export default DigitalCardDetail;
