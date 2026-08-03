
import {
  Boxes,
  LayoutDashboard,
  LogOut,
  Package,
  RefreshCcw,
  ShoppingBag,
  Users,
} from "lucide-react";

import {
  NavLink,
  Outlet,
  useNavigate,
} from "react-router-dom";

import { useAuth } from "../../context/AuthContext";

import "./AdminLayout.css";


function AdminLayout() {
  const navigate = useNavigate();

  const {
    user,
    logout,
  } = useAuth();


  const handleLogout = async () => {
    await logout();

    navigate("/login", {
      replace: true,
    });
  };


  return (
    <div className="admin-shell">

      {/* SIDEBAR */}

      <aside className="admin-sidebar">

        <div className="admin-brand">
          <span className="admin-brand-mark">
            S
          </span>

          <div>
            <strong>
              ShopSphere
            </strong>

            <span>
              ADMIN CONSOLE
            </span>
          </div>
        </div>


        <nav className="admin-navigation">

          <NavLink
            to="/admin"
            end
            className={({ isActive }) =>
              isActive
                ? "admin-nav-link active"
                : "admin-nav-link"
            }
          >
            <LayoutDashboard size={18} />

            Dashboard
          </NavLink>


          <NavLink
            to="/admin/catalog"
            className={({ isActive }) =>
              isActive
                ? "admin-nav-link active"
                : "admin-nav-link"
            }
          >
            <Boxes size={18} />

            Catalog
          </NavLink>


          <NavLink
            to="/admin/customers"
            className={({ isActive }) =>
              isActive
                ? "admin-nav-link active"
                : "admin-nav-link"
            }
          >
            <Users size={18} />

            Customers
          </NavLink>


          <NavLink
            to="/admin/orders"
            className={({ isActive }) =>
              isActive
                ? "admin-nav-link active"
                : "admin-nav-link"
            }
          >
            <ShoppingBag size={18} />

            Orders
          </NavLink>


          <NavLink
            to="/admin/password-resets"
            className={({ isActive }) =>
              isActive
                ? "admin-nav-link active"
                : "admin-nav-link"
            }
          >
            <Package size={18} />

            Password resets
          </NavLink>


          <NavLink
            to="/admin/reactivations"
            className={({ isActive }) =>
              isActive
                ? "admin-nav-link active"
                : "admin-nav-link"
            }
          >
            <RefreshCcw size={18} />

            Reactivations
          </NavLink>

        </nav>


        {/* ADMIN PROFILE */}

        <div className="admin-sidebar-footer">

          <div className="admin-user">

            <span className="admin-avatar">
              {(
                user?.fullName ??
                user?.email ??
                "A"
              )
                .charAt(0)
                .toUpperCase()}
            </span>

            <div>
              <strong>
                {user?.fullName ??
                  "Administrator"}
              </strong>

              <span>
                {user?.email}
              </span>
            </div>

          </div>


          <button
            type="button"
            className="admin-logout"
            onClick={handleLogout}
          >
            <LogOut size={17} />

            Logout
          </button>

        </div>

      </aside>


      {/* PAGE CONTENT */}

      <main className="admin-content">
        <Outlet />
      </main>

    </div>
  );
}

export default AdminLayout;