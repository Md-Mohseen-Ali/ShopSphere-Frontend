import {
  useEffect,
  useState,
} from "react";

import {
  Heart,
  Menu,
  Search,
  ShoppingBag,
  UserRound,
  X,
} from "lucide-react";

import {
  Link,
  NavLink,
} from "react-router-dom";

import {
  useAuth,
} from "../../context/AuthContext";

import {
  useCart,
} from "../../context/CartContext";

import ShopSphereLogo from "../brand/ShopSphereLogo";

import "./StorefrontNavbar.css";


function StorefrontNavbar() {

  const {
    user,
    isAuthenticated,
  } = useAuth();


  const {
    cart,
    refreshCart,
  } = useCart();


  const [
    menuOpen,
    setMenuOpen,
  ] = useState(false);


  /* =========================
     RESTORE CUSTOMER CART
  ========================= */

  useEffect(() => {

    if (
      isAuthenticated &&
      user?.role === "CUSTOMER"
    ) {

      refreshCart().catch(() => {
        /*
         * Authentication/API handling
         * already handles failed requests.
         */
      });

    }

  }, [
    isAuthenticated,
    user?.role,
    refreshCart,
  ]);


  /* =========================
     CLOSE MOBILE MENU
  ========================= */

  const closeMenu = () => {
    setMenuOpen(false);
  };


  /* =========================
     ROLE-BASED ACCOUNT ROUTE
  ========================= */

  const accountPath =
    !isAuthenticated
      ? "/login"
      : user?.role === "ADMIN"
        ? "/admin"
        : "/account";


  /* =========================
     ACCOUNT LABEL
  ========================= */

  const accountLabel =
    !isAuthenticated
      ? "Sign in"
      : user?.role === "ADMIN"
        ? "Admin"
        : user?.fullName
            ?.split(" ")[0] ??
          "Account";


  return (
    <header className="storefront-header">

      <div className="app-container navbar-inner">


        {/* =========================
            BRAND
        ========================= */}

        <ShopSphereLogo />


        {/* =========================
            DESKTOP NAVIGATION
        ========================= */}

        <nav className="desktop-nav">

          <NavLink to="/">
            Discover
          </NavLink>


          <NavLink to="/products">
            Shop
          </NavLink>


          {isAuthenticated && user?.role === "CUSTOMER" && (
            <NavLink to="/recommendations">
              For You
            </NavLink>
          )}

        </nav>


        {/* =========================
            NAVBAR ACTIONS
        ========================= */}

        <div className="navbar-actions">


          {/* =========================
              SEARCH
          ========================= */}

          <Link
            className="nav-icon desktop-action"
            to="/products"
            aria-label="Search"
          >

            <Search size={20} />

          </Link>


          {/* =========================
              WISHLIST
          ========================= */}

          <Link
            className="nav-icon desktop-action"
            to="/wishlist"
            aria-label="Wishlist"
          >

            <Heart size={20} />

          </Link>


          {/* =========================
              CART
          ========================= */}

          <Link
            className="nav-icon"
            to="/cart"
            aria-label="Shopping cart"
          >

            <ShoppingBag size={20} />


            {isAuthenticated &&
              user?.role ===
                "CUSTOMER" &&
              cart.totalItems > 0 && (

                <span className="nav-count">

                  {cart.totalItems}

                </span>

              )}

          </Link>


          {/* =========================
              ACCOUNT
          ========================= */}

          <Link
            className="account-entry desktop-account"
            to={accountPath}
          >

            <span className="account-icon">

              <UserRound size={18} />

            </span>


            <span className="account-copy">

              <small>

                {!isAuthenticated
                  ? "Account"
                  : user?.role === "ADMIN"
                    ? "Console"
                    : "Welcome"}

              </small>


              <strong>

                {accountLabel}

              </strong>

            </span>

          </Link>


          {/* =========================
              MOBILE MENU BUTTON
          ========================= */}

          <button
            type="button"
            className="mobile-menu-button"
            aria-label={
              menuOpen
                ? "Close navigation"
                : "Open navigation"
            }
            aria-expanded={menuOpen}
            onClick={() =>
              setMenuOpen(
                (current) =>
                  !current
              )
            }
          >

            {menuOpen ? (

              <X size={22} />

            ) : (

              <Menu size={22} />

            )}

          </button>

        </div>

      </div>


      {/* =========================
          MOBILE NAVIGATION
      ========================= */}

      {menuOpen && (

        <div className="mobile-nav glass">

          <nav className="app-container">


            <NavLink
              to="/"
              onClick={closeMenu}
            >

              Discover

            </NavLink>


            <NavLink
              to="/products"
              onClick={closeMenu}
            >

              Shop

            </NavLink>


            {isAuthenticated && user?.role === "CUSTOMER" && (
              <NavLink
                to="/recommendations"
                onClick={closeMenu}
              >
                For You
              </NavLink>
            )}


            <NavLink
              to="/wishlist"
              onClick={closeMenu}
            >

              Wishlist

            </NavLink>


            <NavLink
              to="/cart"
              onClick={closeMenu}
            >

              Cart

              {isAuthenticated &&
                user?.role ===
                  "CUSTOMER" &&
                cart.totalItems > 0
                ? ` (${cart.totalItems})`
                : ""}

            </NavLink>


            <NavLink
              to={accountPath}
              onClick={closeMenu}
            >

              {!isAuthenticated
                ? "Sign In"
                : user?.role === "ADMIN"
                  ? "Admin Console"
                  : "My Account"}

            </NavLink>

          </nav>

        </div>

      )}

    </header>
  );
}


export default StorefrontNavbar;