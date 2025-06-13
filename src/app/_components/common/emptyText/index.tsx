import S from "./styles.module.scss";

interface Props {
  text?: string;
}
const EmptyText = ({ text }: Props) => {
  return <p className={S["empty"]}>{text || "등록된 정보가 없습니다."}</p>;
};

export default EmptyText;
