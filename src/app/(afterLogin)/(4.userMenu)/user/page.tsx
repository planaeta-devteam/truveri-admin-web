import UserPage from "@/app/_components/(user)/pages";
import PageContainer from "@/app/_components/common/pageContainer";
import PageTitle from "@/app/_components/common/pageTitle";
import { PageSearchParams } from "@/types/params";
import { RedirectType, redirect } from "next/navigation";

interface Props {
  searchParams?: PageSearchParams;
}

const User = (params: Props) => {
  const page = params.searchParams?.page;
  if (!page) redirect("/user?page=1", "replace" as RedirectType);

  return (
    <PageContainer>
      <PageTitle title="회원관리" />
      <UserPage page={page} />
    </PageContainer>
  );
};

export default User;
