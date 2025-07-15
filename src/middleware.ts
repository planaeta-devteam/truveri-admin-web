import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { MENU_LIST } from "./constants/menu";

export async function middleware(request: NextRequest) {
  const auth = cookies().get("auth")?.value;
  const path = request.nextUrl.pathname;

  if (!!auth) {
    // 홈에서 auth가 있을 때에는 자동로그인처럼
    if (path === "/") {
      const url = request.nextUrl.clone();
      const firstMenu = MENU_LIST[0].path;
      url.pathname = firstMenu;

      return NextResponse.redirect(url);
    }
  } else {
    /* auth관련 에러 시 모달 띄워주기 위해
    if (path !== "/") {
      const url = request.nextUrl.clone();
      url.pathname = "/";
      url.search = "";
      return NextResponse.redirect(url);
    }
    */
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|assets|public|api).*)"],
};
