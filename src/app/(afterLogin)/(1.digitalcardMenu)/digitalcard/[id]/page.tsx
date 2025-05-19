import PageTitle from "@/app/_components/common/pageTitle";

import { IdParams, PageSearchParams } from "@/types/params";
import { redirect } from "next/navigation";
import { DIGITALCARD_DETAIL_TAB } from "@/constants/filter";

import getQueryClient from "@/utils/queryClient";
import APIS from "@/utils/apis";
import { getDigitalCardDetail, getDigitalCardExtra } from "@/service/photocard";
import { HydrationBoundary, dehydrate } from "@tanstack/react-query";
import { PageContainer } from "@/app/_components/common";
import DigitalcardPage from "@/app/_components/(digitalcard)/pages";

interface Props {
  params: IdParams;
  searchParams?: PageSearchParams;
}
const DigitalCardDetail = async (params: Props) => {
  const nowTab = params.searchParams?.tab;
  const id = params.params.id;

  if (!nowTab)
    redirect(`/digitalcard/${id}?tab=${DIGITALCARD_DETAIL_TAB[0].id}`);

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
        <DigitalcardPage id={id} nowTab={nowTab} />
      </HydrationBoundary>
    </PageContainer>
  );
};

export default DigitalCardDetail;
