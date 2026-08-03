
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  CreditCard,
  MapPin,
  Package,
  ShoppingBag,
  XCircle,
} from "lucide-react";

import {
  useCallback,
  useEffect,
  useState,
} from "react";

import {
  Link,
  useParams,
} from "react-router-dom";

import {
  cancelOrder,
  getOrderById,
} from "../../api/orderApi";

import {
  getApiError,
} from "../../utils/getApiError";

import "./OrderDetailsPage.css";

function OrderDetailsPage() {
  const { orderId } = useParams();

  const [order, setOrder] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const [cancelling, setCancelling] =
    useState(false);

  const [cancelError, setCancelError] =
    useState("");

  const numericOrderId =
    Number(orderId);

  const loadOrder =
    useCallback(async () => {
      if (
        !Number.isFinite(
          numericOrderId
        )
      ) {
        setError(
          "Invalid order ID."
        );

        setLoading(false);

        return;
      }

      try {
        setLoading(true);
        setError("");

        const response =
          await getOrderById(
            numericOrderId
          );

        setOrder(response.data);
      } catch (error) {
        setOrder(null);

        setError(
          getApiError(
            error,
            "Unable to load order"
          )
        );
      } finally {
        setLoading(false);
      }
    }, [numericOrderId]);

  useEffect(() => {
    loadOrder();
  }, [loadOrder]);

  const handleCancelOrder =
    async () => {
      if (
        !order ||
        cancelling
      ) {
        return;
      }

      const confirmed =
        window.confirm(
          `Cancel order #${order.orderId}?`
        );

      if (!confirmed) {
        return;
      }

      try {
        setCancelling(true);
        setCancelError("");

        const response =
          await cancelOrder(
            order.orderId
          );

        /*
         * If backend returns the updated
         * order, use it immediately.
         *
         * Otherwise reload the order.
         */
        if (
          response.data &&
          response.data.orderId
        ) {
          setOrder(
            response.data
          );
        } else {
          await loadOrder();
        }
      } catch (error) {
        setCancelError(
          getApiError(
            error,
            "Unable to cancel order"
          )
        );
      } finally {
        setCancelling(false);
      }
    };

  const formatMoney = (value) =>
    Number(value ?? 0).toLocaleString(
      "en-IN",
      {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }
    );

  const formatDateTime = (
    value
  ) => {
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

    return date.toLocaleString(
      "en-IN",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }
    );
  };

  const getStatusClass = (
    status
  ) =>
    String(status ?? "")
      .toLowerCase()
      .replaceAll("_", "-");

  if (loading) {
    return (
      <main className="order-details-page">
        <div className="app-container order-details-state">

          <div className="catalog-loader" />

          <p>
            Loading order...
          </p>

        </div>
      </main>
    );
  }

  if (error || !order) {
    return (
      <main className="order-details-page">

        <section className="app-container order-details-state">

          <Package size={38} />

          <h1 className="display-font">
            Order unavailable.
          </h1>

          <p>
            {error ||
              "This order could not be found."}
          </p>

          <Link
            to="/account"
            className="order-details-back-button"
          >
            <ArrowLeft size={17} />

            Back to orders
          </Link>

        </section>

      </main>
    );
  }

  const status =
    order.status ?? "UNKNOWN";

  const paymentStatus =
    order.paymentStatus ??
    "UNKNOWN";

  /*
   * Keep this conservative.
   *
   * Backend remains the authority and may
   * reject cancellation depending on the
   * current order state.
   */
 const canCancel =
  status === "PLACED" &&
  paymentStatus !== "SUCCESS";

  const shipping =
    order.shippingAddress ??
    order.shippingAddressSnapshot ??
    null;

  return (
    <main className="order-details-page">

      <section className="app-container">

        <Link
          to="/account"
          className="order-details-back"
        >
          <ArrowLeft size={17} />

          Back to my orders
        </Link>


        {/* HERO */}

        <header className="order-details-header">

          <div>

            <span className="order-details-eyebrow">
              ORDER DETAILS
            </span>

            <h1 className="display-font">
              Order #{order.orderId}
            </h1>

            <p>
              Review your items,
              delivery information and
              payment status.
            </p>

          </div>

          <span
            className={`order-details-status ${getStatusClass(
              status
            )}`}
          >
            {status}
          </span>

        </header>


        {cancelError && (
          <div className="order-details-error">
            {cancelError}
          </div>
        )}


        {/* OVERVIEW */}

        <section className="order-overview-grid">

          <article className="order-overview-card">

            <span className="order-overview-icon">
              <CalendarDays
                size={19}
              />
            </span>

            <div>
              <span>
                ORDERED
              </span>

              <strong>
                {formatDateTime(
                  order.createdAt
                )}
              </strong>
            </div>

          </article>


          <article className="order-overview-card">

            <span className="order-overview-icon">
              <ShoppingBag
                size={19}
              />
            </span>

            <div>
              <span>
                ITEMS
              </span>

              <strong>
                {order.totalItems ??
                  order.items?.length ??
                  0}
              </strong>
            </div>

          </article>


          <article className="order-overview-card">

            <span className="order-overview-icon">
              <CreditCard
                size={19}
              />
            </span>

            <div>
              <span>
                PAYMENT
              </span>

              <strong
                className={`order-payment-status ${getStatusClass(
                  paymentStatus
                )}`}
              >
                {paymentStatus}
              </strong>
            </div>

          </article>

        </section>


        <div className="order-details-layout">

          <div className="order-details-main">


            {/* ITEMS */}

            <section className="order-details-panel">

              <div className="order-panel-heading">

                <span className="order-panel-icon">
                  <Package size={20} />
                </span>

                <div>
                  <h2>
                    Items
                  </h2>

                  <p>
                    Products included in
                    this order.
                  </p>
                </div>

              </div>


              <div className="order-detail-items">

                {order.items?.map(
                  (item, index) => (
                    <article
                      className="order-detail-item"
                      key={
                        item.orderItemId ??
                        `${item.productId}-${index}`
                      }
                    >

                      <div className="order-detail-product">

                        <div className="order-detail-product-image">

                          {item.imageUrl ? (
                            <img
                              src={
                                item.imageUrl
                              }
                              alt={
                                item.productName
                              }
                            />
                          ) : (
                            <span>
                              {item.productName
                                ?.charAt(0)
                                ?.toUpperCase() ??
                                "S"}
                            </span>
                          )}

                        </div>

                        <div className="order-detail-product-info">

                          {item.productId ? (
                            <Link
                              to={`/products/${item.productId}`}
                            >
                              <h3>
                                {item.productName ??
                                  `Product ${item.productId}`}
                              </h3>
                            </Link>
                          ) : (
                            <h3>
                              {item.productName ??
                                "Product"}
                            </h3>
                          )}

                          <span>
                            Quantity{" "}
                            {item.quantity}
                          </span>

                          <p>
                            ₹
                            {formatMoney(
                              item.unitPrice
                            )}{" "}
                            each
                          </p>

                        </div>

                      </div>

                      <strong className="order-detail-item-total">
                        ₹
                        {formatMoney(
                          item.subtotal ??
                            Number(
                              item.unitPrice ??
                                0
                            ) *
                              Number(
                                item.quantity ??
                                  0
                              )
                        )}
                      </strong>

                    </article>
                  )
                )}

              </div>

            </section>


            {/* SHIPPING */}

            <section className="order-details-panel">

              <div className="order-panel-heading">

                <span className="order-panel-icon">
                  <MapPin size={20} />
                </span>

                <div>
                  <h2>
                    Shipping
                  </h2>

                  <p>
                    Delivery address
                    captured for this
                    order.
                  </p>
                </div>

              </div>

              {shipping ? (
                <div className="order-shipping-address">

                  <strong>
                    {shipping.fullName}
                  </strong>

                  <p>
                    {
                      shipping.addressLine1
                    }
                  </p>

                  {shipping.addressLine2 && (
                    <p>
                      {
                        shipping.addressLine2
                      }
                    </p>
                  )}

                  <p>
                    {shipping.city},{" "}
                    {shipping.state}{" "}
                    {shipping.postalCode}
                  </p>

                  <p>
                    {shipping.country}
                  </p>

                  {shipping.phoneNumber && (
                    <span>
                      {
                        shipping.phoneNumber
                      }
                    </span>
                  )}

                </div>
              ) : (
                <p className="order-shipping-unavailable">
                  Shipping information
                  isn't available in this
                  response.
                </p>
              )}

            </section>

          </div>


          {/* SUMMARY */}

          <aside className="order-detail-summary">

            <span className="summary-eyebrow">
              SUMMARY
            </span>

            <h2 className="display-font">
              Order total
            </h2>


            <div className="order-summary-row">
              <span>
                Items
              </span>

              <strong>
                {order.totalItems ??
                  order.items?.length ??
                  0}
              </strong>
            </div>


            <div className="summary-divider" />


            <div className="order-summary-total">
              <span>
                Total
              </span>

              <strong>
                ₹
                {formatMoney(
                  order.totalAmount
                )}
              </strong>
            </div>


            <div className="order-summary-payment">

              {paymentStatus ===
              "SUCCESS" ? (
                <CheckCircle2
                  size={18}
                />
              ) : (
                <CreditCard
                  size={18}
                />
              )}

              <div>
                <span>
                  PAYMENT STATUS
                </span>

                <strong>
                  {paymentStatus}
                </strong>
              </div>

            </div>


            {paymentStatus !==
              "SUCCESS" &&
              status !==
                "CANCELLED" &&
              status !==
                "CANCELED" && (
                <Link
                  to={`/payment/${order.orderId}`}
                  className="order-payment-button"
                >
                  Complete payment
                </Link>
              )}


            {canCancel && (
              <button
                type="button"
                className="order-cancel-button"
                disabled={cancelling}
                onClick={
                  handleCancelOrder
                }
              >
                <XCircle size={17} />

                {cancelling
                  ? "Cancelling..."
                  : "Cancel order"}
              </button>
            )}

          </aside>

        </div>

      </section>

    </main>
  );
}

export default OrderDetailsPage;