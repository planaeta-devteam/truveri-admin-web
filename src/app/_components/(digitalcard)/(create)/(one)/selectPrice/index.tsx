import { DigitalCardFormType, PriceType } from "@/types/form";
import S from "./styles.module.scss";
import { TextInput } from "@/app/_components/common";

// const PRICE_TYPE: PriceType[] = ["KRW", "USD"];

// interface Props {
//   type: DigitalCardFormType["price"]["type"];
//   price: DigitalCardFormType["price"]["price"];
//   setPrice: (price: DigitalCardFormType["price"]) => void;
// }
// const SelectPrice = ({ type, price, setPrice }: Props) => {
//   return (
//     <div className={S["container"]}>
//       <div className={S["handler"]}>
//         {PRICE_TYPE.map((pt) => (
//           <button
//             key={pt}
//             type="button"
//             className={type === pt ? S["active"] : ""}
//             onClick={() => setPrice({ type: pt, price })}
//           >
//             {pt}
//           </button>
//         ))}
//       </div>
//       <TextInput
//         customClass={S["input"]}
//         value={String(price || "")}
//         onlyNumber
//         thousand
//         right
//         placeholder={`가격을 입력해 주세요.`}
//         onChange={(v) => setPrice({ type, price: v.length ? Number(v) : null })}
//         icon={type}
//       />
//     </div>
//   );
// };

// export default SelectPrice;
