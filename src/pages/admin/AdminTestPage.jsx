import {
  Boxes,
  KeyRound,
  RefreshCcw,
  ShoppingBag,
  Users,
} from "lucide-react";

import { Link } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";

import "./AdminTestPage.css";


function AdminTestPage() {
  const { user } = useAuth();

  const adminSections = [
    {
      title: "Catalog",
      description:
        "Create categories and manage products in the ShopSphere catalog.",
      path: "/admin/catalog",
      icon: Boxes,
    },
    {
      title: "Customers",
      description:
        "View customer accounts and manage their account status.",
      path: "/admin/customers",
      icon: Users,
    },
    {
      title: "Orders",
      description:
        "Review customer orders and manage order status.",
      path: "/admin/orders",
      icon: ShoppingBag,
    },
    {
      title: "Password resets",
      description:
        "Review pending customer password reset requests.",
      path: "/admin/password-resets",
      icon: KeyRound,
    },
    {
      title: "Reactivations",
      description:
        "Review requests to reactivate customer accounts.",
      path: "/admin/reactivations",
      icon: RefreshCcw,
    },
  ];

  return (
    <section className="admin-dashboard">

      <header className="admin-dashboard-header">
        <div>
          <span>ADMINISTRATION</span>

          <h1>
            Dashboard
          </h1>

          <p>
            Welcome back,{" "}
            <strong>
              {user?.fullName ??
                user?.email ??
                "Administrator"}
            </strong>
            . Manage ShopSphere from one place.
          </p>
        </div>
      </header>


      <div className="admin-dashboard-grid">

        {adminSections.map(
          ({
            title,
            description,
            path,
            icon: Icon,
          }) => (
            <Link
              key={path}
              to={path}
              className="admin-dashboard-card"
            >
              <span className="admin-dashboard-card-icon">
                <Icon size={22} />
              </span>

              <div>
                <h2>
                  {title}
                </h2>

                <p>
                  {description}
                </p>
              </div>

              <span className="admin-dashboard-open">
                Open →
              </span>
            </Link>
          )
        )}

      </div>

    </section>
  );
}

export default AdminTestPage;