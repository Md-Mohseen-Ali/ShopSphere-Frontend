
import { Outlet } from "react-router-dom";

import StorefrontNavbar from "./StorefrontNavbar";

import "./StorefrontLayout.css";

function StorefrontLayout() {
  return (
    <div className="storefront-layout">
      <div
        className="storefront-ambient"
        aria-hidden="true"
      />

      <StorefrontNavbar />

      <div className="storefront-content">
        <Outlet />
      </div>
    </div>
  );
}

export default StorefrontLayout;