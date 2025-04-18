import React, { useState, forwardRef } from "react";
import S from "./styles.module.scss";
import { EyeIcon, EyeOffIcon } from "@icons/index";

interface Props {
  option: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  error?: boolean;
  errorMessage?: string;
}

const LoginInput = forwardRef<HTMLInputElement, Props>(
  ({ option, onChange, placeholder, error, errorMessage, ...rest }, ref) => {
    const [isPasswordVisible, setPasswordVisible] = useState(false);

    const getInputType = () => {
      if (option === "password") {
        return isPasswordVisible ? "text" : "password";
      }
      return "text";
    };

    return (
      <div className={S["input-container"]}>
        <label>{option === "id" ? "관리자 ID" : "Password"}</label>
        <div className={`${S["input-wrapper"]} ${error ? S.error : ""}`}>
          <input
            ref={ref}
            className={`${S["input"]} ${error ? S["input-error"] : ""}`}
            type={getInputType()}
            placeholder={placeholder}
            onChange={onChange}
            autoComplete="new-password"
            {...rest}
          />

          {option === "password" && (
            <button
              type="button"
              className={`${S["toggle-visibility"]} ${error ? S.error : ""}`}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => setPasswordVisible((prev) => !prev)}
            >
              {isPasswordVisible ? <EyeIcon /> : <EyeOffIcon />}
            </button>
          )}
        </div>
        {error && <p className={S["errorMessage"]}>{errorMessage}</p>}
      </div>
    );
  }
);

LoginInput.displayName = "LoginInput";
export default LoginInput;
