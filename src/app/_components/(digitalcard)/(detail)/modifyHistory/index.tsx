import S from "./styles.module.scss";

const ModifyHistory = () => {
  return (
    <div className={S["container"]}>
      <ul>
        <li>
          <div>2025.12.12</div>
          <p>가격 수정</p>
        </li>
      </ul>
    </div>
  );
};

export default ModifyHistory;
