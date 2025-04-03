import ScanPage from "@/app/_components/(scan)/pages";
import PageContainer from "@/app/_components/common/pageContainer";
import PageTitle from "@/app/_components/common/pageTitle";
import { ListPageSearchParams } from "@/types/params";
import { RedirectType, redirect } from "next/navigation";

interface Props {
  searchParams?: ListPageSearchParams;
}
const Scan = (params: Props) => {
  const page = params.searchParams?.page;
  if (!page) redirect("/scan?page=1", "replace" as RedirectType);
  return (
    <PageContainer>
      <PageTitle title="스캔내역" />
      <ScanPage page={page} />
    </PageContainer>
  );
};

export default Scan;
