
import {
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  LoaderCircle,
  RotateCcw,
  ShieldCheck,
  XCircle,
} from "lucide-react";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import {
  Link,
  useLocation,
  useParams,
} from "react-router-dom";

import {
  getPaymentsForOrder,
  processPayment,
  simulatePayment,
} from "../../api/paymentApi";

import {
  getApiError,
} from "../../utils/getApiError";

import "./PaymentPage.css";

function PaymentPage() {
  const { orderId } = useParams();

  const location = useLocation();

  const orderFromCheckout =
    location.state?.order ?? null;

  const [payment, setPayment] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  const [processing, setProcessing] =
    useState(false);

  const [error, setError] =
    useState("");

  /*
   * React StrictMode can execute effects
   * twice during development.
   *
   * This ref prevents this component
   * instance from creating two payment
   * attempts accidentally.
   */
  const initializingRef =
    useRef(false);

  const numericOrderId =
    Number(orderId);

  const formatMoney = (value) =>
    Number(value ?? 0).toLocaleString(
      "en-IN",
      {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }
    );

  /*
   * Find an existing usable payment before
   * creating another payment attempt.
   *
   * This is important when the customer
   * refreshes /payment/{orderId}.
   */
  const initializePayment =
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

        /*
         * First ask backend whether this
         * order already has payments.
         */
        const paymentsResponse =
          await getPaymentsForOrder(
            numericOrderId
          );

        const payments =
          Array.isArray(
            paymentsResponse.data
          )
            ? paymentsResponse.data
            : [];

        /*
         * If payment already succeeded,
         * show that result.
         */
        const successfulPayment =
          payments.find(
            (item) =>
              item.status ===
              "SUCCESS"
          );

        if (successfulPayment) {
          setPayment(
            successfulPayment
          );

          return;
        }

        /*
         * If there is already a PENDING
         * attempt, reuse it instead of
         * creating another one.
         */
        const pendingPayment =
          payments.find(
            (item) =>
              item.status ===
              "PENDING"
          );

        if (pendingPayment) {
          setPayment(
            pendingPayment
          );

          return;
        }

        /*
         * No SUCCESS/PENDING attempt exists.
         * Create a new PENDING payment.
         */
        const response =
          await processPayment(
            numericOrderId
          );

        setPayment(
          response.data
        );
      } catch (error) {
        setError(
          getApiError(
            error,
            "Unable to initialize payment"
          )
        );
      } finally {
        setLoading(false);
      }
    }, [numericOrderId]);

  useEffect(() => {
    if (initializingRef.current) {
      return;
    }

    initializingRef.current = true;

    initializePayment();
  }, [initializePayment]);

  /*
   * Simulate SUCCESS or FAILED.
   *
   * Your backend intentionally exposes
   * this endpoint because ShopSphere is
   * currently using simulated payments.
   */
  const handleSimulation = async (
    outcome
  ) => {
    if (
      !payment?.paymentId ||
      payment.status !== "PENDING" ||
      processing
    ) {
      return;
    }

    try {
      setProcessing(true);
      setError("");

      const response =
        await simulatePayment(
          payment.paymentId,
          outcome
        );

      setPayment(
        response.data
      );
    } catch (error) {
      setError(
        getApiError(
          error,
          "Unable to process payment"
        )
      );
    } finally {
      setProcessing(false);
    }
  };

  /*
   * FAILED attempts cannot be changed by
   * the backend because simulatePayment()
   * only accepts a PENDING payment.
   *
   * Retrying therefore creates/retrieves
   * the next payment attempt.
   */
  const handleRetry = async () => {
    try {
      setProcessing(true);
      setError("");

      const response =
        await processPayment(
          numericOrderId
        );

      setPayment(
        response.data
      );
    } catch (error) {
      setError(
        getApiError(
          error,
          "Unable to retry payment"
        )
      );
    } finally {
      setProcessing(false);
    }
  };

  if (loading) {
    return (
      <main className="payment-page">
        <div className="app-container payment-state">
          <LoaderCircle
            className="payment-spinner"
            size={30}
          />

          <p>
            Preparing secure payment...
          </p>
        </div>
      </main>
    );
  }

  if (error && !payment) {
    return (
      <main className="payment-page">
        <section className="app-container payment-state">

          <XCircle size={38} />

          <h1 className="display-font">
            Payment unavailable.
          </h1>

          <p>
            {error}
          </p>

          <Link
            to="/account"
            className="payment-secondary-link"
          >
            View my account
          </Link>

        </section>
      </main>
    );
  }

  const status =
    payment?.status;

  return (
    <main className="payment-page">
      <section className="app-container">

        <Link
          to="/account"
          className="payment-back"
        >
          <ArrowLeft size={17} />

          My account
        </Link>

        <header className="payment-header">
          <span>
            SHOPSPHERE PAYMENT
          </span>

          <h1 className="display-font">
            Complete payment.
          </h1>

          <p>
            Your order has been created.
            Complete the simulated payment
            below.
          </p>
        </header>

        {error && (
          <div className="payment-error">
            {error}
          </div>
        )}

        <div className="payment-layout">

          <section className="payment-card">

            <div className="payment-card-heading">

              <span className="payment-card-icon">
                <CreditCard size={22} />
              </span>

              <div>
                <span>
                  PAYMENT FOR
                </span>

                <h2>
                  Order #{orderId}
                </h2>
              </div>

            </div>

            <div className="payment-details">

              <div>
                <span>
                  Transaction
                </span>

                <strong>
                  {payment
                    ?.transactionReference ??
                    "—"}
                </strong>
              </div>

              <div>
                <span>
                  Amount
                </span>

                <strong>
                  ₹
                  {formatMoney(
                    payment?.amount ??
                      orderFromCheckout
                        ?.totalAmount
                  )}
                </strong>
              </div>

              <div>
                <span>
                  Status
                </span>

                <strong
                  className={`payment-status ${
                    status
                      ?.toLowerCase() ??
                    ""
                  }`}
                >
                  {status ?? "UNKNOWN"}
                </strong>
              </div>

            </div>


            {/* PENDING */}

            {status === "PENDING" && (
              <div className="payment-actions">

                <div className="payment-simulation-note">
                  <ShieldCheck
                    size={18}
                  />

                  <p>
                    Payment gateway simulation:
                    choose an outcome to test
                    the ShopSphere payment
                    workflow.
                  </p>
                </div>

                <button
                  type="button"
                  className="payment-success-button"
                  disabled={processing}
                  onClick={() =>
                    handleSimulation(
                      "SUCCESS"
                    )
                  }
                >
                  <CheckCircle2
                    size={18}
                  />

                  {processing
                    ? "Processing..."
                    : "Simulate successful payment"}
                </button>

                <button
                  type="button"
                  className="payment-fail-button"
                  disabled={processing}
                  onClick={() =>
                    handleSimulation(
                      "FAILED"
                    )
                  }
                >
                  <XCircle
                    size={18}
                  />

                  Simulate failed payment
                </button>

              </div>
            )}


            {/* SUCCESS */}

            {status === "SUCCESS" && (
              <div className="payment-result success">

                <CheckCircle2
                  size={42}
                />

                <h2 className="display-font">
                  Payment successful.
                </h2>

                <p>
                  Your payment has been
                  completed successfully for
                  order #{orderId}.
                </p>

                <Link
                  to="/account"
                  className="payment-result-button"
                >
                  View my orders
                </Link>

              </div>
            )}


            {/* FAILED */}

            {status === "FAILED" && (
              <div className="payment-result failed">

                <XCircle
                  size={42}
                />

                <h2 className="display-font">
                  Payment failed.
                </h2>

                <p>
                  This payment attempt failed.
                  Your order still exists, so
                  you can create another
                  payment attempt.
                </p>

                <button
                  type="button"
                  className="payment-retry-button"
                  disabled={processing}
                  onClick={handleRetry}
                >
                  <RotateCcw
                    size={17}
                  />

                  {processing
                    ? "Preparing..."
                    : "Retry payment"}
                </button>

              </div>
            )}

          </section>


          {/* ORDER SIDE PANEL */}

          <aside className="payment-summary">

            <span className="summary-eyebrow">
              ORDER
            </span>

            <h2 className="display-font">
              #{orderId}
            </h2>

            <div className="payment-summary-row">
              <span>
                Payment status
              </span>

              <strong>
                {status ?? "—"}
              </strong>
            </div>

            <div className="summary-divider" />

            <div className="payment-summary-row">
              <span>
                Amount
              </span>

              <strong>
                ₹
                {formatMoney(
                  payment?.amount ??
                    orderFromCheckout
                      ?.totalAmount
                )}
              </strong>
            </div>

            <p className="payment-summary-note">
              ShopSphere is currently using
              payment simulation instead of
              an external payment gateway.
            </p>

          </aside>

        </div>
      </section>
    </main>
  );
}

export default PaymentPage;