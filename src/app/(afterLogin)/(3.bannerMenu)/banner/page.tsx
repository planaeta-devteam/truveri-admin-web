import BannerPage from "@/app/_components/(banner)/pages";
import PageContainer from "@/app/_components/common/pageContainer";
import PageTitle from "@/app/_components/common/pageTitle";
import Link from "next/link";
import S from "./styles.module.scss";

const Banner = () => {
  return (
    <>
      <PageTitle title="배너 관리">
        <Link href="/banner/create" className={S["create"]}>
          + 배너생성
        </Link>
      </PageTitle>
      <BannerPage />
    </>
    //     <PageContainer>
    // </PageContainer>
  );
};

export default Banner;
