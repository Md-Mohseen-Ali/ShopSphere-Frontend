
import {
  ArrowRight,
  Heart,
  ShoppingBag,
  Trash2,
} from "lucide-react";

import {
  useCallback,
  useEffect,
  useState,
} from "react";

import {
  Link,
} from "react-router-dom";

import {
  getWishlist,
  removeFromWishlist,
} from "../../api/wishlistApi";

import {
  useCart,
} from "../../context/CartContext";

import {
  getApiError,
} from "../../utils/getApiError";

import "./WishlistPage.css";

function WishlistPage() {
  const {
    addItem,
  } = useCart();

  const [items, setItems] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const [removingId, setRemovingId] =
    useState(null);

  const [addingId, setAddingId] =
    useState(null);

  const [message, setMessage] =
    useState("");

  const loadWishlist =
    useCallback(async () => {
      try {
        setLoading(true);
        setError("");

        const response =
          await getWishlist();

        const data =
          response.data;

        setItems(
          Array.isArray(data)
            ? data
            : data?.items ?? []
        );
      } catch (error) {
        setError(
          getApiError(
            error,
            "Unable to load wishlist"
          )
        );
      } finally {
        setLoading(false);
      }
    }, []);

  useEffect(() => {
    loadWishlist();
  }, [loadWishlist]);

  const handleRemove = async (
    productId
  ) => {
    try {
      setRemovingId(productId);
      setError("");
      setMessage("");

      await removeFromWishlist(
        productId
      );

      setItems((current) =>
        current.filter(
          (item) =>
            item.productId !==
            productId
        )
      );

      setMessage(
        "Product removed from wishlist."
      );
    } catch (error) {
      setError(
        getApiError(
          error,
          "Unable to remove product"
        )
      );
    } finally {
      setRemovingId(null);
    }
  };

  const handleAddToCart = async (
    item
  ) => {
    try {
      setAddingId(item.productId);
      setError("");
      setMessage("");

      await addItem(
        item.productId,
        1
      );

      setMessage(
        `${item.productName ?? "Product"} added to your cart.`
      );
    } catch (error) {
      setError(
        getApiError(
          error,
          "Unable to add product to cart"
        )
      );
    } finally {
      setAddingId(null);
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
      <main className="wishlist-page">
        <div className="app-container wishlist-state">

          <div className="catalog-loader" />

          <p>
            Loading your wishlist...
          </p>

        </div>
      </main>
    );
  }

  return (
    <main className="wishlist-page">

      <section className="app-container">

        <header className="wishlist-header">

          <div>

            <span className="wishlist-eyebrow">
              YOUR COLLECTION
            </span>

            <h1 className="display-font">
              Wishlist.
            </h1>

            <p>
              Keep the products you love
              close until you're ready
              for them.
            </p>

          </div>

          <Link
            to="/products"
            className="wishlist-shop-link"
          >
            Explore products

            <ArrowRight size={17} />
          </Link>

        </header>


        {error && (
          <div className="wishlist-error">
            {error}
          </div>
        )}

        {message && (
          <div className="wishlist-message">
            {message}
          </div>
        )}


        {/* EMPTY WISHLIST */}

        {!error &&
          items.length === 0 && (
            <section className="wishlist-empty">

              <span className="wishlist-empty-icon">
                <Heart size={31} />
              </span>

              <span>
                YOUR WISHLIST
              </span>

              <h2 className="display-font">
                Nothing saved yet.
              </h2>

              <p>
                Explore the ShopSphere
                catalog and save products
                you want to revisit.
              </p>

              <Link
                to="/products"
                className="wishlist-empty-button"
              >
                Start exploring

                <ArrowRight size={17} />
              </Link>

            </section>
          )}


        {/* WISHLIST PRODUCTS */}

        {items.length > 0 && (
          <div className="wishlist-grid">

            {items.map((item) => {
              const removing =
                removingId ===
                item.productId;

              const adding =
                addingId ===
                item.productId;

              const inStock =
                item.stockQuantity ==
                  null ||
                item.stockQuantity > 0;

              return (
                <article
                  className="wishlist-card"
                  key={item.productId}
                >

                  <Link
                    to={`/products/${item.productId}`}
                    className="wishlist-image"
                  >
                    {item.imageUrl ? (
                      <img
                        src={item.imageUrl}
                        alt={
                          item.productName ??
                          "Product"
                        }
                        onError={(event) => {
                          event.currentTarget.onerror = null;
                          event.currentTarget.src = "/product-placeholder.svg";
                        }}
                      />
                    ) : (
                      <div className="wishlist-placeholder">

                        <span>
                          {item.productName
                            ?.charAt(0)
                            ?.toUpperCase() ??
                            "S"}
                        </span>

                      </div>
                    )}

                    <span
                      className={
                        inStock
                          ? "wishlist-stock in-stock"
                          : "wishlist-stock out-stock"
                      }
                    >
                      {inStock
                        ? "In stock"
                        : "Out of stock"}
                    </span>
                  </Link>


                  <div className="wishlist-card-body">

                    {item.categoryName && (
                      <span className="wishlist-category">
                        {
                          item.categoryName
                        }
                      </span>
                    )}

                    <Link
                      to={`/products/${item.productId}`}
                    >
                      <h2>
                        {item.productName ??
                          item.name ??
                          "Product"}
                      </h2>
                    </Link>

                    <strong className="wishlist-price">
                      ₹
                      {formatMoney(
                        item.price
                      )}
                    </strong>


                    <div className="wishlist-actions">

                      <button
                        type="button"
                        className="wishlist-cart-button"
                        disabled={
                          !inStock ||
                          adding ||
                          removing
                        }
                        onClick={() =>
                          handleAddToCart(
                            item
                          )
                        }
                      >
                        <ShoppingBag
                          size={17}
                        />

                        {adding
                          ? "Adding..."
                          : inStock
                            ? "Add to cart"
                            : "Out of stock"}
                      </button>


                      <button
                        type="button"
                        className="wishlist-remove-button"
                        disabled={
                          removing ||
                          adding
                        }
                        onClick={() =>
                          handleRemove(
                            item.productId
                          )
                        }
                        aria-label={
                          `Remove ${
                            item.productName ??
                            "product"
                          } from wishlist`
                        }
                      >
                        <Trash2
                          size={18}
                        />
                      </button>

                    </div>

                  </div>

                </article>
              );
            })}

          </div>
        )}

      </section>

    </main>
  );
}

export default WishlistPage;