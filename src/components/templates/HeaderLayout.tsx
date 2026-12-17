import { memo } from "react";
import { Header } from "../organisms/layout/Header02";
import { Outlet } from "react-router";

export const HeaderLayout = memo(() => {
  return (
    <>
      <Header />
      <Outlet />
    </>
  );
});
