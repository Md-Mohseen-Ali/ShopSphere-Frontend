import {
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";

import {
  useEffect,
  useState,
} from "react";

import {
  getCategories,
  getProducts,
} from "../../api/productApi";

import {
  addToWishlist,
  getWishlist,
  removeFromWishlist,
} from "../../api/wishlistApi";

import {
  useAuth,
} from "../../context/AuthContext";

import ProductCard from "../../components/product/ProductCard";

import {
  getApiError,
} from "../../utils/getApiError";

import "./ProductsPage.css";


function ProductsPage() {
  const {
    isAuthenticated,
    user,
  } = useAuth();

  const [products, setProducts] =
    useState([]);

  const [categories, setCategories] =
    useState([]);

  const [pageData, setPageData] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const [filtersOpen, setFiltersOpen] =
    useState(false);

  const [searchInput, setSearchInput] =
    useState("");

  const [filters, setFilters] =
    useState({
      keyword: "",
      categoryId: "",
      minPrice: "",
      maxPrice: "",
      inStock: "",
    });

  const [page, setPage] =
    useState(0);


  /* =========================
     WISHLIST STATE
  ========================= */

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
     LOAD CATEGORIES
  ========================= */

  useEffect(() => {
    const loadCategories =
      async () => {
        try {
          const response =
            await getCategories();

          setCategories(
            Array.isArray(
              response.data
            )
              ? response.data
              : []
          );
        } catch (error) {
          console.error(
            "Unable to load categories:",
            error
          );
        }
      };

    loadCategories();
  }, []);


  /* =========================
     LOAD PRODUCTS
  ========================= */

  useEffect(() => {
    const loadProducts =
      async () => {
        try {
          setLoading(true);
          setError("");

          const params = {
            page,
            size: 12,
          };

          if (filters.keyword) {
            params.keyword =
              filters.keyword;
          }

          if (filters.categoryId) {
            params.categoryId =
              filters.categoryId;
          }

          if (
            filters.minPrice !== ""
          ) {
            params.minPrice =
              filters.minPrice;
          }

          if (
            filters.maxPrice !== ""
          ) {
            params.maxPrice =
              filters.maxPrice;
          }

          if (
            filters.inStock !== ""
          ) {
            params.inStock =
              filters.inStock;
          }

          const response =
            await getProducts(params);

          const data =
            response.data;

          if (Array.isArray(data)) {
            setProducts(data);
            setPageData(null);
          } else {
            setProducts(
              data?.content ?? []
            );

            setPageData(data);
          }
        } catch (error) {
          setProducts([]);
          setPageData(null);

          setError(
            getApiError(
              error,
              "Unable to load products"
            )
          );
        } finally {
          setLoading(false);
        }
      };

    loadProducts();
  }, [page, filters]);


  /* =========================
     LOAD WISHLIST ONCE
  ========================= */

  useEffect(() => {
    if (
      !isAuthenticated ||
      user?.role !== "CUSTOMER"
    ) {
      setWishlistProductIds(
        new Set()
      );

      return;
    }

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
  }, [
    isAuthenticated,
    user?.role,
  ]);


  /* =========================
     SEARCH
  ========================= */

  const handleSearch = (
    event
  ) => {
    event.preventDefault();

    setPage(0);

    setFilters((current) => ({
      ...current,
      keyword:
        searchInput.trim(),
    }));
  };


  /* =========================
     FILTER
  ========================= */

  const updateFilter = (
    name,
    value
  ) => {
    setPage(0);

    setFilters((current) => ({
      ...current,
      [name]: value,
    }));
  };


  /* =========================
     CLEAR FILTERS
  ========================= */

  const clearFilters = () => {
    setSearchInput("");

    setPage(0);

    setFilters({
      keyword: "",
      categoryId: "",
      minPrice: "",
      maxPrice: "",
      inStock: "",
    });
  };


  /* =========================
     WISHLIST TOGGLE
  ========================= */

  const handleWishlistToggle =
    async (productId) => {
      if (
        !isAuthenticated ||
        user?.role !== "CUSTOMER"
      ) {
        return;
      }

      if (
        wishlistUpdatingId !==
        null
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


  const hasFilters =
    filters.keyword !== "" ||
    filters.categoryId !== "" ||
    filters.minPrice !== "" ||
    filters.maxPrice !== "" ||
    filters.inStock !== "";


  return (
    <main className="products-page">

      {/* =========================
          PAGE HEADING
      ========================= */}

      <section className="products-heading app-container">

        <div>

          <span className="products-eyebrow">
            SHOPSPHERE CATALOG
          </span>

          <h1 className="display-font">
            Explore the sphere.
          </h1>

          <p>
            Search and filter the
            ShopSphere catalog to find
            exactly what belongs in
            your world.
          </p>

        </div>

      </section>


      {/* =========================
          SEARCH + FILTER
      ========================= */}

      <section className="catalog-toolbar app-container">

        <form
          className="catalog-search"
          onSubmit={handleSearch}
        >
          <Search size={19} />

          <input
            type="search"
            placeholder="Search products..."
            value={searchInput}
            onChange={(event) =>
              setSearchInput(
                event.target.value
              )
            }
          />

          <button
            type="submit"
            className="catalog-search-submit"
          >
            Search
          </button>

        </form>


        <button
          className="catalog-filter"
          type="button"
          aria-expanded={
            filtersOpen
          }
          onClick={() =>
            setFiltersOpen(
              (current) =>
                !current
            )
          }
        >
          <SlidersHorizontal
            size={18}
          />

          Filters
        </button>

      </section>


      {/* =========================
          FILTER PANEL
      ========================= */}

      {filtersOpen && (
        <section className="catalog-filters app-container">

          <div className="filter-field">

            <label htmlFor="category">
              Category
            </label>

            <select
              id="category"
              value={
                filters.categoryId
              }
              onChange={(event) =>
                updateFilter(
                  "categoryId",
                  event.target.value
                )
              }
            >
              <option value="">
                All categories
              </option>

              {categories.map(
                (category) => (
                  <option
                    key={
                      category.categoryId
                    }
                    value={
                      category.categoryId
                    }
                  >
                    {category.name}
                  </option>
                )
              )}

            </select>

          </div>


          <div className="filter-field">

            <label htmlFor="minPrice">
              Minimum price
            </label>

            <input
              id="minPrice"
              type="number"
              min="0"
              step="0.01"
              placeholder="₹0"
              value={
                filters.minPrice
              }
              onChange={(event) =>
                updateFilter(
                  "minPrice",
                  event.target.value
                )
              }
            />

          </div>


          <div className="filter-field">

            <label htmlFor="maxPrice">
              Maximum price
            </label>

            <input
              id="maxPrice"
              type="number"
              min="0"
              step="0.01"
              placeholder="Any"
              value={
                filters.maxPrice
              }
              onChange={(event) =>
                updateFilter(
                  "maxPrice",
                  event.target.value
                )
              }
            />

          </div>


          <div className="filter-field">

            <label htmlFor="stock">
              Availability
            </label>

            <select
              id="stock"
              value={
                filters.inStock
              }
              onChange={(event) =>
                updateFilter(
                  "inStock",
                  event.target.value
                )
              }
            >
              <option value="">
                All products
              </option>

              <option value="true">
                In stock
              </option>

              <option value="false">
                Out of stock
              </option>

            </select>

          </div>


          {hasFilters && (
            <button
              type="button"
              className="clear-filters"
              onClick={
                clearFilters
              }
            >
              <X size={16} />

              Clear filters
            </button>
          )}

        </section>
      )}


      {/* =========================
          PRODUCTS
      ========================= */}

      <section className="catalog-content app-container">

        {wishlistError && (
          <div className="catalog-wishlist-error">
            {wishlistError}
          </div>
        )}


        {/* LOADING */}

        {loading && (
          <div className="catalog-state">

            <div className="catalog-loader" />

            <p>
              Loading products...
            </p>

          </div>
        )}


        {/* ERROR */}

        {!loading && error && (
          <div className="catalog-state">

            <h2>
              Couldn't load the catalog
            </h2>

            <p>
              {error}
            </p>

          </div>
        )}


        {/* EMPTY */}

        {!loading &&
          !error &&
          products.length === 0 && (
            <div className="catalog-state">

              <h2>
                No products found
              </h2>

              <p>
                Try changing your search
                or filters.
              </p>

              {hasFilters && (
                <button
                  type="button"
                  className="clear-filters"
                  onClick={
                    clearFilters
                  }
                  style={{
                    marginTop:
                      "18px",
                  }}
                >
                  <X size={16} />

                  Clear filters
                </button>
              )}

            </div>
          )}


        {/* =========================
            RESULTS
        ========================= */}

        {!loading &&
          !error &&
          products.length > 0 && (
            <>

              <div className="catalog-meta">

                <span>
                  {pageData
                    ?.totalElements ??
                    products.length}{" "}
                  products
                </span>

                {pageData &&
                  pageData.totalPages >
                    0 && (
                    <span>
                      Page{" "}
                      {pageData.number +
                        1}{" "}
                      of{" "}
                      {
                        pageData.totalPages
                      }
                    </span>
                  )}

              </div>


              {/* PRODUCT GRID */}

              <div className="product-grid">

                {products.map(
                  (product) => (
                    <ProductCard
                      key={
                        product.productId
                      }
                      product={
                        product
                      }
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


              {/* PAGINATION */}

              {pageData &&
                pageData.totalPages >
                  1 && (
                  <div className="catalog-pagination">

                    <button
                      type="button"
                      disabled={
                        pageData.first
                      }
                      onClick={() =>
                        setPage(
                          (current) =>
                            Math.max(
                              0,
                              current -
                                1
                            )
                        )
                      }
                    >
                      Previous
                    </button>

                    <span>
                      Page{" "}
                      {pageData.number +
                        1}{" "}
                      of{" "}
                      {
                        pageData.totalPages
                      }
                    </span>

                    <button
                      type="button"
                      disabled={
                        pageData.last
                      }
                      onClick={() =>
                        setPage(
                          (current) =>
                            current +
                            1
                        )
                      }
                    >
                      Next
                    </button>

                  </div>
                )}

            </>
          )}

      </section>

    </main>
  );
}

export default ProductsPage;