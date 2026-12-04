import {
  Navigate,
  Route,
  Routes,
} from "react-router-dom";

import LoginPage from "./pages/auth/LoginPage";
import RegisterPage from "./pages/auth/RegisterPage";
import HomePage from "./pages/customer/HomePage";
import ProductsPage from "./pages/customer/ProductsPage";
import ProductDetailsPage from "./pages/customer/ProductDetailsPage";
import CartPage from "./pages/customer/CartPage";
import CheckoutPage from "./pages/customer/CheckoutPage";
import PaymentPage from "./pages/customer/PaymentPage";
import AccountPage from "./pages/customer/AccountPage";
import OrderDetailsPage from "./pages/customer/OrderDetailsPage";
import WishlistPage from "./pages/customer/WishlistPage";
import RecommendationsPage from "./pages/customer/RecommendationsPage";
import AddressesPage from "./pages/customer/AddressesPage";

import StorefrontLayout from "./components/layout/StorefrontLayout";

import RoleRoute from "./routes/RoleRoute";

import AdminLayout from "./pages/admin/AdminLayout";
import AdminTestPage from "./pages/admin/AdminTestPage";
import AdminCatalogPage from "./pages/admin/AdminCatalogPage";
import AdminOrdersPage from "./pages/admin/AdminOrdersPage";
import AdminCustomersPage from "./pages/admin/AdminCustomersPage";
import AdminPasswordResetPage from "./pages/admin/AdminPasswordResetPage";
import AdminReactivationPage from "./pages/admin/AdminReactivationPage";


function App() {
  return (
    <Routes>

      {/* =========================
          STOREFRONT
      ========================= */}

      <Route
        element={<StorefrontLayout />}
      >

        {/* =========================
            PUBLIC
        ========================= */}

        <Route
          path="/"
          element={<HomePage />}
        />

        <Route
          path="/products"
          element={<ProductsPage />}
        />

        <Route
          path="/products/:productId"
          element={<ProductDetailsPage />}
        />

        {/* =========================
            CUSTOMER ONLY
        ========================= */}

        <Route
          element={
            <RoleRoute
              allowedRoles={[
                "CUSTOMER",
              ]}
            />
          }
        >

          <Route
            path="/account"
            element={<AccountPage />}
          />

          <Route
            path="/recommendations"
            element={<RecommendationsPage />}
          />

          <Route
            path="/addresses"
            element={<AddressesPage />}
          />

          <Route
            path="/wishlist"
            element={<WishlistPage />}
          />

          <Route
            path="/cart"
            element={<CartPage />}
          />

          <Route
            path="/checkout"
            element={<CheckoutPage />}
          />

          <Route
            path="/payment/:orderId"
            element={<PaymentPage />}
          />

          <Route
            path="/orders/:orderId"
            element={
              <OrderDetailsPage />
            }
          />

        </Route>

      </Route>


      {/* =========================
          AUTH
      ========================= */}

      <Route
        path="/login"
        element={<LoginPage />}
      />
      
      <Route
  path="/register"
  element={<RegisterPage />}
/>

      {/* =========================
          ADMIN ONLY
      ========================= */}

      <Route
        element={
          <RoleRoute
            allowedRoles={[
              "ADMIN",
            ]}
          />
        }
      >

        <Route
          path="/admin"
          element={<AdminLayout />}
        >

          <Route
            index
            element={<AdminTestPage />}
          />

          <Route
            path="catalog"
            element={
              <AdminCatalogPage />
            }
          />

          <Route
            path="orders"
            element={
              <AdminOrdersPage />
            }
          />

          <Route
            path="customers"
            element={
              <AdminCustomersPage />
            }
          />

          <Route
            path="password-resets"
            element={
              <AdminPasswordResetPage />
            }
          />

          <Route
            path="reactivations"
            element={
              <AdminReactivationPage />
            }
          />

        </Route>

      </Route>


      {/* =========================
          FALLBACK
      ========================= */}

      <Route
        path="*"
        element={
          <Navigate
            to="/"
            replace
          />
        }
      />

    </Routes>
  );
}


export default App;