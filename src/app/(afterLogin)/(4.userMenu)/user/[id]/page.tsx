import UserDetailPage from "@/app/_components/(user)/pages/detail";
import TabBar from "@/app/_components/(user)/tabBar";
import UserInfo from "@/app/_components/(user)/userInfo";
import PageContainer from "@/app/_components/common/pageContainer";
import PageTitle from "@/app/_components/common/pageTitle";
import { USER_DETAIL_TAB } from "@/constants/menu";
import {
  getUserCreateDigitalCardList,
  getUserDetail,
  getUserOpenRequestList,
  getUserScanList,
} from "@/service/user";
import { IdParams, PageSearchParams } from "@/types/params";
import APIS from "@/utils/apis";
import { getQueryObjectFromSearchParams } from "@/utils/format";
import getQueryClient from "@/utils/queryClient";
import { HydrationBoundary, dehydrate } from "@tanstack/react-query";
import { RedirectType, redirect } from "next/navigation";

interface Props {
  params: IdParams;
  searchParams: PageSearchParams;
}
const UserDetail = async (params: Props) => {
  const userId = params.params.id;
  const searchParams = params.searchParams;

  const tab = searchParams?.tab;
  const page = searchParams?.page;
  if (!tab || !page) {
    const newSearchParams = new URLSearchParams();

    const firstTabKey = Object.keys(USER_DETAIL_TAB)[0];
    if (!tab) newSearchParams.set("tab", firstTabKey);
    if (!page) newSearchParams.set("page", "1");

    redirect(
      `/user/${userId}?${newSearchParams.toString()}`,
      "replace" as RedirectType
    );
  }

  const detailQc = getQueryClient();
  await detailQc.prefetchQuery({
    queryKey: [APIS.USER_DETAIL.queryKey, userId],
    queryFn: () => getUserDetail(userId),
  });

  return (
    <PageContainer>
      <PageTitle title="회원 상세 정보" />
      <HydrationBoundary state={dehydrate(detailQc)}>
        <UserInfo userId={userId} />
      </HydrationBoundary>
      <TabBar tab={tab} />
      <UserDetailPage tab={tab} />
    </PageContainer>
  );
};

export default UserDetail;
