import BannerRegist from "@/app/_components/(banner)/pages/regist";
import PageContainer from "@/app/_components/common/pageContainer";
import PageTitle from "@/app/_components/common/pageTitle";
import { getBannerDetail } from "@/service/banner";
import { IdParams } from "@/types/params";
import APIS from "@/utils/apis";
import getQueryClient, { STALE_TIME } from "@/utils/queryClient";
import { HydrationBoundary, dehydrate } from "@tanstack/react-query";

interface Props {
  params: IdParams;
}
const BannerModify = async (params: Props) => {
  const id = Number(params.params.id);
  const qc = getQueryClient();

  await qc.prefetchQuery({
    queryKey: [APIS.BANNER_DETAIL.queryKey, id],
    queryFn: () => getBannerDetail(id),
    staleTime: STALE_TIME,
  });
  return (
    <PageContainer>
      <PageTitle title="배너 수정" />
      <HydrationBoundary state={dehydrate(qc)}>
        <BannerRegist bannerId={Number(id)} type="MODIFY" />
      </HydrationBoundary>
    </PageContainer>
  );
};

export default BannerModify;
