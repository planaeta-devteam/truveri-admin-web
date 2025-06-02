import DigitalCardFilter from "@/app/_components/(digitalcard)/filter";
import DigitalCardList from "@/app/_components/(digitalcard)/list";
import PageContainer from "@/app/_components/common/pageContainer";
import PageTitle from "@/app/_components/common/pageTitle";
import { getDigitalCardList } from "@/service/photocard";
import { PageSearchParams } from "@/types/params";
import APIS from "@/utils/apis";
import { getQueryObjectFromSearchParams } from "@/utils/format";
import getQueryClient from "@/utils/queryClient";
import { HydrationBoundary, dehydrate } from "@tanstack/react-query";
import { RedirectType, redirect } from "next/navigation";

interface Props {
  searchParams: PageSearchParams;
}
const Digitalcard = async (params: Props) => {
  const searchParams = params.searchParams;
  const page = searchParams?.page;
  if (!page) redirect("/digitalcard?page=1", "replace" as RedirectType);

  // const qc = getQueryClient();

  // await qc.prefetchQuery({
  //   queryKey: [
  //     APIS.DIGITALCARD_LIST.queryKey,
  //     getQueryObjectFromSearchParams(searchParams),
  //     page,
  //   ],
  //   queryFn: () => getDigitalCardList(params.searchParams),
  // });

  return (
    <PageContainer>
      <PageTitle title="디지털카드 현황" />
      <DigitalCardFilter searchParams={searchParams} />
      {/* <HydrationBoundary state={dehydrate(qc)}> */}
      <DigitalCardList searchParams={searchParams} />
      {/* </HydrationBoundary> */}
    </PageContainer>
  );
};

export default Digitalcard;
