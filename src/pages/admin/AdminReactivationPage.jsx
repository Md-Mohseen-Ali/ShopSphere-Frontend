
import {
  Check,
  RefreshCw,
  RotateCcw,
  X,
} from "lucide-react";

import {
  useEffect,
  useState,
} from "react";

import {
  approveReactivation,
  getReactivationRequests,
  rejectReactivation,
} from "../../api/adminReactivationApi";

import {
  getApiError,
} from "../../utils/getApiError";

import "./AdminReactivationPage.css";


function AdminReactivationPage() {

  const [
    requests,
    setRequests,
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
    processingId,
    setProcessingId,
  ] = useState(null);

  const [
    remarks,
    setRemarks,
  ] = useState({});


  /* =========================
     LOAD
  ========================= */

  const loadRequests = async () => {

    try {

      setLoading(true);
      setError("");

      const response =
        await getReactivationRequests({
          page: 0,
          size: 50,
        });

      const data = response.data;

      setRequests(
        Array.isArray(data)
          ? data
          : data?.content ?? []
      );

    } catch (error) {

      setRequests([]);

      setError(
        getApiError(
          error,
          "Unable to load reactivation requests"
        )
      );

    } finally {

      setLoading(false);

    }
  };


  useEffect(() => {

    loadRequests();

  }, []);


  /* =========================
     REMARK
  ========================= */

  const handleRemarkChange = (
    requestId,
    value
  ) => {

    setRemarks(
      (current) => ({
        ...current,
        [requestId]: value,
      })
    );
  };


  /* =========================
     APPROVE
  ========================= */

  const handleApprove = async (
    request
  ) => {

    const confirmed =
      window.confirm(
        `Approve reactivation for "${request.fullName}"?`
      );

    if (!confirmed) {
      return;
    }

    try {

      setProcessingId(
        request.requestId
      );

      setError("");
      setMessage("");

      await approveReactivation(
        request.requestId,
        remarks[
          request.requestId
        ]?.trim() ?? ""
      );

      await loadRequests();

      setMessage(
        "Account reactivation approved successfully."
      );

    } catch (error) {

      setError(
        getApiError(
          error,
          "Unable to approve reactivation request"
        )
      );

    } finally {

      setProcessingId(null);

    }
  };


  /* =========================
     REJECT
  ========================= */

  const handleReject = async (
    request
  ) => {

    const confirmed =
      window.confirm(
        `Reject reactivation for "${request.fullName}"?`
      );

    if (!confirmed) {
      return;
    }

    try {

      setProcessingId(
        request.requestId
      );

      setError("");
      setMessage("");

      await rejectReactivation(
        request.requestId,
        remarks[
          request.requestId
        ]?.trim() ?? ""
      );

      await loadRequests();

      setMessage(
        "Account reactivation request rejected successfully."
      );

    } catch (error) {

      setError(
        getApiError(
          error,
          "Unable to reject reactivation request"
        )
      );

    } finally {

      setProcessingId(null);

    }
  };


  /* =========================
     DATE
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
    <section className="admin-reactivation-page">

      {/* HEADER */}

      <header className="admin-reactivation-header">

        <div>

          <span>
            ACCOUNT MANAGEMENT
          </span>

          <h1>
            Reactivations
          </h1>

          <p>
            Review requests from customers
            who want their accounts
            reactivated.
          </p>

        </div>


        <button
          type="button"
          className="admin-reactivation-refresh"
          onClick={loadRequests}
          disabled={loading}
        >

          <RefreshCw size={16} />

          {loading
            ? "Loading..."
            : "Refresh"}

        </button>

      </header>


      {/* SUCCESS */}

      {message && (

        <div className="admin-reactivation-success">

          {message}

        </div>

      )}


      {/* ERROR */}

      {error && (

        <div className="admin-reactivation-error">

          {error}

        </div>

      )}


      {/* CONTENT */}

      {loading ? (

        <div className="admin-reactivation-empty">

          Loading reactivation requests...

        </div>

      ) : requests.length === 0 ? (

        <div className="admin-reactivation-empty">

          <RotateCcw size={28} />

          <strong>
            No pending requests
          </strong>

          <span>
            There are currently no account
            reactivation requests waiting
            for review.
          </span>

        </div>

      ) : (

        <div className="admin-reactivation-list">

          {requests.map(
            (request) => {

              const processing =
                processingId ===
                request.requestId;

              return (

                <article
                  key={
                    request.requestId
                  }
                  className="admin-reactivation-card"
                >

                  {/* TOP */}

                  <div className="admin-reactivation-top">

                    <div>

                      <span>
                        REQUEST #
                        {request.requestId}
                      </span>

                      <h2>

                        {request.fullName ||
                          "Unknown customer"}

                      </h2>

                    </div>


                    <span className="admin-reactivation-status">

                      {request.requestStatus}

                    </span>

                  </div>


                  {/* DETAILS */}

                  <div className="admin-reactivation-details">

                    <div>

                      <span>
                        User ID
                      </span>

                      <strong>
                        {request.userId}
                      </strong>

                    </div>


                    <div>

                      <span>
                        Email
                      </span>

                      <strong>

                        {request.email ||
                          "—"}

                      </strong>

                    </div>


                    <div>

                      <span>
                        Account status
                      </span>

                      <strong>

                        {request.accountStatus ||
                          "—"}

                      </strong>

                    </div>


                    <div>

                      <span>
                        Requested
                      </span>

                      <strong>

                        {formatDate(
                          request.requestedAt
                        )}

                      </strong>

                    </div>

                  </div>


                  {/* REASON */}

                  <div className="admin-reactivation-reason">

                    <span>
                      Customer reason
                    </span>

                    <p>

                      {request.reason ||
                        "No reason provided."}

                    </p>

                  </div>


                  {/* REMARK */}

                  <label className="admin-reactivation-remark">

                    <span>
                      Admin remark
                    </span>

                    <textarea
                      value={
                        remarks[
                          request.requestId
                        ] ?? ""
                      }
                      onChange={(event) =>
                        handleRemarkChange(
                          request.requestId,
                          event.target.value
                        )
                      }
                      maxLength={500}
                      rows={3}
                      placeholder="Optional remark..."
                      disabled={processing}
                    />

                    <small>

                      {
                        (
                          remarks[
                            request.requestId
                          ] ?? ""
                        ).length
                      }
                      /500

                    </small>

                  </label>


                  {/* ACTIONS */}

                  <div className="admin-reactivation-actions">

                    <button
                      type="button"
                      className="admin-reactivation-reject"
                      onClick={() =>
                        handleReject(
                          request
                        )
                      }
                      disabled={processing}
                    >

                      <X size={16} />

                      {processing
                        ? "Processing..."
                        : "Reject"}

                    </button>


                    <button
                      type="button"
                      className="admin-reactivation-approve"
                      onClick={() =>
                        handleApprove(
                          request
                        )
                      }
                      disabled={processing}
                    >

                      <Check size={16} />

                      {processing
                        ? "Processing..."
                        : "Approve"}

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


export default AdminReactivationPage;