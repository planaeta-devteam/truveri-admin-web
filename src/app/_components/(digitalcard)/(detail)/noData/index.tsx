import S from "./styles.module.scss";

const NoData = ({ txt }: { txt: string }) => {
  return <div className={S["containter"]}>{txt}</div>;
};

export default NoData;
