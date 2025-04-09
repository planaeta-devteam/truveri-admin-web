import Link from "next/link";
import DndList from "../dndList";
import BannerFilter from "../filter";

const BannerPage = () => {
  return (
    <div>
      <BannerFilter />
      <DndList />
    </div>
  );
};

export default BannerPage;
