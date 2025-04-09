import BannerRegist from "@/app/_components/(banner)/pages/regist";
import PageContainer from "@/app/_components/common/pageContainer";
import PageTitle from "@/app/_components/common/pageTitle";

interface Props {
  params: { id: string };
}
const BannerCreate = (params: Props) => {
  const bannerId = params.params.id;
  return (
    <PageContainer>
      <PageTitle title="배너생성" />
      <BannerRegist bannerId={bannerId ? Number(bannerId) : undefined} />
    </PageContainer>
  );
};

export default BannerCreate;
