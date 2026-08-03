import {
  ArrowRight,
  Box,
  CalendarDays,
  LogOut,
  MapPin,
  Package,
  ReceiptText,
  ShoppingBag,
  UserRound,
} from "lucide-react";

import {
  useEffect,
  useState,
} from "react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import {
  getMyOrders,
} from "../../api/orderApi";

import {
  useAuth,
} from "../../context/AuthContext";

import {
  getApiError,
} from "../../utils/getApiError";

import "./AccountPage.css";


function AccountPage() {

  const navigate = useNavigate();

  const {
    user,
    logout,
  } = useAuth();


  const [
    orders,
    setOrders,
  ] = useState([]);

  const [
    loading,
    setLoading,
  ] = useState(true);

  const [
    error,
    setError,
  ] = useState("");


  /* =========================
     LOAD CUSTOMER ORDERS
  ========================= */

  useEffect(() => {

    const loadOrders = async () => {

      try {

        setLoading(true);
        setError("");

        const response =
          await getMyOrders();

        const data =
          Array.isArray(response.data)
            ? response.data
            : response.data?.content ??
              [];

        setOrders(data);

      } catch (error) {

        setError(
          getApiError(
            error,
            "Unable to load your orders"
          )
        );

      } finally {

        setLoading(false);

      }
    };


    loadOrders();

  }, []);


  /* =========================
     LOGOUT
  ========================= */

  const handleLogout = async () => {

    await logout();

    navigate(
      "/login",
      {
        replace: true,
      }
    );
  };


  /* =========================
     FORMAT MONEY
  ========================= */

  const formatMoney = (value) =>
    Number(
      value ?? 0
    ).toLocaleString(
      "en-IN",
      {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }
    );


  /* =========================
     FORMAT DATE
  ========================= */

  const formatDate = (value) => {

    if (!value) {
      return "—";
    }

    const date =
      new Date(value);

    if (
      Number.isNaN(
        date.getTime()
      )
    ) {
      return value;
    }

    return date.toLocaleDateString(
      "en-IN",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }
    );
  };


  /* =========================
     STATUS CLASS
  ========================= */

  const getStatusClass = (
    status
  ) =>
    String(
      status ?? ""
    )
      .toLowerCase()
      .replaceAll(
        "_",
        "-"
      );


  return (
    <main className="account-page">

      <section className="app-container">


        {/* =========================
            PROFILE HERO
        ========================= */}

        <section className="account-hero">

          <div
            className="account-hero-glow"
          />


          <div className="account-profile">

            <div className="account-avatar">

              <UserRound
                size={30}
              />

            </div>


            <div>

              <span className="account-eyebrow">
                MY SHOPSPHERE
              </span>

              <h1 className="display-font">

                {user?.fullName ??
                  "Your account"}

              </h1>

              <p>
                {user?.email}
              </p>

            </div>

          </div>


          <button
            type="button"
            className="account-logout"
            onClick={handleLogout}
          >

            <LogOut
              size={17}
            />

            Sign out

          </button>

        </section>


        {/* =========================
            ACCOUNT OVERVIEW
        ========================= */}

        <section className="account-overview">


          {/* TOTAL ORDERS */}

          <article className="account-stat-card">

            <span className="account-stat-icon">

              <ShoppingBag
                size={20}
              />

            </span>

            <div>

              <span>
                TOTAL ORDERS
              </span>

              <strong>
                {orders.length}
              </strong>

            </div>

          </article>


          {/* ACCOUNT */}

          <article className="account-stat-card">

            <span className="account-stat-icon">

              <Package
                size={20}
              />

            </span>

            <div>

              <span>
                ACCOUNT
              </span>

              <strong>
                Customer
              </strong>

            </div>

          </article>


          {/* SHOPPING */}

          <article className="account-stat-card">

            <span className="account-stat-icon">

              <ReceiptText
                size={20}
              />

            </span>

            <div>

              <span>
                SHOPPING
              </span>

              <strong>
                ShopSphere
              </strong>

            </div>

          </article>


          {/* ADDRESSES */}

          <Link
            to="/addresses"
            className="account-stat-card account-stat-link"
          >

            <span className="account-stat-icon">

              <MapPin
                size={20}
              />

            </span>

            <div>

              <span>
                DELIVERY
              </span>

              <strong>
                Manage addresses
              </strong>

            </div>


            <ArrowRight
              size={17}
              className="account-stat-arrow"
            />

          </Link>

        </section>


        {/* =========================
            ORDERS
        ========================= */}

        <section className="orders-section">

          <header className="orders-header">

            <div>

              <span>
                ORDER HISTORY
              </span>

              <h2 className="display-font">
                Your orders.
              </h2>

              <p>
                Track everything you've
                ordered from ShopSphere.
              </p>

            </div>


            <Link
              to="/products"
              className="orders-shop-link"
            >

              Continue shopping

              <ArrowRight
                size={17}
              />

            </Link>

          </header>


          {/* =========================
              LOADING
          ========================= */}

          {loading && (

            <div className="orders-state">

              <div className="catalog-loader" />

              <p>
                Loading your orders...
              </p>

            </div>

          )}


          {/* =========================
              ERROR
          ========================= */}

          {!loading &&
            error && (

              <div className="orders-state orders-error">

                <Package
                  size={30}
                />

                <h3>
                  Couldn't load your
                  orders
                </h3>

                <p>
                  {error}
                </p>

              </div>

            )}


          {/* =========================
              EMPTY
          ========================= */}

          {!loading &&
            !error &&
            orders.length === 0 && (

              <div className="orders-empty">

                <span className="orders-empty-icon">

                  <Box
                    size={30}
                  />

                </span>

                <h3 className="display-font">
                  Nothing here yet.
                </h3>

                <p>
                  Once you place an
                  order, you'll find it
                  here.
                </p>

                <Link
                  to="/products"
                  className="orders-empty-button"
                >

                  Explore products

                  <ArrowRight
                    size={17}
                  />

                </Link>

              </div>

            )}


          {/* =========================
              ORDER LIST
          ========================= */}

          {!loading &&
            !error &&
            orders.length > 0 && (

              <div className="orders-list">

                {orders.map(
                  (order) => (

                    <article
                      className="order-card"
                      key={
                        order.orderId
                      }
                    >


                      {/* ORDER TOP */}

                      <div className="order-card-top">

                        <div className="order-number">

                          <span>
                            ORDER
                          </span>

                          <strong>
                            #
                            {
                              order.orderId
                            }
                          </strong>

                        </div>


                        <span
                          className={`order-status ${getStatusClass(
                            order.status
                          )}`}
                        >

                          {order.status ??
                            "UNKNOWN"}

                        </span>

                      </div>


                      {/* ORDER CONTENT */}

                      <div className="order-card-content">

                        <div className="order-meta">


                          {/* DATE */}

                          <div>

                            <CalendarDays
                              size={16}
                            />

                            <span>

                              {formatDate(
                                order.createdAt
                              )}

                            </span>

                          </div>


                          {/* ITEM COUNT */}

                          <div>

                            <ShoppingBag
                              size={16}
                            />

                            <span>

                              {order.totalItems ??
                                order.items
                                  ?.length ??
                                0}{" "}

                              {(
                                order.totalItems ??
                                order.items
                                  ?.length ??
                                0
                              ) === 1
                                ? "item"
                                : "items"}

                            </span>

                          </div>

                        </div>


                        {/* =========================
                            ITEM PREVIEW
                        ========================= */}

                        {order.items
                          ?.length > 0 && (

                          <div className="order-products">

                            {order.items
                              .slice(
                                0,
                                3
                              )
                              .map(
                                (
                                  item,
                                  index
                                ) => (

                                  <span
                                    key={
                                      item.orderItemId ??
                                      `${order.orderId}-${item.productId}-${index}`
                                    }
                                    className="order-product-chip"
                                  >

                                    {item.productName ??
                                      `Product ${item.productId}`}

                                  </span>

                                )
                              )}


                            {order.items
                              .length >
                              3 && (

                              <span className="order-more-products">

                                +
                                {order
                                  .items
                                  .length -
                                  3}{" "}
                                more

                              </span>

                            )}

                          </div>

                        )}

                      </div>


                      {/* ORDER BOTTOM */}

                      <div className="order-card-bottom">

                        <div className="order-total">

                          <span>
                            ORDER TOTAL
                          </span>

                          <strong>

                            ₹
                            {formatMoney(
                              order.totalAmount
                            )}

                          </strong>

                        </div>


                        <Link
                          to={`/orders/${order.orderId}`}
                          className="order-view-button"
                        >

                          View order

                          <ArrowRight
                            size={16}
                          />

                        </Link>

                      </div>

                    </article>

                  )
                )}

              </div>

            )}

        </section>

      </section>

    </main>
  );
}


export default AccountPage;