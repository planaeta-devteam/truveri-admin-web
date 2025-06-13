"use client";

import React, { useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import S from "./styles.module.scss";
import { useRouter } from "next/navigation";
import { setServerCookie } from "@/utils/serverCookie";
import LoginInput from "../common/loginInput";
import { MENU_LIST } from "@/constants/menu";
import { LoginGra1, LoginGra2, LoginLogoIcon } from "@icons/index";
import { UserLoginParamsType, userLogin } from "@/service/auth";
import Toast from "../../common/toast";
import { isAxiosError } from "axios";
import { extractErrorCode } from "@/utils/handler";

const ERROR_MSG = {
  loginId: "아이디를 확인해 주세요.",
  password: "비밀번호를 확인해 주세요.",
};

const LoginPage = () => {
  const [isLoding, setIsLoading] = useState(false);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<UserLoginParamsType>({
    mode: "onChange",
    defaultValues: {
      loginId: "",
      password: "",
    },
    shouldFocusError: true,
  });

  const idRegister = register("loginId", {
    required: { value: true, message: ERROR_MSG.loginId },
    validate: {
      pattern: (value) =>
        /^[a-zA-Z0-9_-]{4,20}$/.test(value) || ERROR_MSG.loginId,
    },
  });

  const passwordRegister = register("password", {
    required: ERROR_MSG.password,
    minLength: {
      value: 8,
      message: ERROR_MSG.password,
    },
    maxLength: {
      value: 16,
      message: ERROR_MSG.password,
    },
    validate: {
      pattern: (value) =>
        /^(?=.*[A-Za-z])(?=.*\d)(?=.*[$@!%*#?&])[A-Za-z\d$@!%*#?&]{8,16}$/.test(
          value
        ) || ERROR_MSG.password,
    },
  });

  const onSubmit: SubmitHandler<UserLoginParamsType> = async (data) => {
    setIsLoading(true);
    try {
      const auth = await userLogin(data);

      await setServerCookie("accessToken", auth.accessToken);
      await setServerCookie(
        "auth",
        JSON.stringify({ id: data.loginId, refreshToken: auth.refreshToken }),
        60 * 59 * 24 * 31
      );
      router.push(MENU_LIST[0].path);

      // setTimeout(() => {
      //   router.push(MENU_LIST[0].path);
      // }, 0);

      // Toast({
      //   title: "로그인 완료",
      //   timer: 1000,
      //   callBack: () => {
      //     setIsLoading(false);
      //     router.push(MENU_LIST[0].path);
      //   },
      // });
    } catch (err) {
      if (isAxiosError(err)) {
        const msg = err.response?.data.message;
        const errorCode = extractErrorCode(msg);

        if (errorCode === "ID") {
          setError("loginId", {
            message: ERROR_MSG.loginId,
          });
        }

        if (errorCode === "PASSWORD") {
          setError("password", {
            message: ERROR_MSG.password,
          });
        }
      }
      setIsLoading(false);
    }
  };

  return (
    <div className={S["login"]}>
      <div className={S["logo"]}>
        <LoginLogoIcon height={228} />
      </div>
      <form onSubmit={handleSubmit(onSubmit)} className={S["form"]}>
        <LoginGra1 className={S["gra1"]} />
        <LoginGra2 className={S["gra2"]} />
        <div className={S["form-wrap"]}>
          <div className={S["input-wrap"]}>
            <LoginInput
              {...idRegister}
              option={"id"}
              placeholder="아이디를 입력해 주세요."
              error={!!errors.loginId}
              errorMessage={errors.loginId?.message}
            />
            <LoginInput
              {...passwordRegister}
              option={"password"}
              placeholder="비밀번호를 입력해 주세요."
              error={!!errors.password}
              errorMessage={errors.password?.message}
            />
          </div>

          <button className={S["submit"]} type="submit" disabled={isLoding}>
            로그인
          </button>
        </div>
      </form>
    </div>
  );
};

export default LoginPage;
