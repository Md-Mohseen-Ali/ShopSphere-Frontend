
import {
  CheckCircle2,
  PackageCheck,
  RefreshCw,
  Truck,
} from "lucide-react";

import {
  useEffect,
  useState,
} from "react";

import {
  getAdminOrders,
  updateOrderStatus,
} from "../../api/adminOrderApi";

import {
  getApiError,
} from "../../utils/getApiError";

import "./AdminOrdersPage.css";


const NEXT_STATUS = {
  PLACED: "CONFIRMED",
  CONFIRMED: "SHIPPED",
  SHIPPED: "DELIVERED",
};


const STATUS_LABEL = {
  PLACED: "Placed",
  CONFIRMED: "Confirmed",
  SHIPPED: "Shipped",
  DELIVERED: "Delivered",
  CANCELLED: "Cancelled",
};


function AdminOrdersPage() {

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

  const [
    message,
    setMessage,
  ] = useState("");

  const [
    updatingOrderId,
    setUpdatingOrderId,
  ] = useState(null);


  const loadOrders = async () => {

    try {

      setLoading(true);
      setError("");

      const response =
        await getAdminOrders({
          page: 0,
          size: 50,
        });

      const data = response.data;

      setOrders(
        Array.isArray(data)
          ? data
          : data?.content ?? []
      );

    } catch (error) {

      setOrders([]);

      setError(
        getApiError(
          error,
          "Unable to load orders"
        )
      );

    } finally {

      setLoading(false);

    }
  };


  useEffect(() => {

    loadOrders();

  }, []);


  const handleAdvanceStatus = async (
    order
  ) => {

    const nextStatus =
      NEXT_STATUS[order.status];

    if (!nextStatus) {
      return;
    }

    try {

      setUpdatingOrderId(
        order.orderId
      );

      setError("");
      setMessage("");

      await updateOrderStatus(
        order.orderId,
        nextStatus
      );

      await loadOrders();

      setMessage(
        `Order #${order.orderId} updated to ` +
        `${STATUS_LABEL[nextStatus]}.`
      );

    } catch (error) {

      setError(
        getApiError(
          error,
          "Unable to update order status"
        )
      );

    } finally {

      setUpdatingOrderId(null);

    }
  };


  const formatMoney = (value) =>
    Number(value ?? 0)
      .toLocaleString(
        "en-IN",
        {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        }
      );


  const formatDate = (value) => {

    if (!value) {
      return "—";
    }

    return new Date(
      value
    ).toLocaleString("en-IN");
  };


  return (
    <section className="admin-orders-page">

      <header className="admin-orders-header">

        <div>

          <span>
            ORDER MANAGEMENT
          </span>

          <h1>
            Orders
          </h1>

          <p>
            Review ShopSphere orders and
            move them through fulfillment.
          </p>

        </div>


        <button
          type="button"
          className="admin-orders-refresh"
          onClick={loadOrders}
          disabled={loading}
        >
          <RefreshCw size={16} />

          {loading
            ? "Loading..."
            : "Refresh"}
        </button>

      </header>


      {message && (
        <div className="admin-orders-success">
          {message}
        </div>
      )}


      {error && (
        <div className="admin-orders-error">
          {error}
        </div>
      )}


      {loading ? (

        <div className="admin-orders-empty">
          Loading orders...
        </div>

      ) : orders.length === 0 ? (

        <div className="admin-orders-empty">
          No orders available.
        </div>

      ) : (

        <div className="admin-orders-list">

          {orders.map((order) => {

            const nextStatus =
              NEXT_STATUS[order.status];

            const updating =
              updatingOrderId ===
              order.orderId;

            return (
              <article
                key={order.orderId}
                className="admin-order-card"
              >

                <div className="admin-order-top">

                  <div>

                    <span className="admin-order-id">
                      ORDER #{order.orderId}
                    </span>

                    <h2>
                      ₹{formatMoney(
                        order.totalAmount
                      )}
                    </h2>

                    <p>
                      {formatDate(
                        order.createdAt
                      )}
                    </p>

                  </div>


                  <span
                    className={
                      `admin-order-status ` +
                      `status-${order.status?.toLowerCase()}`
                    }
                  >
                    {STATUS_LABEL[
                      order.status
                    ] ?? order.status}
                  </span>

                </div>


                <div className="admin-order-summary">

                  <div>
                    <span>
                      Total items
                    </span>

                    <strong>
                      {order.totalItems ?? 0}
                    </strong>
                  </div>


                  <div>
                    <span>
                      Status
                    </span>

                    <strong>
                      {STATUS_LABEL[
                        order.status
                      ] ?? order.status}
                    </strong>
                  </div>

                </div>


                <div className="admin-order-items">

                  <h3>
                    Items
                  </h3>


                  {order.items?.length ? (

                    order.items.map(
                      (item) => (

                        <div
                          key={
                            item.orderItemId
                          }
                          className="admin-order-item"
                        >

                          <div>

                            <strong>
                              {
                                item.productName
                              }
                            </strong>

                            <span>
                              Qty:{" "}
                              {item.quantity}
                              {" · "}
                              ₹
                              {formatMoney(
                                item.unitPrice
                              )}
                            </span>

                          </div>


                          <strong>
                            ₹
                            {formatMoney(
                              item.subtotal
                            )}
                          </strong>

                        </div>

                      )
                    )

                  ) : (

                    <p className="admin-order-muted">
                      No item information.
                    </p>

                  )}

                </div>


                <div className="admin-order-actions">

                  {nextStatus ? (

                    <button
                      type="button"
                      className="admin-order-advance-button"
                      onClick={() =>
                        handleAdvanceStatus(
                          order
                        )
                      }
                      disabled={updating}
                    >

                      {nextStatus ===
                      "CONFIRMED" ? (
                        <CheckCircle2
                          size={16}
                        />
                      ) : nextStatus ===
                      "SHIPPED" ? (
                        <Truck
                          size={16}
                        />
                      ) : (
                        <PackageCheck
                          size={16}
                        />
                      )}


                      {updating
                        ? "Updating..."
                        : `Mark ${STATUS_LABEL[nextStatus]}`}

                    </button>

                  ) : (

                    <span className="admin-order-terminal">

                      {order.status ===
                      "DELIVERED"
                        ? "Order completed"
                        : "No further action"}

                    </span>

                  )}

                </div>

              </article>
            );
          })}

        </div>

      )}

    </section>
  );
}


export default AdminOrdersPage;