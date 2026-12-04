import {
  ArrowLeft,
  ArrowRight,
  Check,
  MapPin,
  Plus,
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
  createAddress,
  getAddresses,
} from "../../api/addressApi";

import {
  getCheckoutSummary,
} from "../../api/checkoutApi";

import {
  placeOrder,
} from "../../api/orderApi";

import {
  getApiError,
} from "../../utils/getApiError";

import {
  useCart,
} from "../../context/CartContext";

import "./CheckoutPage.css";

const EMPTY_ADDRESS = {
  fullName: "",
  phoneNumber: "",
  addressLine1: "",
  addressLine2: "",
  city: "",
  state: "",
  postalCode: "",
  country: "India",
};

function CheckoutPage() {
  const navigate = useNavigate();

  const {
    refreshCart,
  } = useCart();

  const [addresses, setAddresses] =
    useState([]);

  const [
    selectedAddressId,
    setSelectedAddressId,
  ] = useState(null);

  const [summary, setSummary] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  const [
    summaryLoading,
    setSummaryLoading,
  ] = useState(false);

  const [
    savingAddress,
    setSavingAddress,
  ] = useState(false);

  const [
    placingOrder,
    setPlacingOrder,
  ] = useState(false);

  const [error, setError] =
    useState("");

  const [
    addressError,
    setAddressError,
  ] = useState("");

  const [
    orderError,
    setOrderError,
  ] = useState("");

  const [
    showAddressForm,
    setShowAddressForm,
  ] = useState(false);

  const [
    addressForm,
    setAddressForm,
  ] = useState(EMPTY_ADDRESS);

  /*
   * Load saved shipping addresses.
   */
  useEffect(() => {
    const loadAddresses = async () => {
      try {
        setLoading(true);
        setError("");

        const response =
          await getAddresses();

        const data =
          Array.isArray(response.data)
            ? response.data
            : [];

        setAddresses(data);

        if (data.length > 0) {
          setSelectedAddressId(
            data[0].addressId
          );
        } else {
          setShowAddressForm(true);
        }
      } catch (error) {
        setError(
          getApiError(
            error,
            "Unable to load shipping addresses"
          )
        );
      } finally {
        setLoading(false);
      }
    };

    loadAddresses();
  }, []);

  /*
   * Reload checkout summary whenever
   * shipping address changes.
   */
  useEffect(() => {
    if (!selectedAddressId) {
      setSummary(null);
      return;
    }

    const loadSummary = async () => {
      try {
        setSummaryLoading(true);

        setError("");
        setOrderError("");

        const response =
          await getCheckoutSummary(
            selectedAddressId
          );

        setSummary(response.data);
      } catch (error) {
        setSummary(null);

        setError(
          getApiError(
            error,
            "Unable to prepare checkout"
          )
        );
      } finally {
        setSummaryLoading(false);
      }
    };

    loadSummary();
  }, [selectedAddressId]);

  const handleAddressChange = (
    event
  ) => {
    const {
      name,
      value,
    } = event.target;

    setAddressForm(
      (current) => ({
        ...current,
        [name]: value,
      })
    );
  };

  /*
   * Create a new address and immediately
   * make it the selected checkout address.
   */
  const handleCreateAddress = async (
    event
  ) => {
    event.preventDefault();

    try {
      setSavingAddress(true);

      setAddressError("");
      setOrderError("");

      const response =
        await createAddress(
          addressForm
        );

      const createdAddress =
        response.data;

      setAddresses(
        (current) => [
          ...current,
          createdAddress,
        ]
      );

      setSelectedAddressId(
        createdAddress.addressId
      );

      setAddressForm(
        EMPTY_ADDRESS
      );

      setShowAddressForm(false);
    } catch (error) {
      setAddressError(
        getApiError(
          error,
          "Unable to save shipping address"
        )
      );
    } finally {
      setSavingAddress(false);
    }
  };

  /*
   * Create the actual backend order.
   *
   * Backend clears the purchased cart after
   * successful order creation, so CartContext
   * is refreshed immediately afterward.
   */
  const handlePlaceOrder = async () => {
    if (
      !selectedAddressId ||
      !summary ||
      placingOrder
    ) {
      return;
    }

    try {
      setPlacingOrder(true);

      setOrderError("");
      setError("");

      const response =
        await placeOrder(
          selectedAddressId
        );

      const createdOrder =
        response.data;

      if (!createdOrder?.orderId) {
        throw new Error(
          "Order was created but no order ID was returned."
        );
      }

      /*
       * Backend has now cleared the cart.
       * Synchronize the navbar/cart state.
       */
      try {
        await refreshCart();
      } catch (refreshError) {
        // The order already exists. A cart refresh failure must not
        // prevent the customer from reaching its payment page.
        console.error("Order was placed, but cart refresh failed:", refreshError);
      }

      /*
       * Continue to payment for this exact
       * order.
       */
      navigate(
        `/payment/${createdOrder.orderId}`,
        {
          state: {
            order: createdOrder,
          },
        }
      );
    } catch (error) {
      setOrderError(
        getApiError(
          error,
          "Unable to place your order"
        )
      );
    } finally {
      setPlacingOrder(false);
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

  if (loading) {
    return (
      <main className="checkout-page">
        <div className="app-container checkout-state">
          <div className="catalog-loader" />

          <p>
            Preparing checkout...
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="checkout-page">
      <section className="app-container">

        <Link
          to="/cart"
          className="checkout-back"
        >
          <ArrowLeft size={17} />

          Back to cart
        </Link>

        <header className="checkout-header">
          <span>
            SECURE CHECKOUT
          </span>

          <h1 className="display-font">
            Almost yours.
          </h1>

          <p>
            Choose where your order
            should be delivered.
          </p>
        </header>

        {error && (
          <div className="checkout-error">
            {error}
          </div>
        )}

        <div className="checkout-layout">

          <div className="checkout-main">

            {/* SHIPPING ADDRESS */}

            <section className="checkout-panel">

              <div className="checkout-panel-header">
                <div>
                  <span className="checkout-step">
                    01
                  </span>

                  <div>
                    <h2>
                      Shipping address
                    </h2>

                    <p>
                      Select a saved address
                      or add a new one.
                    </p>
                  </div>
                </div>

                {addresses.length > 0 && (
                  <button
                    type="button"
                    className="add-address-button"
                    disabled={placingOrder}
                    onClick={() => {
                      setAddressError("");

                      setShowAddressForm(
                        (current) =>
                          !current
                      );
                    }}
                  >
                    <Plus size={17} />

                    Add address
                  </button>
                )}
              </div>

              {addresses.length > 0 && (
                <div className="address-grid">

                  {addresses.map(
                    (address) => {
                      const selected =
                        selectedAddressId ===
                        address.addressId;

                      return (
                        <button
                          type="button"
                          key={
                            address.addressId
                          }
                          disabled={
                            placingOrder
                          }
                          className={
                            selected
                              ? "address-card selected"
                              : "address-card"
                          }
                          onClick={() =>
                            setSelectedAddressId(
                              address.addressId
                            )
                          }
                        >
                          <div className="address-card-top">

                            <span className="address-pin">
                              <MapPin
                                size={18}
                              />
                            </span>

                            {selected && (
                              <span className="address-selected">
                                <Check
                                  size={15}
                                />
                              </span>
                            )}

                          </div>

                          <strong>
                            {
                              address.fullName
                            }
                          </strong>

                          <p>
                            {
                              address.addressLine1
                            }
                          </p>

                          {address.addressLine2 && (
                            <p>
                              {
                                address.addressLine2
                              }
                            </p>
                          )}

                          <p>
                            {address.city},{" "}
                            {address.state}{" "}
                            {
                              address.postalCode
                            }
                          </p>

                          <p>
                            {address.country}
                          </p>

                          <span className="address-phone">
                            {
                              address.phoneNumber
                            }
                          </span>

                        </button>
                      );
                    }
                  )}

                </div>
              )}


              {/* NEW ADDRESS FORM */}

              {showAddressForm && (
                <form
                  className="address-form"
                  onSubmit={
                    handleCreateAddress
                  }
                >

                  <div className="address-form-heading">
                    <h3>
                      New shipping address
                    </h3>

                    <p>
                      Enter the delivery
                      details below.
                    </p>
                  </div>

                  {addressError && (
                    <div className="checkout-error">
                      {addressError}
                    </div>
                  )}

                  <div className="address-fields">

                    <label>
                      <span>
                        Full name
                      </span>

                      <input
                        type="text"
                        name="fullName"
                        value={
                          addressForm.fullName
                        }
                        onChange={
                          handleAddressChange
                        }
                        required
                        autoComplete="name"
                      />
                    </label>

                    <label>
                      <span>
                        Phone number
                      </span>

                      <input
                        type="tel"
                        name="phoneNumber"
                        value={
                          addressForm.phoneNumber
                        }
                        onChange={
                          handleAddressChange
                        }
                        placeholder="10-digit mobile number"
                        maxLength={10}
                        required
                        autoComplete="tel"
                      />
                    </label>

                    <label className="field-wide">
                      <span>
                        Address line 1
                      </span>

                      <input
                        type="text"
                        name="addressLine1"
                        value={
                          addressForm.addressLine1
                        }
                        onChange={
                          handleAddressChange
                        }
                        required
                        autoComplete="address-line1"
                      />
                    </label>

                    <label className="field-wide">
                      <span>
                        Address line 2
                      </span>

                      <input
                        type="text"
                        name="addressLine2"
                        value={
                          addressForm.addressLine2
                        }
                        onChange={
                          handleAddressChange
                        }
                        autoComplete="address-line2"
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
                          addressForm.city
                        }
                        onChange={
                          handleAddressChange
                        }
                        required
                        autoComplete="address-level2"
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
                          addressForm.state
                        }
                        onChange={
                          handleAddressChange
                        }
                        required
                        autoComplete="address-level1"
                      />
                    </label>

                    <label>
                      <span>
                        PIN code
                      </span>

                      <input
                        type="text"
                        name="postalCode"
                        value={
                          addressForm.postalCode
                        }
                        onChange={
                          handleAddressChange
                        }
                        placeholder="6-digit PIN"
                        maxLength={6}
                        required
                        inputMode="numeric"
                        autoComplete="postal-code"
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
                          addressForm.country
                        }
                        onChange={
                          handleAddressChange
                        }
                        required
                        autoComplete="country-name"
                      />
                    </label>

                  </div>

                  <div className="address-form-actions">

                    {addresses.length >
                      0 && (
                      <button
                        type="button"
                        className="address-cancel-button"
                        disabled={
                          savingAddress
                        }
                        onClick={() => {
                          setShowAddressForm(
                            false
                          );

                          setAddressError(
                            ""
                          );

                          setAddressForm(
                            EMPTY_ADDRESS
                          );
                        }}
                      >
                        Cancel
                      </button>
                    )}

                    <button
                      type="submit"
                      className="address-save-button"
                      disabled={
                        savingAddress
                      }
                    >
                      {savingAddress
                        ? "Saving..."
                        : "Save address"}
                    </button>

                  </div>
                </form>
              )}

            </section>


            {/* ORDER ITEMS */}

            {summary && (
              <section className="checkout-panel">

                <div className="checkout-panel-header">
                  <div>

                    <span className="checkout-step">
                      02
                    </span>

                    <div>
                      <h2>
                        Your items
                      </h2>

                      <p>
                        Review your cart
                        before placing the
                        order.
                      </p>
                    </div>

                  </div>
                </div>

                <div className="checkout-items">

                  {summary.items?.map(
                    (item) => (
                      <div
                        className="checkout-item"
                        key={
                          item.productId
                        }
                      >

                        <div>
                          <strong>
                            {
                              item.productName
                            }
                          </strong>

                          <span>
                            Qty{" "}
                            {
                              item.quantity
                            }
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
                  )}

                </div>

              </section>
            )}

          </div>


          {/* ORDER SUMMARY */}

          <aside className="checkout-summary">

            <span className="summary-eyebrow">
              ORDER SUMMARY
            </span>

            <h2 className="display-font">
              Review order
            </h2>

            {!selectedAddressId && (
              <p className="summary-message">
                Add or select a shipping
                address to continue.
              </p>
            )}

            {summaryLoading && (
              <p className="summary-message">
                Updating summary...
              </p>
            )}

            {summary &&
              !summaryLoading && (
                <>

                  <div className="summary-row">
                    <span>
                      Items
                    </span>

                    <strong>
                      {
                        summary.totalItems
                      }
                    </strong>
                  </div>

                  <div className="summary-divider" />

                  <div className="summary-total">
                    <span>
                      Subtotal
                    </span>

                    <strong>
                      ₹
                      {formatMoney(
                        summary.subtotal
                      )}
                    </strong>
                  </div>

                  {orderError && (
                    <div
                      className="checkout-error"
                      style={{
                        marginTop: "20px",
                        marginBottom: 0,
                      }}
                    >
                      {orderError}
                    </div>
                  )}

                  <button
                    type="button"
                    className="place-order-button"
                    disabled={
                      !selectedAddressId ||
                      summaryLoading ||
                      placingOrder
                    }
                    onClick={
                      handlePlaceOrder
                    }
                  >
                    {placingOrder ? (
                      "Placing order..."
                    ) : (
                      <>
                        Place order

                        <ArrowRight
                          size={18}
                        />
                      </>
                    )}
                  </button>

                  <p className="checkout-note">
                    Your order will be
                    created before payment.
                  </p>

                </>
              )}

          </aside>

        </div>
      </section>
    </main>
  );
}

export default CheckoutPage;