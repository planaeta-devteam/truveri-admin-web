import DigitalcardPage from "@/app/_components/(digitalcard)/pages";
import PageContainer from "@/app/_components/common/pageContainer";
import PageTitle from "@/app/_components/common/pageTitle";
import { ListPageSearchParams } from "@/types/params";
import { RedirectType, redirect } from "next/navigation";

interface Props {
  searchParams?: ListPageSearchParams;
}
const Digitalcard = (params: Props) => {
  if (!params.searchParams?.page)
    redirect("/digitalcard?page=1", "replace" as RedirectType);

  return (
    <PageContainer>
      <PageTitle title="디지털카드 현황" />
      <DigitalcardPage />
    </PageContainer>
  );
};

export default Digitalcard;
