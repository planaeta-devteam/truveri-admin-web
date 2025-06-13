import OneRegist from "@/app/_components/(digitalcard)/(create)/(one)/pages/regist";
import { PageContainer, PageTitle } from "@/app/_components/common";

const DigitalcardCreate = () => {
  return (
    <PageContainer>
      <PageTitle title="디지털카드 등록" />
      <OneRegist type="CREATE" />
    </PageContainer>
  );
};

export default DigitalcardCreate;
