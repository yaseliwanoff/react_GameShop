import { Outlet } from "react-router";

const ProtectedRole = (requiredRole) => {
  return <Outlet />
}

export default ProtectedRole;
