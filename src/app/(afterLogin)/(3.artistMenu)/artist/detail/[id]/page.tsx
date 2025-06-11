import ArtistRegist from "@/app/_components/(artist)/pages/regist";
import { PageContainer, PageTitle } from "@/app/_components/common";
import { IdParams } from "@/types/params";
import getQueryClient from "@/utils/queryClient";

interface Props {
  params: IdParams;
}

const ArtistDetail = async (params: Props) => {
  const id = Number(params.params.id);
  const qc = getQueryClient();

  // await qc.prefetchQuery({
  //   queryKey: [APIS.BANNER_DETAIL.queryKey, id],
  //   queryFn: () => getBannerDetail(id),
  //   staleTime: STALE_TIME,
  // });
  return (
    <PageContainer>
      <PageTitle title="아티스트 상세" />
      <ArtistRegist artistId={id} type="DETAIL" />
    </PageContainer>
  );
};

export default ArtistDetail;
