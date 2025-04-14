import DigitalCardFilter from "@/app/_components/(digitalcard)/filter";
import DigitalCardList from "@/app/_components/(digitalcard)/list";
import PageContainer from "@/app/_components/common/pageContainer";
import PageTitle from "@/app/_components/common/pageTitle";
import { PageSearchParams } from "@/types/params";
import { RedirectType, redirect } from "next/navigation";

interface Props {
  searchParams?: PageSearchParams;
}
const Digitalcard = (params: Props) => {
  const page = params.searchParams?.page;
  if (!page) redirect("/digitalcard?page=1", "replace" as RedirectType);

  return (
    <PageContainer>
      <PageTitle title="디지털카드 현황" />
      <DigitalCardFilter searchParams={params.searchParams} />
      <DigitalCardList searchParams={params.searchParams} page={page} />
    </PageContainer>
  );
};

export default Digitalcard;
