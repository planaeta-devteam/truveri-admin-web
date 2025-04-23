import BannerRegist from "@/app/_components/(banner)/pages/regist";
import PageContainer from "@/app/_components/common/pageContainer";
import PageTitle from "@/app/_components/common/pageTitle";

const BannerCreate = () => {
  return (
    <PageContainer>
      <PageTitle title="배너 생성" />
      <BannerRegist type="CREATE" />
    </PageContainer>
  );
};

export default BannerCreate;
