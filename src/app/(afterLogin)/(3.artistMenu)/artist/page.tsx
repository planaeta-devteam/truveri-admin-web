import CreateBtn from "@/app/_components/(artist)/createBtn";
import ArtistFilter from "@/app/_components/(artist)/filter";
import ArtistList from "@/app/_components/(artist)/pages";
import { PageContainer, PageTitle } from "@/app/_components/common";
import { PageSearchParams } from "@/types/params";
import { RedirectType, redirect } from "next/navigation";

interface Props {
  searchParams: PageSearchParams;
}

const Artist = (params: Props) => {
  const searchParams = params.searchParams;
  const page = searchParams?.page;
  if (!page) redirect("/artist?page=1", "replace" as RedirectType);

  return (
    <PageContainer>
      <PageTitle title="아티스트 관리">
        <CreateBtn />
      </PageTitle>
      <ArtistFilter searchParams={searchParams} />
      <ArtistList searchParams={searchParams} />
    </PageContainer>
  );
};

export default Artist;
