import S from "./styles.module.scss";
import ScanTable from "../../scanTable";
import CardTable from "../../cardTable";
import RequestTable from "../../requestTable";

interface Props {
  tab: string;
}
const UserDetailPage = ({ tab }: Props) => {
  return (
    <div className={S["wrap"]}>
      {tab === "SCAN" ? (
        <ScanTable />
      ) : tab === "CREATED_CARDS" ? (
        <CardTable />
      ) : (
        <RequestTable />
      )}
    </div>
  );
};

export default UserDetailPage;
