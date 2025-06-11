import ArtistRegist from "@/app/_components/(artist)/pages/regist";
import { PageContainer, PageTitle } from "@/app/_components/common";

const ArtistCreate = () => {
  return (
    <PageContainer>
      <PageTitle title="아티스트 생성" />
      <ArtistRegist type="CREATE" />
    </PageContainer>
  );
};

export default ArtistCreate;
