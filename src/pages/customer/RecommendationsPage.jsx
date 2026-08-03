
import {
  ArrowRight,
  Sparkles,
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
  getRecommendations,
} from "../../api/recommendationApi";

import {
  addToWishlist,
  getWishlist,
  removeFromWishlist,
} from "../../api/wishlistApi";

import ProductCard from "../../components/product/ProductCard";

import {
  getApiError,
} from "../../utils/getApiError";

import "./RecommendationsPage.css";


function RecommendationsPage() {
  const navigate = useNavigate();

  const [products, setProducts] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const [
    wishlistProductIds,
    setWishlistProductIds,
  ] = useState(new Set());

  const [
    wishlistUpdatingId,
    setWishlistUpdatingId,
  ] = useState(null);

  const [
    wishlistError,
    setWishlistError,
  ] = useState("");


  /* =========================
     LOAD RECOMMENDATIONS
  ========================= */

  useEffect(() => {
    let active = true;

    const loadRecommendations =
      async () => {
        try {
          setLoading(true);
          setError("");

          const response =
            await getRecommendations();

          const data =
            response.data;

          if (active) {
            setProducts(
              Array.isArray(data)
                ? data
                : []
            );
          }
        } catch (error) {
          if (active) {
            setProducts([]);

            setError(
              getApiError(
                error,
                "Unable to load recommendations"
              )
            );
          }
        } finally {
          if (active) {
            setLoading(false);
          }
        }
      };

    loadRecommendations();

    return () => {
      active = false;
    };
  }, []);


  /* =========================
     LOAD WISHLIST ONCE
  ========================= */

  useEffect(() => {
    let active = true;

    const loadWishlist =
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

          const ids =
            new Set(
              items.map((item) =>
                Number(
                  item.productId
                )
              )
            );

          if (active) {
            setWishlistProductIds(
              ids
            );
          }
        } catch (error) {
          console.error(
            "Unable to load wishlist:",
            error
          );

          if (active) {
            setWishlistProductIds(
              new Set()
            );
          }
        }
      };

    loadWishlist();

    return () => {
      active = false;
    };
  }, []);


  /* =========================
     WISHLIST TOGGLE
  ========================= */

  const handleWishlistToggle =
    async (productId) => {
      if (
        wishlistUpdatingId !== null
      ) {
        return;
      }

      const numericProductId =
        Number(productId);

      const alreadyWishlisted =
        wishlistProductIds.has(
          numericProductId
        );

      try {
        setWishlistUpdatingId(
          numericProductId
        );

        setWishlistError("");

        if (alreadyWishlisted) {
          await removeFromWishlist(
            numericProductId
          );

          setWishlistProductIds(
            (current) => {
              const updated =
                new Set(current);

              updated.delete(
                numericProductId
              );

              return updated;
            }
          );
        } else {
          await addToWishlist(
            numericProductId
          );

          setWishlistProductIds(
            (current) => {
              const updated =
                new Set(current);

              updated.add(
                numericProductId
              );

              return updated;
            }
          );
        }
      } catch (error) {
        setWishlistError(
          getApiError(
            error,
            alreadyWishlisted
              ? "Unable to remove product from wishlist"
              : "Unable to add product to wishlist"
          )
        );
      } finally {
        setWishlistUpdatingId(
          null
        );
      }
    };


  /* =========================
     LOADING
  ========================= */

  if (loading) {
    return (
      <main className="recommendations-page">

        <div className="app-container recommendations-state">

          <div className="catalog-loader" />

          <p>
            Finding products for you...
          </p>

        </div>

      </main>
    );
  }


  /* =========================
     ERROR
  ========================= */

  if (error) {
    return (
      <main className="recommendations-page">

        <div className="app-container recommendations-state">

          <span className="recommendations-state-icon">
            <Sparkles size={28} />
          </span>

          <h1 className="display-font">
            Recommendations unavailable.
          </h1>

          <p>
            {error}
          </p>

          <button
            type="button"
            className="recommendations-action"
            onClick={() =>
              navigate("/products")
            }
          >
            Explore products

            <ArrowRight size={17} />
          </button>

        </div>

      </main>
    );
  }


  return (
    <main className="recommendations-page">

      <section className="app-container">

        {/* =========================
            HEADER
        ========================= */}

        <header className="recommendations-header">

          <div>

            <span className="recommendations-eyebrow">
              <Sparkles size={15} />

              PERSONALIZED FOR YOU
            </span>

            <h1 className="display-font">
              Your sphere.
            </h1>

            <p>
              Products selected from what
              you've been exploring across
              ShopSphere.
            </p>

          </div>

          <Link
            to="/products"
            className="recommendations-shop-link"
          >
            Explore catalog

            <ArrowRight size={17} />
          </Link>

        </header>


        {/* =========================
            WISHLIST ERROR
        ========================= */}

        {wishlistError && (
          <div className="recommendations-error">
            {wishlistError}
          </div>
        )}


        {/* =========================
            EMPTY
        ========================= */}

        {products.length === 0 && (
          <section className="recommendations-empty">

            <span className="recommendations-empty-icon">
              <Sparkles size={31} />
            </span>

            <span>
              FOR YOU
            </span>

            <h2 className="display-font">
              Keep exploring.
            </h2>

            <p>
              Browse the catalog and
              ShopSphere will learn what
              catches your attention.
            </p>

            <Link
              to="/products"
              className="recommendations-action"
            >
              Explore products

              <ArrowRight size={17} />
            </Link>

          </section>
        )}


        {/* =========================
            RECOMMENDATION GRID
        ========================= */}

        {products.length > 0 && (
          <>

            <div className="recommendations-meta">

              <span>
                Recommended for you
              </span>

              <strong>
                {products.length}{" "}
                {products.length === 1
                  ? "product"
                  : "products"}
              </strong>

            </div>


            <div className="product-grid">

              {products.map(
                (product) => (
                  <ProductCard
                    key={
                      product.productId
                    }
                    product={product}
                    wishlisted={
                      wishlistProductIds.has(
                        Number(
                          product.productId
                        )
                      )
                    }
                    wishlistLoading={
                      wishlistUpdatingId ===
                      Number(
                        product.productId
                      )
                    }
                    onWishlistToggle={
                      handleWishlistToggle
                    }
                  />
                )
              )}

            </div>

          </>
        )}

      </section>

    </main>
  );
}

export default RecommendationsPage;