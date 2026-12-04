import {
  ArrowUpRight,
  Heart,
} from "lucide-react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import {
  useAuth,
} from "../../context/AuthContext";

import "./ProductCard.css";


function ProductCard({
  product,
  wishlisted = false,
  wishlistLoading = false,
  onWishlistToggle,
}) {
  const navigate = useNavigate();

  const {
    isAuthenticated,
    user,
  } = useAuth();

  const {
    productId,
    name,
    price,
    categoryName,
    imageUrl,
    stockQuantity,
  } = product;

  const inStock =
    stockQuantity > 0;


  const handleWishlist = (
    event
  ) => {
    event.preventDefault();
    event.stopPropagation();

    if (!isAuthenticated) {
      navigate("/login");

      return;
    }

    if (
      user?.role !== "CUSTOMER"
    ) {
      return;
    }

    if (
      wishlistLoading ||
      !onWishlistToggle
    ) {
      return;
    }

    onWishlistToggle(
      productId
    );
  };


  return (
    <article className="product-card">

      <div className="product-card-media">

        <Link
          to={`/products/${productId}`}
          aria-label={`View ${name}`}
        >
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={name}
              loading="lazy"
              onError={(event) => {
                event.currentTarget.onerror = null;
                event.currentTarget.src = "/product-placeholder.svg";
              }}
            />
          ) : (
            <div className="product-image-placeholder">

              <span>
                {name
                  ?.charAt(0)
                  ?.toUpperCase() ??
                  "S"}
              </span>

            </div>
          )}
        </Link>


        {/* WISHLIST */}

        <button
          type="button"
          className={
            wishlisted
              ? "product-wishlist-button active"
              : "product-wishlist-button"
          }
          disabled={
            wishlistLoading
          }
          onClick={
            handleWishlist
          }
          aria-label={
            wishlisted
              ? `Remove ${name} from wishlist`
              : `Add ${name} to wishlist`
          }
          title={
            wishlisted
              ? "Remove from wishlist"
              : "Add to wishlist"
          }
        >
          <Heart
            size={18}
            fill={
              wishlisted
                ? "currentColor"
                : "none"
            }
          />
        </button>


        {/* STOCK */}

        <span
          className={
            inStock
              ? "product-stock in-stock"
              : "product-stock out-stock"
          }
        >
          {inStock
            ? "In stock"
            : "Out of stock"}
        </span>

      </div>


      <div className="product-card-body">

        <span className="product-category">
          {categoryName ??
            "ShopSphere"}
        </span>


        <Link
          className="product-title-row"
          to={`/products/${productId}`}
        >
          <h3>
            {name}
          </h3>

          <ArrowUpRight
            size={17}
          />
        </Link>


        <div className="product-card-footer">

          <strong>
            ₹
            {Number(
              price ?? 0
            ).toLocaleString(
              "en-IN",
              {
                minimumFractionDigits:
                  2,
                maximumFractionDigits:
                  2,
              }
            )}
          </strong>

          {inStock && (
            <span>
              {stockQuantity} available
            </span>
          )}

        </div>

      </div>

    </article>
  );
}

export default ProductCard;