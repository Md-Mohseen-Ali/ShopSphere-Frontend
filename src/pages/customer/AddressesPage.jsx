
import {
  ArrowLeft,
  MapPin,
  Plus,
  X,
} from "lucide-react";

import {
  useEffect,
  useState,
} from "react";

import {
  Link,
} from "react-router-dom";

import {
  createAddress,
  getAddresses,
} from "../../api/addressApi";

import {
  getApiError,
} from "../../utils/getApiError";

import "./AddressesPage.css";


const EMPTY_FORM = {
  fullName: "",
  phoneNumber: "",
  addressLine1: "",
  addressLine2: "",
  city: "",
  state: "",
  postalCode: "",
  country: "",
};


function AddressesPage() {
  const [addresses, setAddresses] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const [formOpen, setFormOpen] =
    useState(false);

  const [form, setForm] =
    useState(EMPTY_FORM);

  const [submitting, setSubmitting] =
    useState(false);

  const [formError, setFormError] =
    useState("");

  const [message, setMessage] =
    useState("");


  /* =========================
     LOAD ADDRESSES
  ========================= */

  const loadAddresses =
    async () => {
      try {
        setLoading(true);
        setError("");

        const response =
          await getAddresses();

        const data =
          response.data;

        setAddresses(
          Array.isArray(data)
            ? data
            : []
        );
      } catch (error) {
        setAddresses([]);

        setError(
          getApiError(
            error,
            "Unable to load addresses"
          )
        );
      } finally {
        setLoading(false);
      }
    };


  useEffect(() => {
    loadAddresses();
  }, []);


  /* =========================
     INPUT
  ========================= */

  const handleChange = (
    event
  ) => {
    const {
      name,
      value,
    } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  };


  /* =========================
     CREATE ADDRESS
  ========================= */

  const handleSubmit =
    async (event) => {
      event.preventDefault();

      try {
        setSubmitting(true);

        setFormError("");
        setMessage("");

        const payload = {
          fullName:
            form.fullName.trim(),

          phoneNumber:
            form.phoneNumber.trim(),

          addressLine1:
            form.addressLine1.trim(),

          addressLine2:
            form.addressLine2.trim() ||
            null,

          city:
            form.city.trim(),

          state:
            form.state.trim(),

          postalCode:
            form.postalCode.trim(),

          country:
            form.country.trim(),
        };

        await createAddress(
          payload
        );

        setForm(EMPTY_FORM);

        setFormOpen(false);

        setMessage(
          "Address added successfully."
        );

        await loadAddresses();
      } catch (error) {
        setFormError(
          getApiError(
            error,
            "Unable to add address"
          )
        );
      } finally {
        setSubmitting(false);
      }
    };


  /* =========================
     LOADING
  ========================= */

  if (loading) {
    return (
      <main className="addresses-page">

        <div className="app-container addresses-state">

          <div className="catalog-loader" />

          <p>
            Loading addresses...
          </p>

        </div>

      </main>
    );
  }


  return (
    <main className="addresses-page">

      <section className="app-container">

        <Link
          className="addresses-back"
          to="/account"
        >
          <ArrowLeft size={17} />

          Back to account
        </Link>


        {/* HEADER */}

        <header className="addresses-header">

          <div>

            <span>
              DELIVERY DETAILS
            </span>

            <h1 className="display-font">
              Your addresses.
            </h1>

            <p>
              Keep your delivery
              information ready for
              checkout.
            </p>

          </div>


          <button
            type="button"
            className="add-address-button"
            onClick={() => {
              setFormOpen(
                (current) =>
                  !current
              );

              setFormError("");
              setMessage("");
            }}
          >
            {formOpen ? (
              <X size={17} />
            ) : (
              <Plus size={17} />
            )}

            {formOpen
              ? "Close"
              : "Add address"}
          </button>

        </header>


        {message && (
          <div className="addresses-success">
            {message}
          </div>
        )}


        {error && (
          <div className="addresses-error">
            {error}
          </div>
        )}


        {/* CREATE FORM */}

        {formOpen && (
          <section className="address-form-card">

            <div className="address-form-heading">

              <span>
                NEW ADDRESS
              </span>

              <h2 className="display-font">
                Where should we deliver?
              </h2>

            </div>


            <form
              onSubmit={
                handleSubmit
              }
            >

              <div className="address-form-grid">

                <label>
                  <span>
                    Full name
                  </span>

                  <input
                    type="text"
                    name="fullName"
                    value={
                      form.fullName
                    }
                    onChange={
                      handleChange
                    }
                    required
                  />
                </label>


                <label>
                  <span>
                    Phone
                  </span>

                  <input
  type="tel"
  name="phoneNumber"
  value={
    form.phoneNumber
  }
  onChange={
    handleChange
  }
  required
/>
                </label>


                <label className="address-field-wide">
                  <span>
                    Address line 1
                  </span>

                  <input
                    type="text"
                    name="addressLine1"
                    value={
                      form.addressLine1
                    }
                    onChange={
                      handleChange
                    }
                    required
                  />
                </label>


                <label className="address-field-wide">
                  <span>
                    Address line 2
                    <small>
                      Optional
                    </small>
                  </span>

                  <input
                    type="text"
                    name="addressLine2"
                    value={
                      form.addressLine2
                    }
                    onChange={
                      handleChange
                    }
                  />
                </label>


                <label>
                  <span>
                    City
                  </span>

                  <input
                    type="text"
                    name="city"
                    value={
                      form.city
                    }
                    onChange={
                      handleChange
                    }
                    required
                  />
                </label>


                <label>
                  <span>
                    State
                  </span>

                  <input
                    type="text"
                    name="state"
                    value={
                      form.state
                    }
                    onChange={
                      handleChange
                    }
                    required
                  />
                </label>


                <label>
                  <span>
                    Postal code
                  </span>

                  <input
                    type="text"
                    name="postalCode"
                    value={
                      form.postalCode
                    }
                    onChange={
                      handleChange
                    }
                    required
                  />
                </label>


                <label>
                  <span>
                    Country
                  </span>

                  <input
                    type="text"
                    name="country"
                    value={
                      form.country
                    }
                    onChange={
                      handleChange
                    }
                    required
                  />
                </label>

              </div>


              {formError && (
                <p className="address-form-error">
                  {formError}
                </p>
              )}


              <button
                type="submit"
                className="save-address-button"
                disabled={
                  submitting
                }
              >
                {submitting
                  ? "Saving..."
                  : "Save address"}
              </button>

            </form>

          </section>
        )}


        {/* ADDRESS LIST */}

        {!error &&
          addresses.length === 0 && (
            <section className="addresses-empty">

              <span className="addresses-empty-icon">
                <MapPin size={30} />
              </span>

              <span>
                SAVED ADDRESSES
              </span>

              <h2 className="display-font">
                No addresses yet.
              </h2>

              <p>
                Add a delivery address
                so it's ready when you
                place your next order.
              </p>

              {!formOpen && (
                <button
                  type="button"
                  onClick={() =>
                    setFormOpen(true)
                  }
                >
                  <Plus size={17} />

                  Add your first address
                </button>
              )}

            </section>
          )}


        {addresses.length > 0 && (
          <div className="addresses-grid">

            {addresses.map(
              (address) => (
                <article
                  className="address-card"
                  key={
                    address.addressId
                  }
                >

                  <span className="address-card-icon">
                    <MapPin
                      size={20}
                    />
                  </span>


                  <div>

                    <strong>
                      {address.fullName}
                    </strong>

                    <p>
                      {address.addressLine1}
                    </p>

                    {address.addressLine2 && (
                      <p>
                        {address.addressLine2}
                      </p>
                    )}

                    <p>
                      {address.city}
                      {", "}
                      {address.state}
                      {" "}
                      {address.postalCode}
                    </p>

                    <p>
                      {address.country}
                    </p>

                    <span className="address-phone">
                      {address.phoneNumber}
                    </span>

                  </div>

                </article>
              )
            )}

          </div>
        )}

      </section>

    </main>
  );
}

export default AddressesPage;