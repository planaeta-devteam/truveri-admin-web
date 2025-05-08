import BannerPage from "@/app/_components/(banner)/pages";
import PageContainer from "@/app/_components/common/pageContainer";
import PageTitle from "@/app/_components/common/pageTitle";
import Link from "next/link";
import S from "./styles.module.scss";
import getQueryClient from "@/utils/queryClient";
import { getBannerList } from "@/service/banner";
import { HydrationBoundary, dehydrate } from "@tanstack/react-query";
import APIS from "@/utils/apis";
import { CreatePlusIcon } from "@icons/index";

const Banner = async () => {
  const qc = getQueryClient();

  await qc.prefetchQuery({
    queryKey: [APIS.BANNER_LIST.queryKey],
    queryFn: () => getBannerList(),
  });

  return (
    <PageContainer>
      <PageTitle title="배너 관리">
        <Link href="/banner/create" className={S["create"]}>
          <CreatePlusIcon />
          배너생성
        </Link>
      </PageTitle>
      <HydrationBoundary state={dehydrate(qc)}>
        <BannerPage />
      </HydrationBoundary>
    </PageContainer>
  );
};

export default Banner;
