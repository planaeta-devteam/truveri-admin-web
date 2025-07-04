import S from "./styles.module.scss";
import { TextInput, Toast } from "@/app/_components/common";
import { ArtSizeType } from "@/types/form";
import { Controller, useFormContext } from "react-hook-form";

interface Props {
  size: ArtSizeType;
  error?: boolean;
  setSize: (key: string, value: string) => void;
}
const SelectSize = () => {
  const { getValues } = useFormContext();
  const type = getValues().sizeType;

  return (
    <div className={S["container"]}>
      <div className={S["input"]}>
        {type === "WH" && (
          <>
            <div className={S["input-wrap"]}>
              <Controller
                name="size.sizeWidth"
                rules={{
                  validate: (value) => {
                    const sizeType = getValues().sizeType;
                    if (sizeType === "WH" && !value)
                      return "가로 사이즈는 필수입니다.";

                    return true;
                  },
                }}
                render={({ field, fieldState }) => {
                  return (
                    <TextInput
                      {...field}
                      className={S["input-item"]}
                      onlyNumber
                      onKeyDown={(e) => {
                        if (e.key === ".") {
                          Toast({ title: "소수점은 생략해 주시기 바랍니다." });
                          e.preventDefault();
                        }
                      }}
                      error={
                        fieldState.error?.message
                          ? "가로 사이즈는 필수입니다."
                          : ""
                      }
                      placeholder="가로"
                    />
                  );
                }}
              />
              cm
            </div>
            <div>x</div>
            <div className={S["input-wrap"]}>
              <Controller
                name="size.sizeHeight"
                rules={{
                  validate: (value) => {
                    const sizeType = getValues().sizeType;
                    if (sizeType === "WH" && !value)
                      return "세로 사이즈는 필수입니다.";

                    return true;
                  },
                }}
                render={({ field, fieldState }) => {
                  return (
                    <TextInput
                      {...field}
                      className={S["input-item"]}
                      onlyNumber
                      onKeyDown={(e) => {
                        if (e.key === ".") {
                          Toast({ title: "소수점은 생략해 주시기 바랍니다." });
                          e.preventDefault();
                        }
                      }}
                      error={
                        fieldState.error?.message
                          ? "세로 사이즈는 필수입니다."
                          : ""
                      }
                      placeholder="세로"
                    />
                  );
                }}
              />
              cm
            </div>
          </>
        )}
        {type === "WHD" && (
          <>
            <div className={S["input-wrap"]}>
              <Controller
                name="size.sizeWidth"
                rules={{
                  validate: (value) => {
                    const sizeType = getValues().sizeType;
                    if (sizeType === "WHD" && !value)
                      return "가로 사이즈는 필수입니다.";

                    return true;
                  },
                }}
                render={({ field, fieldState }) => {
                  return (
                    <TextInput
                      {...field}
                      className={S["input-item"]}
                      onlyNumber
                      onKeyDown={(e) => {
                        if (e.key === ".") {
                          Toast({ title: "소수점은 생략해 주시기 바랍니다." });
                          e.preventDefault();
                        }
                      }}
                      error={
                        fieldState.error?.message
                          ? "가로 사이즈는 필수입니다."
                          : ""
                      }
                      placeholder="가로"
                    />
                  );
                }}
              />
              cm
            </div>
            <div>x</div>
            <div className={S["input-wrap"]}>
              <Controller
                name="size.sizeHeight"
                rules={{
                  validate: (value) => {
                    const sizeType = getValues().sizeType;
                    if (sizeType === "WHD" && !value)
                      return "세로 사이즈는 필수입니다.";

                    return true;
                  },
                }}
                render={({ field, fieldState }) => {
                  return (
                    <TextInput
                      {...field}
                      className={S["input-item"]}
                      onlyNumber
                      onKeyDown={(e) => {
                        if (e.key === ".") {
                          Toast({ title: "소수점은 생략해 주시기 바랍니다." });
                          e.preventDefault();
                        }
                      }}
                      error={
                        fieldState.error?.message
                          ? "세로 사이즈는 필수입니다."
                          : ""
                      }
                      placeholder="세로"
                    />
                  );
                }}
              />
              cm
            </div>
            <div>x</div>
            <div className={S["input-wrap"]}>
              <Controller
                name="size.sizeDepth"
                rules={{
                  validate: (value) => {
                    const sizeType = getValues().sizeType;
                    if (sizeType === "WHD" && !value)
                      return "높이 사이즈는 필수입니다.";

                    return true;
                  },
                }}
                render={({ field, fieldState }) => {
                  return (
                    <TextInput
                      {...field}
                      className={S["input-item"]}
                      onlyNumber
                      onKeyDown={(e) => {
                        if (e.key === ".") {
                          Toast({ title: "소수점은 생략해 주시기 바랍니다." });
                          e.preventDefault();
                        }
                      }}
                      error={
                        fieldState.error?.message
                          ? "높이 사이즈는 필수입니다."
                          : ""
                      }
                      placeholder="높이"
                    />
                  );
                }}
              />
              cm
            </div>
          </>
        )}
        {type === "ETC" && (
          <Controller
            name="size.sizeEtc"
            rules={{
              validate: (value) => {
                const sizeType = getValues().sizeType;
                if (sizeType === "ETC" && !value) return "사이즈는 필수입니다.";

                return true;
              },
            }}
            render={({ field, fieldState }) => {
              return (
                <TextInput
                  {...field}
                  className={S["input-item"]}
                  error={
                    fieldState.error?.message ? "가로 사이즈는 필수입니다." : ""
                  }
                  placeholder="직접입력"
                />
              );
            }}
          />
        )}
      </div>
    </div>
  );
};

export default SelectSize;
