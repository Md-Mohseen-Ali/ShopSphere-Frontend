
import {
  Check,
  KeyRound,
  RefreshCw,
  X,
} from "lucide-react";

import {
  useEffect,
  useState,
} from "react";

import {
  approvePasswordReset,
  getPasswordResetRequests,
  rejectPasswordReset,
} from "../../api/adminPasswordResetApi";

import {
  getApiError,
} from "../../utils/getApiError";

import "./AdminPasswordResetPage.css";


function AdminPasswordResetPage() {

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
     LOAD REQUESTS
  ========================= */

  const loadRequests = async () => {

    try {

      setLoading(true);
      setError("");

      const response =
        await getPasswordResetRequests({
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
          "Unable to load password reset requests"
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
    resetId,
    value
  ) => {

    setRemarks(
      (current) => ({
        ...current,
        [resetId]: value,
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
        `Approve password reset request for "${request.fullName}"?`
      );

    if (!confirmed) {
      return;
    }

    try {

      setProcessingId(
        request.resetId
      );

      setError("");
      setMessage("");

      await approvePasswordReset(
        request.resetId,
        remarks[request.resetId]?.trim() ?? ""
      );

      await loadRequests();

      setMessage(
        "Password reset request approved successfully."
      );

    } catch (error) {

      setError(
        getApiError(
          error,
          "Unable to approve password reset request"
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
        `Reject password reset request for "${request.fullName}"?`
      );

    if (!confirmed) {
      return;
    }

    try {

      setProcessingId(
        request.resetId
      );

      setError("");
      setMessage("");

      await rejectPasswordReset(
        request.resetId,
        remarks[request.resetId]?.trim() ?? ""
      );

      await loadRequests();

      setMessage(
        "Password reset request rejected successfully."
      );

    } catch (error) {

      setError(
        getApiError(
          error,
          "Unable to reject password reset request"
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
    <section className="admin-reset-page">

      {/* HEADER */}

      <header className="admin-reset-header">

        <div>

          <span>
            SECURITY MANAGEMENT
          </span>

          <h1>
            Password resets
          </h1>

          <p>
            Review pending customer
            password reset requests.
          </p>

        </div>


        <button
          type="button"
          className="admin-reset-refresh"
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

        <div className="admin-reset-success">
          {message}
        </div>

      )}


      {/* ERROR */}

      {error && (

        <div className="admin-reset-error">
          {error}
        </div>

      )}


      {/* CONTENT */}

      {loading ? (

        <div className="admin-reset-empty">
          Loading password reset requests...
        </div>

      ) : requests.length === 0 ? (

        <div className="admin-reset-empty">

          <KeyRound size={28} />

          <strong>
            No pending requests
          </strong>

          <span>
            There are currently no password
            reset requests waiting for review.
          </span>

        </div>

      ) : (

        <div className="admin-reset-list">

          {requests.map(
            (request) => {

              const processing =
                processingId ===
                request.resetId;

              return (

                <article
                  key={
                    request.resetId
                  }
                  className="admin-reset-card"
                >

                  <div className="admin-reset-top">

                    <div>

                      <span>
                        RESET REQUEST #
                        {request.resetId}
                      </span>

                      <h2>
                        {request.fullName ||
                          "Unknown customer"}
                      </h2>

                    </div>


                    <span className="admin-reset-status">
                      {request.status}
                    </span>

                  </div>


                  <div className="admin-reset-details">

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
                        {request.email || "—"}
                      </strong>

                    </div>


                    <div>

                      <span>
                        Phone
                      </span>

                      <strong>
                        {request.phoneNumber ||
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


                  <label className="admin-reset-remark">

                    <span>
                      Admin remark
                    </span>

                    <textarea
                      value={
                        remarks[
                          request.resetId
                        ] ?? ""
                      }
                      onChange={(event) =>
                        handleRemarkChange(
                          request.resetId,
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
                            request.resetId
                          ] ?? ""
                        ).length
                      }
                      /500
                    </small>

                  </label>


                  <div className="admin-reset-actions">

                    <button
                      type="button"
                      className="admin-reset-reject"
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
                      className="admin-reset-approve"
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


export default AdminPasswordResetPage;