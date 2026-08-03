
import {
  Ban,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";

import {
  useEffect,
  useState,
} from "react";

import {
  blockCustomer,
  getCustomers,
  unblockCustomer,
} from "../../api/adminCustomerApi";

import {
  getApiError,
} from "../../utils/getApiError";

import "./AdminCustomersPage.css";


function AdminCustomersPage() {

  /* =========================
     STATE
  ========================= */

  const [
    customers,
    setCustomers,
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
    updatingUserId,
    setUpdatingUserId,
  ] = useState(null);


  /* =========================
     LOAD CUSTOMERS
  ========================= */

  const loadCustomers = async () => {

    try {

      setLoading(true);
      setError("");

      const response =
        await getCustomers();

      const data = response.data;

      setCustomers(
        Array.isArray(data)
          ? data
          : data?.content ?? []
      );

    } catch (error) {

      setCustomers([]);

      setError(
        getApiError(
          error,
          "Unable to load customers"
        )
      );

    } finally {

      setLoading(false);

    }
  };


  /* =========================
     INITIAL LOAD
  ========================= */

  useEffect(() => {

    loadCustomers();

  }, []);


  /* =========================
     BLOCK / UNBLOCK
  ========================= */

  const handleStatusChange = async (
    customer
  ) => {

    const isBlocked =
      customer.status === "BLOCKED";

    const actionLabel =
      isBlocked
        ? "Unblock"
        : "Block";

    const confirmed =
      window.confirm(
        `${actionLabel} "${customer.fullName}"?`
      );

    if (!confirmed) {
      return;
    }

    try {

      setUpdatingUserId(
        customer.userId
      );

      setError("");
      setMessage("");

      if (isBlocked) {

        await unblockCustomer(
          customer.userId
        );

      } else {

        await blockCustomer(
          customer.userId
        );

      }

      await loadCustomers();

      setMessage(
        isBlocked
          ? "Customer unblocked successfully."
          : "Customer blocked successfully."
      );

    } catch (error) {

      setError(
        getApiError(
          error,
          isBlocked
            ? "Unable to unblock customer"
            : "Unable to block customer"
        )
      );

    } finally {

      setUpdatingUserId(null);

    }
  };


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

    return date.toLocaleString(
      "en-IN"
    );
  };


  return (
    <section className="admin-customers-page">

      {/* =========================
          HEADER
      ========================= */}

      <header className="admin-customers-header">

        <div>

          <span>
            CUSTOMER MANAGEMENT
          </span>

          <h1>
            Customers
          </h1>

          <p>
            Review customer accounts and
            manage account access.
          </p>

        </div>


        <button
          type="button"
          className="admin-customers-refresh"
          onClick={loadCustomers}
          disabled={loading}
        >

          <RefreshCw
            size={16}
          />

          {loading
            ? "Loading..."
            : "Refresh"}

        </button>

      </header>


      {/* =========================
          MESSAGE
      ========================= */}

      {message && (

        <div className="admin-customers-success">

          {message}

        </div>

      )}


      {/* =========================
          ERROR
      ========================= */}

      {error && (

        <div className="admin-customers-error">

          {error}

        </div>

      )}


      {/* =========================
          CUSTOMER LIST
      ========================= */}

      {loading ? (

        <div className="admin-customers-empty">

          Loading customers...

        </div>

      ) : customers.length === 0 ? (

        <div className="admin-customers-empty">

          No customers available.

        </div>

      ) : (

        <div className="admin-customers-list">

          {customers.map(
            (customer) => {

              const isBlocked =
                customer.status ===
                "BLOCKED";

              const isUpdating =
                updatingUserId ===
                customer.userId;

              return (

                <article
                  key={
                    customer.userId
                  }
                  className="admin-customer-card"
                >

                  {/* =========================
                      CUSTOMER INFO
                  ========================= */}

                  <div className="admin-customer-info">

                    <div className="admin-customer-heading">

                      <div>

                        <span className="admin-customer-id">

                          CUSTOMER #
                          {customer.userId}

                        </span>

                        <h2>

                          {customer.fullName ||
                            "Unnamed customer"}

                        </h2>

                      </div>


                      <span
                        className={
                          `admin-customer-status ${
                            isBlocked
                              ? "customer-blocked"
                              : "customer-active"
                          }`
                        }
                      >

                        {customer.status ||
                          "UNKNOWN"}

                      </span>

                    </div>


                    {/* =========================
                        CUSTOMER DETAILS
                    ========================= */}

                    <div className="admin-customer-details">

                      <div>

                        <span>
                          Email
                        </span>

                        <strong>

                          {customer.email ||
                            "—"}

                        </strong>

                      </div>


                      <div>

                        <span>
                          Phone
                        </span>

                        <strong>

                          {customer.phoneNumber ||
                            "—"}

                        </strong>

                      </div>


                      <div>

                        <span>
                          Joined
                        </span>

                        <strong>

                          {formatDate(
                            customer.createdAt
                          )}

                        </strong>

                      </div>

                    </div>

                  </div>


                  {/* =========================
                      ACTION
                  ========================= */}

                  <div className="admin-customer-actions">

                    <button
                      type="button"
                      className={
                        isBlocked
                          ? "admin-customer-unblock"
                          : "admin-customer-block"
                      }
                      onClick={() =>
                        handleStatusChange(
                          customer
                        )
                      }
                      disabled={
                        isUpdating
                      }
                    >

                      {isBlocked ? (

                        <ShieldCheck
                          size={16}
                        />

                      ) : (

                        <Ban
                          size={16}
                        />

                      )}


                      {isUpdating
                        ? "Updating..."
                        : isBlocked
                          ? "Unblock"
                          : "Block"}

                    </button>

                  </div>

                </article>

              );
            }
          )}

        </div>

      )}

    </section>
  );
}


export default AdminCustomersPage;