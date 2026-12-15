import { Routes, Route } from "react-router";
import { Home } from "./components/pages/Home";
import { Login } from "./components/pages/Login";
import { Setting } from "./components/pages/Setting";
import { UserManagement } from "./components/pages/UserManagement";
import { Page404 } from "./components/pages/Page404";
import { HeaderLayout } from "./components/templates/HeaderLayout";

export default function App() {
  return (
    <>
      <Routes>
        <Route index element={<Login />} />
        <Route path="/home" element={<HeaderLayout />}>
          <Route index element={<Home />} />
          <Route path="setting" element={<Setting />} />
          <Route path="user_management" element={<UserManagement />} />
        </Route>
        <Route path="*" element={<Page404 />} />
      </Routes>
    </>
  );
}
