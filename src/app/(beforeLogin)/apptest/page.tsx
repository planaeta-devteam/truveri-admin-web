import Link from "next/link";
import S from "./styles.module.scss";
const AppTest = () => {
  const appLink = "snaptagbaseapp://camera";
  return (
    <div className={S.wrap}>
      <Link href={appLink}>IOS</Link>
      <Link href="planeta://camera">AOS</Link>
    </div>
  );
};

export default AppTest;
