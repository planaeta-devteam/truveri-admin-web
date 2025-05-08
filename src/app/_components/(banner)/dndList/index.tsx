"use client";

import { DragEndEvent } from "@dnd-kit/core";
import { arrayMove } from "@dnd-kit/sortable";

import { useEffect, useState } from "react";
import DndTable from "../../common/dndTable";
import { TableColumnsType } from "@/types/table";
import Image from "next/image";
import { Modal } from "../../common/modal";
import { useRouter } from "next/navigation";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import APIS from "@/utils/apis";
import {
  ReorderBannerListBodyType,
  SettingBannerListType,
  deleteBanner,
  getBannerList,
  reorderBannerList,
} from "@/service/banner";
import S from "./styles.module.scss";
import { DeleteIcon, ModifyIcon, ReorderIcon } from "@icons/index";
import Link from "next/link";
import useDataPageLoading from "@/hooks/useDataPageLoading";

const DndList = () => {
  const router = useRouter();
  const queryClient = useQueryClient();

  const { data = [], isLoading } = useQuery({
    queryKey: [APIS.BANNER_LIST.queryKey],
    queryFn: () => getBannerList(),
    placeholderData: (prev) => prev,
  });

  useDataPageLoading(isLoading);

  const [bannerList, setBannerList] = useState<SettingBannerListType[]>([]);

  useEffect(() => {
    if (JSON.stringify(bannerList) !== JSON.stringify(data)) {
      setBannerList(data);
    }
  }, [data]);

  const { mutate: deleteMutate } = useMutation({
    mutationFn: (id: number) => deleteBanner(id),
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: [APIS.BANNER_LIST.queryKey],
      });
    },
  });

  const { mutate: reorderMutate } = useMutation({
    mutationFn: (banners: ReorderBannerListBodyType[]) =>
      reorderBannerList(banners),
    onMutate: async (newOrder) => {
      await queryClient.cancelQueries({
        queryKey: [APIS.BANNER_LIST.queryKey],
      });
      const previous = queryClient.getQueryData<SettingBannerListType[]>([
        APIS.BANNER_LIST.queryKey,
      ]);
      return { previous };
    },
    onError: (err, variables, context) => {
      if (context?.previous) {
        setBannerList(context.previous);
      }
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: [APIS.BANNER_LIST.queryKey],
      });
    },
  });

  function handleDragEnd(
    bannerList: SettingBannerListType[],
    event: DragEndEvent
  ) {
    const { active, over } = event;

    if (active.id !== over?.id) {
      const oldIndex = bannerList.findIndex((item) => item.id === active.id);
      const newIndex = bannerList.findIndex((item) => item.id === over?.id);
      const movedArray = arrayMove(bannerList, oldIndex, newIndex);
      setBannerList(movedArray);

      const newArray = movedArray.map((item, index) => ({
        id: item.id,
        displayOrder: movedArray.length - index,
      }));
      reorderMutate(newArray);
    }
  }

  const columns: TableColumnsType<SettingBannerListType>[] = [
    {
      header: "",
      key: "id",
      width: "40px",
      render: (_row, index) => (
        <span className={S["reorder-target"]}>
          <ReorderIcon />
        </span>
      ),
    },
    {
      header: "노출 순서",
      key: "displayOrder",
      width: "80px",
      render: (_row, index) => (
        <span className={S["reorder"]}>
          {String(_row.displayOrder).padStart(2, "0")}
        </span>
      ),
    },
    {
      header: "노출 여부",
      key: "isDisplayed",
      width: "80px",
      render: (_row, index) => (
        <span className={S["displayed" + (_row.isDisplayed ? "-Y" : "-N")]}>
          {_row.isDisplayed ? "노출" : "숨김"}
        </span>
      ),
    },
    {
      header: "썸네일",
      key: "thumbnail",
      width: "200px",
      render: (_row, index) => {
        const thumbnail = _row.thumbnail;
        return thumbnail ? (
          <div className={S["thumbnail"]}>
            <Image
              src={thumbnail}
              alt={_row.bannerTitle}
              fill
              style={{ objectFit: "contain" }}
              sizes={"90px"}
            />
          </div>
        ) : (
          "-"
        );
      },
    },
    {
      header: "배너명",
      key: "bannerTitle",
      width: "350px",
      render: (_row, index) => (
        <span className={S["bannerTitle"]}>{_row.bannerTitle}</span>
      ),
    },
    {
      header: "배너링크",
      key: "link",
      width: "350px",
      render: (_row, index) => {
        const urlRegex = /^https?:\/\//;
        const href = _row.link;
        const finalLink = urlRegex.test(href) ? href : `https://${href}`;
        return !!_row.link ? (
          <Link
            href={finalLink}
            style={{ cursor: "pointer" }}
            onClick={(e) => {
              e.stopPropagation();
            }}
            target="_blank"
          >
            {href}
          </Link>
        ) : (
          "-"
        );
      },
    },
    {
      header: "관리",
      key: "id",
      width: "200px",
      render: (_row, index) => (
        <div style={{ display: "flex", justifyContent: "center", gap: "5px" }}>
          <button
            className={S["modify"]}
            onClick={(e) => {
              e.stopPropagation();
              router.push(`/banner/modify/${_row.id}`);
            }}
          >
            <ModifyIcon />
            수정
          </button>
          <button
            className={S["delete"]}
            onClick={(e) => {
              e.stopPropagation();
              Modal.confirm({
                title: "배너를 삭제합니다.",
                confirmBtn: "삭제",
                onConfirm: () => {
                  deleteMutate(_row.id);
                },
              });
            }}
          >
            <DeleteIcon />
            삭제
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className={S["tableWrap"]}>
      <DndTable
        isLoading={isLoading}
        columns={columns}
        data={bannerList}
        handleDragEnd={(e) => handleDragEnd(bannerList, e)}
        onRowClick={(item) => router.push(`/banner/detail/${item.id}`)}
        noData={<div className={S["noData"]}>등록된 배너가 없습니다.</div>}
      />
    </div>
  );
};

export default DndList;
