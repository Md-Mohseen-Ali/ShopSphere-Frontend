import {
  ArrowLeft,
  Heart,
  Minus,
  Plus,
  ShoppingBag,
  Star,
} from "lucide-react";

import {
  useEffect,
  useState,
} from "react";

import {
  Link,
  useNavigate,
  useParams,
} from "react-router-dom";

import {
  getProductById,
} from "../../api/productApi";

import {
  addToWishlist,
  getWishlist,
  removeFromWishlist,
} from "../../api/wishlistApi";

import {
  createReview,
  getProductReviews,
  updateReview,
} from "../../api/reviewApi";

import {
  getApiError,
} from "../../utils/getApiError";

import {
  useCart,
} from "../../context/CartContext";

import {
  useAuth,
} from "../../context/AuthContext";

import "./ProductDetailsPage.css";


function ProductDetailsPage() {
  const { productId } = useParams();

  const navigate = useNavigate();

  const {
    isAuthenticated,
    user,
  } = useAuth();

  const {
    addItem,
  } = useCart();


  /* =========================
     PRODUCT STATE
  ========================= */

  const [product, setProduct] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const [quantity, setQuantity] =
    useState(1);


  /* =========================
     CART STATE
  ========================= */

  const [addingToCart, setAddingToCart] =
    useState(false);

  const [cartMessage, setCartMessage] =
    useState("");

  const [cartError, setCartError] =
    useState("");


  /* =========================
     WISHLIST STATE
  ========================= */

  const [wishlisted, setWishlisted] =
    useState(false);

  const [
    wishlistLoading,
    setWishlistLoading,
  ] = useState(false);

  const [
    wishlistMessage,
    setWishlistMessage,
  ] = useState("");

  const [
    wishlistError,
    setWishlistError,
  ] = useState("");


  /* =========================
     REVIEW STATE
  ========================= */

  const [reviews, setReviews] =
    useState([]);

  const [averageRating, setAverageRating] =
    useState(0);

  const [totalReviews, setTotalReviews] =
    useState(0);

  const [reviewsLoading, setReviewsLoading] =
    useState(true);

  const [reviewsError, setReviewsError] =
    useState("");

  const [rating, setRating] =
    useState(0);

  const [comment, setComment] =
    useState("");

  const [reviewSubmitting, setReviewSubmitting] =
    useState(false);

  const [reviewMessage, setReviewMessage] =
    useState("");

  const [reviewSubmitError, setReviewSubmitError] =
    useState("");

  const [existingReview, setExistingReview] =
    useState(null);


  /* =========================
     LOAD PRODUCT
  ========================= */

  useEffect(() => {
    const loadProduct = async () => {
      try {
        setLoading(true);
        setError("");

        const response =
          await getProductById(
            productId
          );

        setProduct(response.data);

        setQuantity(1);
      } catch (error) {
        setProduct(null);

        setError(
          getApiError(
            error,
            "Unable to load product"
          )
        );
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [productId]);


  /* =========================
     CHECK WISHLIST
  ========================= */

  useEffect(() => {
    if (
      !isAuthenticated ||
      user?.role !== "CUSTOMER"
    ) {
      setWishlisted(false);

      return;
    }

    let active = true;

    const checkWishlist =
      async () => {
        try {
          const response =
            await getWishlist();

          const data =
            response.data;

          const items =
            Array.isArray(data)
              ? data
              : data?.items ?? [];

          const exists =
            items.some(
              (item) =>
                Number(
                  item.productId
                ) ===
                Number(productId)
            );

          if (active) {
            setWishlisted(exists);
          }
        } catch (error) {
          if (active) {
            setWishlisted(false);
          }
        }
      };

    checkWishlist();

    return () => {
      active = false;
    };
  }, [
    productId,
    isAuthenticated,
    user?.role,
  ]);


  /* =========================
     LOAD REVIEWS
  ========================= */

  const loadReviews = async () => {
    try {
      setReviewsLoading(true);
      setReviewsError("");

      const response =
        await getProductReviews(
          productId
        );

      const data =
        response.data ?? {};

      const reviewList =
        Array.isArray(data.reviews)
          ? data.reviews
          : [];

      setReviews(reviewList);

      setAverageRating(
        Number(
          data.averageRating ?? 0
        )
      );

      setTotalReviews(
        Number(
          data.totalReviews ??
          reviewList.length
        )
      );

      return reviewList;
    } catch (error) {
      setReviews([]);
      setAverageRating(0);
      setTotalReviews(0);

      setReviewsError(
        getApiError(
          error,
          "Unable to load reviews"
        )
      );

      return [];
    } finally {
      setReviewsLoading(false);
    }
  };


  useEffect(() => {
    loadReviews();
  }, [productId]);


  /* =========================
     FIND CURRENT USER REVIEW
  ========================= */

  useEffect(() => {
    if (
      !isAuthenticated ||
      user?.role !== "CUSTOMER"
    ) {
      setExistingReview(null);
      setRating(0);
      setComment("");

      return;
    }

    const currentUserId =
      user?.userId ?? user?.id;

    const currentEmail =
      user?.email
        ?.trim()
        ?.toLowerCase();

    const found =
      reviews.find((review) => {
        if (
          currentUserId != null &&
          review.userId != null
        ) {
          return (
            Number(review.userId) ===
            Number(currentUserId)
          );
        }

        if (
          currentEmail &&
          review.userEmail
        ) {
          return (
            review.userEmail
              .trim()
              .toLowerCase() ===
            currentEmail
          );
        }

        return false;
      }) ?? null;

    setExistingReview(found);

    if (found) {
      setRating(
        Number(found.rating ?? 0)
      );

      setComment(
        found.comment ?? ""
      );
    } else {
      setRating(0);
      setComment("");
    }
  }, [
    reviews,
    isAuthenticated,
    user?.role,
    user?.userId,
    user?.id,
    user?.email,
  ]);


  /* =========================
     QUANTITY
  ========================= */

  const increaseQuantity = () => {
    if (!product) {
      return;
    }

    setQuantity((current) =>
      Math.min(
        current + 1,
        product.stockQuantity
      )
    );
  };

  const decreaseQuantity = () => {
    setQuantity((current) =>
      Math.max(
        1,
        current - 1
      )
    );
  };


  /* =========================
     ADD TO CART
  ========================= */

  const handleAddToCart =
    async () => {
      if (!isAuthenticated) {
        navigate("/login");

        return;
      }

      if (
        user?.role !== "CUSTOMER"
      ) {
        setCartError(
          "Only customer accounts can use the cart."
        );

        return;
      }

      try {
        setAddingToCart(true);

        setCartError("");
        setCartMessage("");

        await addItem(
          Number(productId),
          quantity
        );

        setCartMessage(
          `${quantity} ${
            quantity === 1
              ? "item"
              : "items"
          } added to your cart.`
        );
      } catch (error) {
        setCartError(
          getApiError(
            error,
            "Unable to add product to cart"
          )
        );
      } finally {
        setAddingToCart(false);
      }
    };


  /* =========================
     WISHLIST TOGGLE
  ========================= */

  const handleWishlist =
    async () => {
      if (!isAuthenticated) {
        navigate("/login");

        return;
      }

      if (
        user?.role !== "CUSTOMER"
      ) {
        setWishlistError(
          "Only customer accounts can use the wishlist."
        );

        return;
      }

      if (wishlistLoading) {
        return;
      }

      try {
        setWishlistLoading(true);

        setWishlistError("");
        setWishlistMessage("");

        if (wishlisted) {
          await removeFromWishlist(
            Number(productId)
          );

          setWishlisted(false);

          setWishlistMessage(
            "Removed from your wishlist."
          );
        } else {
          await addToWishlist(
            Number(productId)
          );

          setWishlisted(true);

          setWishlistMessage(
            "Added to your wishlist."
          );
        }
      } catch (error) {
        setWishlistError(
          getApiError(
            error,
            wishlisted
              ? "Unable to remove product from wishlist"
              : "Unable to add product to wishlist"
          )
        );
      } finally {
        setWishlistLoading(false);
      }
    };


  /* =========================
     SUBMIT REVIEW
  ========================= */

  const handleReviewSubmit =
    async (event) => {
      event.preventDefault();

      if (!isAuthenticated) {
        navigate("/login");

        return;
      }

      if (
        user?.role !== "CUSTOMER"
      ) {
        setReviewSubmitError(
          "Only customer accounts can submit reviews."
        );

        return;
      }

      if (
        rating < 1 ||
        rating > 5
      ) {
        setReviewSubmitError(
          "Please select a rating from 1 to 5 stars."
        );

        return;
      }

      if (comment.length > 2000) {
        setReviewSubmitError(
          "Review comment cannot exceed 2000 characters."
        );

        return;
      }

      try {
        setReviewSubmitting(true);

        setReviewSubmitError("");
        setReviewMessage("");

        const payload = {
          rating,
          comment:
            comment.trim() || null,
        };

        if (existingReview) {
          await updateReview(
            Number(productId),
            payload
          );

          setReviewMessage(
            "Your review has been updated."
          );
        } else {
          await createReview(
            Number(productId),
            payload
          );

          setReviewMessage(
            "Thanks for sharing your review."
          );
        }

        await loadReviews();
      } catch (error) {
        setReviewSubmitError(
          getApiError(
            error,
            existingReview
              ? "Unable to update review"
              : "Unable to submit review"
          )
        );
      } finally {
        setReviewSubmitting(false);
      }
    };


  /* =========================
     DATE FORMATTER
  ========================= */

  const formatReviewDate = (
    value
  ) => {
    if (!value) {
      return "";
    }

    const date =
      new Date(value);

    if (
      Number.isNaN(
        date.getTime()
      )
    ) {
      return "";
    }

    return date.toLocaleDateString(
      "en-IN",
      {
        day: "numeric",
        month: "short",
        year: "numeric",
      }
    );
  };


  /* =========================
     LOADING
  ========================= */

  if (loading) {
    return (
      <main className="product-details-page">

        <div className="app-container product-details-state">

          <div className="catalog-loader" />

          <p>
            Loading product...
          </p>

        </div>

      </main>
    );
  }


  /* =========================
     PRODUCT ERROR
  ========================= */

  if (error || !product) {
    return (
      <main className="product-details-page">

        <div className="app-container product-details-state">

          <h1>
            Product unavailable
          </h1>

          <p>
            {error ||
              "This product could not be found."}
          </p>

          <Link
            className="details-back-button"
            to="/products"
          >
            <ArrowLeft size={17} />

            Back to products
          </Link>

        </div>

      </main>
    );
  }


  const inStock =
    product.stockQuantity > 0;

  const formattedPrice =
    Number(
      product.price ?? 0
    ).toLocaleString(
      "en-IN",
      {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }
    );


  return (
    <main className="product-details-page">

      {/* =========================
          PRODUCT
      ========================= */}

      <section className="app-container product-details">

        <Link
          className="product-back-link"
          to="/products"
        >
          <ArrowLeft size={17} />

          Back to catalog
        </Link>


        <div className="product-details-grid">


          {/* PRODUCT VISUAL */}

          <div className="product-detail-media">

            {product.imageUrl ? (
              <img
                src={product.imageUrl}
                alt={product.name}
                onError={(event) => {
                  event.currentTarget.onerror = null;
                  event.currentTarget.src = "/product-placeholder.svg";
                }}
              />
            ) : (
              <div className="detail-image-placeholder">

                <div className="detail-orbit" />

                <span>
                  {product.name
                    ?.charAt(0)
                    ?.toUpperCase() ??
                    "S"}
                </span>

              </div>
            )}

            <span
              className={
                inStock
                  ? "detail-stock in-stock"
                  : "detail-stock out-stock"
              }
            >
              {inStock
                ? "In stock"
                : "Out of stock"}
            </span>

          </div>


          {/* PRODUCT INFORMATION */}

          <div className="product-detail-info">

            <span className="detail-category">
              {product.categoryName ??
                "ShopSphere"}
            </span>

            <h1 className="display-font">
              {product.name}
            </h1>

            {product.sku && (
              <span className="detail-sku">
                SKU: {product.sku}
              </span>
            )}


            {/* RATING SUMMARY */}

            <div className="detail-rating-summary">

              <div className="detail-rating-stars">

                {[1, 2, 3, 4, 5].map(
                  (star) => (
                    <Star
                      key={star}
                      size={16}
                      fill={
                        star <=
                        Math.round(
                          averageRating
                        )
                          ? "currentColor"
                          : "none"
                      }
                    />
                  )
                )}

              </div>

              {totalReviews > 0 ? (
                <span>
                  {averageRating.toFixed(1)}
                  {" · "}
                  {totalReviews}{" "}
                  {totalReviews === 1
                    ? "review"
                    : "reviews"}
                </span>
              ) : (
                <span>
                  No reviews yet
                </span>
              )}

            </div>


            <div className="detail-price">
              ₹{formattedPrice}
            </div>

            {product.description && (
              <p className="detail-description">
                {product.description}
              </p>
            )}

            <div className="detail-divider" />


            {/* AVAILABILITY */}

            <div className="detail-availability">

              <span>
                Availability
              </span>

              <strong>
                {inStock
                  ? `${product.stockQuantity} available`
                  : "Currently unavailable"}
              </strong>

            </div>


            {/* QUANTITY */}

            {inStock && (
              <div className="quantity-section">

                <span>
                  Quantity
                </span>

                <div className="quantity-control">

                  <button
                    type="button"
                    onClick={
                      decreaseQuantity
                    }
                    disabled={
                      quantity <= 1
                    }
                    aria-label="Decrease quantity"
                  >
                    <Minus size={17} />
                  </button>

                  <strong>
                    {quantity}
                  </strong>

                  <button
                    type="button"
                    onClick={
                      increaseQuantity
                    }
                    disabled={
                      quantity >=
                      product.stockQuantity
                    }
                    aria-label="Increase quantity"
                  >
                    <Plus size={17} />
                  </button>

                </div>

              </div>
            )}


            {/* ACTIONS */}

            <div className="detail-actions">

              <button
                type="button"
                className="detail-cart-button"
                disabled={
                  !inStock ||
                  addingToCart
                }
                onClick={
                  handleAddToCart
                }
              >
                <ShoppingBag
                  size={19}
                />

                {addingToCart
                  ? "Adding..."
                  : inStock
                    ? "Add to cart"
                    : "Out of stock"}
              </button>


              <button
                type="button"
                className={
                  wishlisted
                    ? "detail-wishlist-button active"
                    : "detail-wishlist-button"
                }
                disabled={
                  wishlistLoading
                }
                onClick={
                  handleWishlist
                }
                aria-label={
                  wishlisted
                    ? "Remove from wishlist"
                    : "Add to wishlist"
                }
                title={
                  wishlisted
                    ? "Remove from wishlist"
                    : "Add to wishlist"
                }
              >
                <Heart
                  size={20}
                  fill={
                    wishlisted
                      ? "currentColor"
                      : "none"
                  }
                />
              </button>

            </div>


            {cartMessage && (
              <p className="detail-cart-success">
                {cartMessage}
              </p>
            )}

            {cartError && (
              <p className="detail-cart-error">
                {cartError}
              </p>
            )}

            {wishlistMessage && (
              <p className="detail-wishlist-success">
                {wishlistMessage}
              </p>
            )}

            {wishlistError && (
              <p className="detail-wishlist-error">
                {wishlistError}
              </p>
            )}

          </div>

        </div>

      </section>


      {/* =========================
          REVIEWS
      ========================= */}

      <section className="app-container product-reviews-section">

        <div className="reviews-heading">

          <div>

            <span className="reviews-eyebrow">
              CUSTOMER REVIEWS
            </span>

            <h2 className="display-font">
              What people think.
            </h2>

          </div>


          <div className="reviews-summary">

            <strong>
              {totalReviews > 0
                ? averageRating.toFixed(1)
                : "—"}
            </strong>

            <div>

              <div className="reviews-summary-stars">

                {[1, 2, 3, 4, 5].map(
                  (star) => (
                    <Star
                      key={star}
                      size={17}
                      fill={
                        star <=
                        Math.round(
                          averageRating
                        )
                          ? "currentColor"
                          : "none"
                      }
                    />
                  )
                )}

              </div>

              <span>
                {totalReviews}{" "}
                {totalReviews === 1
                  ? "review"
                  : "reviews"}
              </span>

            </div>

          </div>

        </div>


        {/* REVIEW FORM */}

        <div className="review-form-card">

          {!isAuthenticated ? (
            <div className="review-signin">

              <h3>
                Want to leave a review?
              </h3>

              <p>
                Sign in to review products
                you've purchased.
              </p>

              <button
                type="button"
                onClick={() =>
                  navigate("/login")
                }
              >
                Sign in
              </button>

            </div>
          ) : user?.role === "CUSTOMER" ? (
            <form
              onSubmit={
                handleReviewSubmit
              }
            >

              <div className="review-form-heading">

                <div>

                  <span>
                    {existingReview
                      ? "YOUR REVIEW"
                      : "WRITE A REVIEW"}
                  </span>

                  <h3>
                    {existingReview
                      ? "Update your experience"
                      : "Share your experience"}
                  </h3>

                </div>

                {existingReview && (
                  <span className="review-existing-badge">
                    Reviewed
                  </span>
                )}

              </div>


              <div className="review-rating-field">

                <span>
                  Your rating
                </span>

                <div className="review-star-input">

                  {[1, 2, 3, 4, 5].map(
                    (star) => (
                      <button
                        key={star}
                        type="button"
                        className={
                          star <= rating
                            ? "active"
                            : ""
                        }
                        onClick={() =>
                          setRating(
                            star
                          )
                        }
                        aria-label={`${star} ${
                          star === 1
                            ? "star"
                            : "stars"
                        }`}
                      >
                        <Star
                          size={24}
                          fill={
                            star <= rating
                              ? "currentColor"
                              : "none"
                          }
                        />
                      </button>
                    )
                  )}

                </div>

              </div>


              <label className="review-comment-field">

                <span>
                  Comment
                  <small>
                    Optional
                  </small>
                </span>

                <textarea
                  value={comment}
                  maxLength={2000}
                  rows={5}
                  placeholder="What did you think about this product?"
                  onChange={(event) =>
                    setComment(
                      event.target.value
                    )
                  }
                />

                <small>
                  {comment.length}/2000
                </small>

              </label>


              {reviewMessage && (
                <p className="review-success">
                  {reviewMessage}
                </p>
              )}

              {reviewSubmitError && (
                <p className="review-error">
                  {reviewSubmitError}
                </p>
              )}


              <button
                type="submit"
                className="review-submit-button"
                disabled={
                  reviewSubmitting ||
                  rating < 1
                }
              >
                {reviewSubmitting
                  ? "Saving..."
                  : existingReview
                    ? "Update review"
                    : "Submit review"}
              </button>

            </form>
          ) : null}

        </div>


        {/* REVIEW LIST */}

        <div className="reviews-list">

          {reviewsLoading && (
            <div className="reviews-state">

              <div className="catalog-loader" />

              <p>
                Loading reviews...
              </p>

            </div>
          )}


          {!reviewsLoading &&
            reviewsError && (
              <div className="reviews-state">

                <h3>
                  Reviews unavailable
                </h3>

                <p>
                  {reviewsError}
                </p>

              </div>
            )}


          {!reviewsLoading &&
            !reviewsError &&
            reviews.length === 0 && (
              <div className="reviews-empty">

                <Star size={27} />

                <h3>
                  No reviews yet.
                </h3>

                <p>
                  Be the first customer to
                  share an experience with
                  this product.
                </p>

              </div>
            )}


          {!reviewsLoading &&
            !reviewsError &&
            reviews.map((review) => (
              <article
                className="review-card"
                key={review.reviewId}
              >

                <div className="review-card-header">

                  <div>

                    <strong>
                      {review.userName ??
                        "ShopSphere Customer"}
                    </strong>

                    <div className="review-card-stars">

                      {[1, 2, 3, 4, 5].map(
                        (star) => (
                          <Star
                            key={star}
                            size={14}
                            fill={
                              star <=
                              review.rating
                                ? "currentColor"
                                : "none"
                            }
                          />
                        )
                      )}

                    </div>

                  </div>

                  <time>
                    {formatReviewDate(
                      review.updatedAt ??
                      review.createdAt
                    )}
                  </time>

                </div>


                {review.comment && (
                  <p>
                    {review.comment}
                  </p>
                )}

              </article>
            ))}

        </div>

      </section>

    </main>
  );
}

export default ProductDetailsPage;