import DigitalCardFilter from "@/app/_components/(digitalcard)/filter";
import CreateHandler from "@/app/_components/(digitalcard)/handler";
import DigitalCardList from "@/app/_components/(digitalcard)/list";
import PageContainer from "@/app/_components/common/pageContainer";
import PageTitle from "@/app/_components/common/pageTitle";
import { PageSearchParams } from "@/types/params";
import { RedirectType, redirect } from "next/navigation";

interface Props {
  searchParams: PageSearchParams;
}
const Digitalcard = async (params: Props) => {
  const searchParams = params.searchParams;
  const page = searchParams?.page;
  if (!page) redirect("/digitalcard?page=1", "replace" as RedirectType);

  return (
    <PageContainer>
      <PageTitle title="디지털카드 현황">
        <CreateHandler />
      </PageTitle>
      <DigitalCardFilter searchParams={searchParams} />
      <DigitalCardList searchParams={searchParams} />
    </PageContainer>
  );
};

export default Digitalcard;
