import UserFilter from "@/app/_components/(user)/filter";
import UserPage from "@/app/_components/(user)/pages";
import PageContainer from "@/app/_components/common/pageContainer";
import PageTitle from "@/app/_components/common/pageTitle";
import { PageSearchParams } from "@/types/params";
import { RedirectType, redirect } from "next/navigation";

interface Props {
  searchParams: PageSearchParams;
}

const User = async (params: Props) => {
  const searchParams = params.searchParams;
  const page = searchParams?.page;
  const gender = searchParams?.gender;
  if (!page || !gender)
    redirect("/user?gender=ALL&page=1", "replace" as RedirectType);

  return (
    <PageContainer>
      <PageTitle title="회원 관리" />
      <UserFilter searchParams={params.searchParams} />
      <UserPage searchParams={params.searchParams} />
    </PageContainer>
  );
};

export default User;
