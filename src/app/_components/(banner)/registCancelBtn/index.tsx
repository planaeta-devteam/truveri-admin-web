import { useHasBannerChanges } from "@/hooks/useHasBannerChanges";
import { BannerFormType } from "@/types/form";
import { Control } from "react-hook-form";
import { Modal } from "../../common/modal";
import { useRouter } from "next/navigation";
import Button from "../../common/button";

const RegistCancelBtn = ({ control }: { control: Control<BannerFormType> }) => {
  const router = useRouter();
  const hasChanges = useHasBannerChanges(control);

  const handleCancel = () => {
    if (hasChanges) {
      Modal.confirm({
        title: "작성을 취소합니다.",
        content: "현재까지 작성된 내용은 삭제됩니다.",
        onConfirm: () => {
          router.back();
        },
      });
    } else {
      router.back();
    }
  };
  return (
    <Button
      type="LINE"
      width="120px"
      onClick={(e) => {
        e.preventDefault();
        handleCancel();
      }}
      text="취소"
    />
  );
};

export default RegistCancelBtn;
