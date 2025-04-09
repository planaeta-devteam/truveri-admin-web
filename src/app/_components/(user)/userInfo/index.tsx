import S from "./styles.module.scss";

interface InfoProps {
  label: string;
  value: string;
}

const Info = ({ label, value }: InfoProps) => {
  return (
    <div className={S["detail"]}>
      <span>{label}</span>
      <p>{value}</p>
    </div>
  );
};

interface Props {
  userId: number;
}

const UserInfo = ({ userId }: Props) => {
  return (
    <div className={S["info"]}>
      <h3 className={S["title"]}>회원 정보</h3>
      <div className={S["info-list"]}>
        <Info label="ID" value="example1234" />
        <Info label="실명" value="홍길동" />
        <Info label="생년월일" value="2000.10.10" />
        <Info label="성별" value="F" />
        <Info label="휴대폰번호" value="010-1234-5678" />
        <Info label="가입일자" value="2023.01.05" />
        <Info label="탈퇴회원" value="2024.07.15" />
      </div>
    </div>
  );
};

export default UserInfo;
