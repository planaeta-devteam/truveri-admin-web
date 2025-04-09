import { formatNumber } from "@/utils/format";
import S from "./styles.module.scss";

interface Props {
  total: number;
}
const ListTotal = ({ total }: Props) => {
  return (
    <p className={S["total"]}>
      총 <span>{formatNumber(total)}</span>건
    </p>
  );
};

export default ListTotal;
