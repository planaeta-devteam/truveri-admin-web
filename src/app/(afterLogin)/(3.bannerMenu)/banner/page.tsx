import BannerPage from "@/app/_components/(banner)/pages";
import PageContainer from "@/app/_components/common/pageContainer";
import PageTitle from "@/app/_components/common/pageTitle";
import Link from "next/link";

const Banner = () => {
  return (
    <PageContainer>
      <PageTitle title="배너 관리">
        <Link
          href="/banner/create"
          style={{
            padding: "8px 16px",
            border: "1px solid black",
            borderRadius: "4px",
            backgroundColor: "#fff",
          }}
        >
          + 배너생성
        </Link>
      </PageTitle>
      <BannerPage />
    </PageContainer>
  );
};

export default Banner;
