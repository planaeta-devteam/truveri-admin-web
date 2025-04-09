"use client";
import React, { useState, useEffect } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import axios from "axios";
import S from "./styles.module.scss";
import { useRouter } from "next/navigation";
import { setServerCookie } from "@/utils/serverCookie";
import Button from "../../common/button";
import CheckBox from "../../common/checkBox";
import { Modal } from "../../common/modal";
import LoginInput from "../common/loginInput";
import { MENU_LIST } from "@/constants/menu";

export interface Login {
  email: string;
  password: string;
}

const LoginPage = ({ hasAuth }: { hasAuth: boolean }) => {
  const router = useRouter();
  const [isSaveEmail, setIsSaveEmail] = useState<boolean>(false);
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<Login>({
    mode: "onChange",
    defaultValues: {
      email: "",
      password: "",
    },
    shouldFocusError: true,
  });

  const emailRegister = register("email", {
    required: { value: true, message: "ID를 확인해 주세요." },
    pattern: {
      value: /\S+@\S+\.\S+/,
      message: "ID를 확인해 주세요.",
    },
  });

  const passwordRegister = register("password", {
    required: "비밀번호를 입력해 주세요.",
    minLength: {
      value: 8,
      message: "password를 확인해 주세요.",
    },
    maxLength: {
      value: 16,
      message: "password를 확인해 주세요.",
    },
    validate: {
      pattern: (value) =>
        /^[a-zA-Z0-9!@#$%^&*]+$/.test(value) || "password를 확인해 주세요.",
    },
  });

  const onSubmit: SubmitHandler<Login> = async (data) => {
    const { email, password } = data;
    try {
      // const response = await axios({
      //   url: `${process.env.NEXT_PUBLIC_KIFFO_KIOSK_ADMIN_SERVER_URL}/v1/auth/login`,
      //   method: "POST",
      //   headers: {
      //     "Content-Type": "application/json",
      //   },
      //   data: JSON.stringify({
      //     email,
      //     password,
      //   }),
      // });

      // if (response.status === 200) {
      //   const json = JSON.stringify(response.data);
      //   await setServerCookie("auth", JSON.stringify(response.data));
      //   await setServerCookie("type", JSON.parse(json).type || "");
      if (isSaveEmail) {
        localStorage?.setItem("savedEmail", data.email);
      } else {
        localStorage?.removeItem("savedEmail");
      }
      await setServerCookie("auth", JSON.stringify({ email }));

      router.push(MENU_LIST[0].path);
      // }
    } catch {
      Modal.alert({ title: "계정을 확인해 주세요." });
    }
  };

  const handleSaveEmail = (e: React.ChangeEvent<HTMLInputElement>) => {
    setIsSaveEmail(e.target.checked);
  };

  useEffect(() => {
    const savedEmail = localStorage.getItem("savedEmail");
    if (savedEmail) {
      setValue("email", savedEmail);
      setIsSaveEmail(true);
    }
  }, [hasAuth, setValue]);

  return (
    <div className={S["login"]}>
      <div className={S["logo"]}>로고자리</div>
      <form onSubmit={handleSubmit(onSubmit)} className={S["form"]}>
        <LoginInput
          {...emailRegister}
          option={"email"}
          placeholder="ID를 입력해 주세요."
          error={!!errors.email}
          errorMessage={errors.email?.message}
        />
        <LoginInput
          {...passwordRegister}
          option={"password"}
          placeholder="password를 입력해 주세요."
          error={!!errors.password}
          errorMessage={errors.password?.message}
        />
        <CheckBox
          checked={isSaveEmail}
          onChange={handleSaveEmail}
          label="이메일 기억하기"
        />

        <Button text="로그인" size="L" submit customClass={S["form-submit"]} />
      </form>
    </div>
  );
};

export default LoginPage;
