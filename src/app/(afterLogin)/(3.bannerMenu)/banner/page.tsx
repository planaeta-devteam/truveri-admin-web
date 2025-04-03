import BannerPage from "@/app/_components/(banner)/pages";
import PageContainer from "@/app/_components/common/pageContainer";
import PageTitle from "@/app/_components/common/pageTitle";

const Banner = () => {
  return (
    <PageContainer>
      <PageTitle title="배너 관리" />
      <BannerPage />
    </PageContainer>
  );
};

export default Banner;
