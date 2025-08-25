import { SHARE_CHECK_DEFAULT_VALUE } from "@/constants/digitalcard";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

type ShareSelectKey = keyof typeof SHARE_CHECK_DEFAULT_VALUE;

type ShareSelectType = {
  [key in ShareSelectKey]: boolean;
};
const useShareSelectInfo = () => {
  const id = useParams()?.id as string;
  const [isSelect, setIsSelect] = useState(false);
  const [selected, setSelected] = useState<null | ShareSelectType>(null);

  // 데이터 가져와서 value로 넣기

  const handleChecked = (key: ShareSelectKey) => {
    if (!selected) return;

    setSelected(
      (prev) =>
        ({
          ...prev,
          [key]: !prev?.[key],
        } as ShareSelectType)
    );
  };
  const handleSeleting = () => {
    setSelected(selected ? null : SHARE_CHECK_DEFAULT_VALUE);
  };

  useEffect(() => {
    setSelected(isSelect ? SHARE_CHECK_DEFAULT_VALUE : null);
  }, [isSelect]);

  useEffect(() => {
    return () => {
      setSelected(null);
    };
  }, []);

  return { handleSeleting, selected, handleChecked, setIsSelect };
};

export default useShareSelectInfo;
