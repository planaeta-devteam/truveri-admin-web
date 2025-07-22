import ScanFilter from "@/app/_components/(scan)/filter";
import ScanList from "@/app/_components/(scan)/list";
import PageContainer from "@/app/_components/common/pageContainer";
import PageTitle from "@/app/_components/common/pageTitle";
import { PageSearchParams } from "@/types/params";
import { RedirectType, redirect } from "next/navigation";

interface Props {
  searchParams?: PageSearchParams;
}
const Scan = (params: Props) => {
  const searchParams = params.searchParams;
  const page = searchParams?.page;
  if (!page) redirect("/scan?page=1", "replace" as RedirectType);
  return (
    <PageContainer>
      <PageTitle title="Vmark 관리" />
      <ScanFilter />
      <ScanList searchParams={searchParams} />
    </PageContainer>
  );
};

export default Scan;
