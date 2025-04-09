import ListTotal from "@/app/_components/common/listTotal";
import S from "./styles.module.scss";

interface Props {
  tab: string;
  page: number;
}
const UserDetailPage = ({ tab, page }: Props) => {
  return (
    <div className={S["wrap"]}>
      <ListTotal total={34} />
    </div>
  );
};

export default UserDetailPage;
