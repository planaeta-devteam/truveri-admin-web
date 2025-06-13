import PageTitle from "@/app/_components/common/pageTitle";
import { IdParams } from "@/types/params";
import getQueryClient from "@/utils/queryClient";
import APIS from "@/utils/apis";
import { getDigitalCardDetail, getDigitalCardExtra } from "@/service/photocard";
import { HydrationBoundary, dehydrate } from "@tanstack/react-query";
import { PageContainer } from "@/app/_components/common";
import OneRegist from "@/app/_components/(digitalcard)/(create)/(one)/pages/regist";

interface Props {
  params: IdParams;
}
const DigitalCardModify = async (params: Props) => {
  const id = params.params.id;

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
      <PageTitle title="디지털카드 수정" />
      <HydrationBoundary state={dehydrate(qc)}>
        <OneRegist digitalCardId={Number(id)} type="MODIFY" />
      </HydrationBoundary>
    </PageContainer>
  );
};

export default DigitalCardModify;
