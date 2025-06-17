import PageTitle from "@/app/_components/common/pageTitle";
import { IdParams } from "@/types/params";
import getQueryClient from "@/utils/queryClient";
import APIS from "@/utils/apis";
import { getDigitalCardDetailAll } from "@/service/photocard";
import { HydrationBoundary, dehydrate } from "@tanstack/react-query";
import { PageContainer } from "@/app/_components/common";
import OneRegist from "@/app/_components/(digitalcard)/(create)/(one)/pages/regist";

interface Props {
  params: IdParams;
}
const DigitalCardModify = async (params: Props) => {
  const id = Number(params.params.id);

  const qc = getQueryClient();

  await qc.prefetchQuery({
    queryKey: [APIS.DIGITALCARD_DETAIL_ALL.queryKey, id],
    queryFn: () => getDigitalCardDetailAll(id),
  });

  return (
    <PageContainer>
      <PageTitle title="디지털카드 수정" />
      <HydrationBoundary state={dehydrate(qc)}>
        <OneRegist digitalCardId={id} type="MODIFY" />
      </HydrationBoundary>
    </PageContainer>
  );
};

export default DigitalCardModify;
