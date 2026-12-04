
import {
  ArrowRight,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from "lucide-react";

import {
  useEffect,
  useState,
} from "react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import { useCart } from "../../context/CartContext";
import { getApiError } from "../../utils/getApiError";

import "./CartPage.css";

function CartPage() {
  const navigate = useNavigate();

  const {
    cart,
    loading,
    refreshCart,
    updateItem,
    removeItem,
    clearCart,
  } = useCart();

  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] =
    useState(null);

  const [clearing, setClearing] =
    useState(false);

  useEffect(() => {
    refreshCart().catch((error) => {
      setError(
        getApiError(
          error,
          "Unable to load cart"
        )
      );
    });
  }, [refreshCart]);

  const handleQuantity = async (
    item,
    newQuantity
  ) => {
    if (
      newQuantity < 1 ||
      newQuantity > item.availableStock
    ) {
      return;
    }

    try {
      setError("");
      setUpdatingId(item.cartItemId);

      await updateItem(
        item.cartItemId,
        newQuantity
      );
    } catch (error) {
      setError(
        getApiError(
          error,
          "Unable to update quantity"
        )
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const handleRemove = async (
    cartItemId
  ) => {
    try {
      setError("");
      setUpdatingId(cartItemId);

      await removeItem(cartItemId);
    } catch (error) {
      setError(
        getApiError(
          error,
          "Unable to remove item"
        )
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const handleClear = async () => {
    try {
      setError("");
      setClearing(true);

      await clearCart();
    } catch (error) {
      setError(
        getApiError(
          error,
          "Unable to clear cart"
        )
      );
    } finally {
      setClearing(false);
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

  if (loading && !cart.cartId) {
    return (
      <main className="cart-page">
        <div className="app-container cart-state">
          <div className="catalog-loader" />

          <p>Loading your cart...</p>
        </div>
      </main>
    );
  }

  if (!cart.items?.length) {
    return (
      <main className="cart-page">
        <section className="app-container empty-cart">
          {error && (
            <div className="cart-error" role="alert">
              {error}
            </div>
          )}
          <div className="empty-cart-icon">
            <ShoppingBag size={32} />
          </div>

          <span>YOUR CART</span>

          <h1 className="display-font">
            Your sphere is empty.
          </h1>

          <p>
            Explore the catalog and add
            something worth coming back for.
          </p>

          <Link
            to="/products"
            className="cart-shop-button"
          >
            Explore products

            <ArrowRight size={18} />
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="cart-page">
      <section className="app-container">

        <header className="cart-header">
          <div>
            <span>
              YOUR CART
            </span>

            <h1 className="display-font">
              Shopping bag.
            </h1>

            <p>
              {cart.totalItems}{" "}
              {cart.totalItems === 1
                ? "item"
                : "items"}{" "}
              in your cart
            </p>
          </div>

          <button
            type="button"
            className="clear-cart-button"
            disabled={clearing}
            onClick={handleClear}
          >
            <Trash2 size={16} />

            {clearing
              ? "Clearing..."
              : "Clear cart"}
          </button>
        </header>

        {error && (
          <div className="cart-error">
            {error}
          </div>
        )}

        <div className="cart-layout">

          {/* CART ITEMS */}

          <div className="cart-items">
            {cart.items.map((item) => {
              const updating =
                updatingId ===
                item.cartItemId;

              return (
                <article
                  className="cart-item"
                  key={item.cartItemId}
                >

                  {/* IMAGE */}

                  <Link
                    className="cart-item-image"
                    to={`/products/${item.productId}`}
                  >
                    {item.imageUrl ? (
                      <img
                        src={item.imageUrl}
                        alt={item.productName}
                        onError={(event) => {
                          event.currentTarget.onerror = null;
                          event.currentTarget.src = "/product-placeholder.svg";
                        }}
                      />
                    ) : (
                      <span>
                        {item.productName
                          ?.charAt(0)
                          ?.toUpperCase() ??
                          "S"}
                      </span>
                    )}
                  </Link>


                  {/* PRODUCT INFO */}

                  <div className="cart-item-info">
                    <Link
                      to={`/products/${item.productId}`}
                    >
                      <h2>
                        {item.productName}
                      </h2>
                    </Link>

                    <p>
                      ₹
                      {formatMoney(
                        item.unitPrice
                      )}{" "}
                      each
                    </p>

                    <span>
                      {item.availableStock}{" "}
                      available
                    </span>
                  </div>


                  {/* CONTROLS */}

                  <div className="cart-item-controls">

                    <div className="quantity-control">

                      <button
                        type="button"
                        disabled={
                          updating ||
                          item.quantity <= 1
                        }
                        onClick={() =>
                          handleQuantity(
                            item,
                            item.quantity - 1
                          )
                        }
                        aria-label="Decrease quantity"
                      >
                        <Minus size={16} />
                      </button>

                      <strong>
                        {item.quantity}
                      </strong>

                      <button
                        type="button"
                        disabled={
                          updating ||
                          item.quantity >=
                            item.availableStock
                        }
                        onClick={() =>
                          handleQuantity(
                            item,
                            item.quantity + 1
                          )
                        }
                        aria-label="Increase quantity"
                      >
                        <Plus size={16} />
                      </button>

                    </div>

                    <strong className="cart-item-subtotal">
                      ₹
                      {formatMoney(
                        item.subtotal
                      )}
                    </strong>

                    <button
                      type="button"
                      className="remove-cart-item"
                      disabled={updating}
                      onClick={() =>
                        handleRemove(
                          item.cartItemId
                        )
                      }
                      aria-label={`Remove ${item.productName}`}
                    >
                      <Trash2 size={17} />
                    </button>

                  </div>

                </article>
              );
            })}
          </div>


          {/* SUMMARY */}

          <aside className="cart-summary">

            <span className="summary-eyebrow">
              ORDER SUMMARY
            </span>

            <h2 className="display-font">
              Your total
            </h2>

            <div className="summary-row">
              <span>Items</span>

              <strong>
                {cart.totalItems}
              </strong>
            </div>

            <div className="summary-divider" />

            <div className="summary-total">
              <span>Total</span>

              <strong>
                ₹
                {formatMoney(
                  cart.totalAmount
                )}
              </strong>
            </div>

            <button
              type="button"
              className="checkout-button"
              onClick={() =>
                navigate("/checkout")
              }
            >
              Continue to checkout

              <ArrowRight size={18} />
            </button>

            <Link
              className="continue-shopping"
              to="/products"
            >
              Continue shopping
            </Link>

          </aside>

        </div>
      </section>
    </main>
  );
}

export default CartPage;