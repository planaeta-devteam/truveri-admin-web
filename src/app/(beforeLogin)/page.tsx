import { Suspense } from "react";
import CheckError from "../_components/(login)/checkError";
import LoginPage from "../_components/(login)/pages";

const Login = () => {
  return (
    <>
      <Suspense fallback={null}>
        <CheckError />
      </Suspense>
      <LoginPage />
    </>
  );
};

export default Login;
