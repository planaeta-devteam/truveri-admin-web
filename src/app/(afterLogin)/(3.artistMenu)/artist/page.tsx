import CreateBtn from "@/app/_components/(artist)/createBtn";
import ArtistList from "@/app/_components/(artist)/pages";
import { PageContainer, PageTitle } from "@/app/_components/common";

const Artist = () => {
  return (
    <PageContainer>
      <PageTitle title="아티스트 관리">
        <CreateBtn />
      </PageTitle>
      <ArtistList />
    </PageContainer>
  );
};

export default Artist;
