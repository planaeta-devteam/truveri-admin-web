"use client";

import {
  DndContext,
  DragEndEvent,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { arrayMove, sortableKeyboardCoordinates } from "@dnd-kit/sortable";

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
import Button from "@/app/_components/common/button";
import Toast from "@/app/_components/common/toast";

const DndList = () => {
  const router = useRouter();
  const queryClient = useQueryClient();

  const { data = [] } = useQuery({
    queryKey: [APIS.BANNER_LIST.queryKey],
    queryFn: () => getBannerList(),
  });

  const [bannerList, setBannerList] = useState<SettingBannerListType[]>(data);

  const { mutate: deleteMutate } = useMutation({
    mutationFn: (id: number) => deleteBanner(id),
    onSuccess: () => {
      queryClient.invalidateQueries({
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
    onSuccess: () => {
      queryClient.invalidateQueries({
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
      const newArray = movedArray.map((item, index) => ({
        id: item.id,
        displayOrder: movedArray.length - index,
      }));
      reorderMutate(newArray);
      setBannerList(movedArray);
    }
  }

  const columns: TableColumnsType<SettingBannerListType>[] = [
    {
      header: "노출",
      key: "id",
      width: "80px",
      render: (_row, index) => <span style={{ fontSize: "30px" }}>≣</span>,
    },
    {
      header: "썸네일",
      key: "thumbnail",
      width: "120px",
      render: (_row, index) => {
        const thumbnail = _row.thumbnail;
        return thumbnail ? (
          <div
            style={{
              position: "relative",
              width: "80px",
              aspectRatio: "3/4",
              height: "auto",
              margin: "auto",
            }}
          >
            <Image
              src={thumbnail}
              alt={_row.bannerTitle}
              fill
              style={{ objectFit: "cover" }}
              sizes={"80px"}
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
      width: "200px",
      render: (_row, index) => <span>{_row.bannerTitle}</span>,
    },
    {
      header: "배너링크",
      key: "link",
      width: "200px",
      render: (_row, index) => {
        const urlRegex = /^https?:\/\//;
        const href = _row.link;
        const finalLink = urlRegex.test(href) ? href : `https://${href}`;
        return !!_row.link ? (
          <button
            style={{ cursor: "pointer" }}
            onClick={(e) => {
              e.stopPropagation();
              window.open(finalLink, "_blank");
            }}
          >
            {finalLink}
          </button>
        ) : (
          "-"
        );
      },
    },
    {
      header: "관리",
      key: "id",
      width: "130px",
      render: (_row, index) => (
        <div style={{ display: "flex", justifyContent: "center", gap: "5px" }}>
          <Button
            type="LINE"
            size="S"
            width="60px"
            text="수정"
            onClick={(e) => {
              e.stopPropagation();
              router.push(`/banner/modify/${_row.id}`);
            }}
          />
          <Button
            type="LINE"
            size="S"
            width="60px"
            text="삭제"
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
          />
        </div>
      ),
    },
  ];

  return (
    <div style={{ marginTop: "60px" }}>
      <DndTable
        columns={columns}
        data={bannerList}
        handleDragEnd={(e) => handleDragEnd(bannerList, e)}
        onRowClick={(item) => router.push(`/banner/detail/${item.id}`)}
        noDataText="등록된 배너가 없습니다."
      />
    </div>
  );
};

export default DndList;
