
import { Link } from "react-router-dom";

import "./ShopSphereLogo.css";

function ShopSphereLogo({
  compact = false,
  to = "/",
}) {
  return (
    <Link
      className="brand-logo"
      to={to}
      aria-label="ShopSphere AI home"
    >
      <span className="brand-symbol">
        <span className="brand-symbol-core" />
        <span className="brand-symbol-orbit" />
      </span>

      {!compact && (
        <span className="brand-wordmark">
          ShopSphere
          <span>AI</span>
        </span>
      )}
    </Link>
  );
}

export default ShopSphereLogo;