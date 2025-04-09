import UserDetailPage from "@/app/_components/(user)/pages/detail";
import TabBar from "@/app/_components/(user)/tabBar";
import UserInfo from "@/app/_components/(user)/userInfo";
import PageContainer from "@/app/_components/common/pageContainer";
import PageTitle from "@/app/_components/common/pageTitle";
import { USER_DETAIL_TAB } from "@/constants/menu";
import { ListPageSearchParams } from "@/types/params";
import { RedirectType, redirect } from "next/navigation";

interface Props {
  params: { id: string };
  searchParams?: ListPageSearchParams;
}
const UserDetail = (params: Props) => {
  const userId = params.params.id;

  const tab = params.searchParams?.tab;
  const page = params.searchParams?.page;
  if (!tab || !page) {
    const searchParams = new URLSearchParams();

    const firstTabKey = Object.keys(
      USER_DETAIL_TAB
    )[0] as keyof typeof USER_DETAIL_TAB;
    if (!tab) searchParams.set("tab", firstTabKey);
    if (!page) searchParams.set("page", "1");

    redirect(
      `/user/${userId}?${searchParams.toString()}`,
      "replace" as RedirectType
    );
  }
  return (
    <PageContainer>
      <PageTitle title="회원 상세 정보" />
      <UserInfo userId={Number(userId)} />
      <TabBar tab={tab} />
      <UserDetailPage tab={tab} page={Number(page)} />
    </PageContainer>
  );
};

export default UserDetail;
