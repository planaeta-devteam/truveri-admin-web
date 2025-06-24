import ArtistRegist from "@/app/_components/(artist)/pages/regist";
import { PageContainer, PageTitle } from "@/app/_components/common";
import { getArtistDetail } from "@/service/artist";
import { IdParams } from "@/types/params";
import APIS from "@/utils/apis";
import getQueryClient, { STALE_TIME } from "@/utils/queryClient";
import { HydrationBoundary, dehydrate } from "@tanstack/react-query";

interface Props {
  params: IdParams;
}

const ArtistModify = async (params: Props) => {
  const id = Number(params.params.id);
  const qc = getQueryClient();

  await qc.prefetchQuery({
    queryKey: [APIS.ARTIST_DETAIL.queryKey, id],
    queryFn: () => getArtistDetail(id),
    staleTime: STALE_TIME,
  });
  return (
    <PageContainer>
      <PageTitle title="아티스트 수정" />
      <HydrationBoundary state={dehydrate(qc)}>
        <ArtistRegist artistId={id} type="MODIFY" />
      </HydrationBoundary>
    </PageContainer>
  );
};

export default ArtistModify;
