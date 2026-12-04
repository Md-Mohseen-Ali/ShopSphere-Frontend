import {
  PackagePlus,
  Pencil,
  Plus,
  Save,
  Trash2,
  X,
} from "lucide-react";

import {
  useEffect,
  useState,
} from "react";

import {
  createCategory,
  createProduct,
  deleteProduct,
  updateProduct,
} from "../../api/adminCatalogApi";

import {
  getCategories,
  getProducts,
} from "../../api/productApi";

import {
  getApiError,
} from "../../utils/getApiError";

import "./AdminCatalogPage.css";


function AdminCatalogPage() {

  /* =========================
     CATEGORY STATE
  ========================= */

  const [
    categoryFormOpen,
    setCategoryFormOpen,
  ] = useState(false);

  const [
    categoryName,
    setCategoryName,
  ] = useState("");

  const [
    creatingCategory,
    setCreatingCategory,
  ] = useState(false);

  const [
    categoryError,
    setCategoryError,
  ] = useState("");

  const [
    categoryMessage,
    setCategoryMessage,
  ] = useState("");


  /* =========================
     CATEGORY LIST STATE
  ========================= */

  const [
    categories,
    setCategories,
  ] = useState([]);

  const [
    loadingCategories,
    setLoadingCategories,
  ] = useState(true);

  const [
    categoriesError,
    setCategoriesError,
  ] = useState("");


  /* =========================
     CREATE PRODUCT STATE
  ========================= */

  const [
    productFormOpen,
    setProductFormOpen,
  ] = useState(false);

  const [
    productForm,
    setProductForm,
  ] = useState({
    name: "",
    sku: "",
    description: "",
    imageUrl: "",
    price: "",
    stockQuantity: "",
    categoryId: "",
  });

  const [
    creatingProduct,
    setCreatingProduct,
  ] = useState(false);

  const [
    productError,
    setProductError,
  ] = useState("");

  const [
    productMessage,
    setProductMessage,
  ] = useState("");


  /* =========================
     PRODUCT LIST STATE
  ========================= */

  const [
    products,
    setProducts,
  ] = useState([]);

  const [
    loadingProducts,
    setLoadingProducts,
  ] = useState(true);

  const [
    productsError,
    setProductsError,
  ] = useState("");


  /* =========================
     EDIT PRODUCT STATE
  ========================= */

  const [
    editingProductId,
    setEditingProductId,
  ] = useState(null);

  const [
    editForm,
    setEditForm,
  ] = useState({
    name: "",
    sku: "",
    description: "",
    imageUrl: "",
    price: "",
    stockQuantity: "",
    categoryId: "",
  });

  const [
    updatingProduct,
    setUpdatingProduct,
  ] = useState(false);

  const [
    editError,
    setEditError,
  ] = useState("");

  /* =========================
   DEACTIVATE PRODUCT STATE
========================= */

const [
  deactivatingProductId,
  setDeactivatingProductId,
] = useState(null);

  /* =========================
     LOAD CATEGORIES
  ========================= */

  const loadCategories = async () => {

    try {

      setLoadingCategories(true);
      setCategoriesError("");

      const response =
        await getCategories();

      setCategories(
        Array.isArray(response.data)
          ? response.data
          : []
      );

    } catch (error) {

      setCategories([]);

      setCategoriesError(
        getApiError(
          error,
          "Unable to load categories"
        )
      );

    } finally {

      setLoadingCategories(false);

    }
  };


  /* =========================
     LOAD PRODUCTS
  ========================= */

  const loadProducts = async () => {

    try {

      setLoadingProducts(true);
      setProductsError("");

      const response =
        await getProducts({
          page: 0,
          size: 50,
        });

      const data = response.data;

      if (Array.isArray(data)) {

        setProducts(data);

      } else {

        setProducts(
          data?.content ?? []
        );

      }

    } catch (error) {

      setProducts([]);

      setProductsError(
        getApiError(
          error,
          "Unable to load products"
        )
      );

    } finally {

      setLoadingProducts(false);

    }
  };


  /* =========================
     INITIAL LOAD
  ========================= */

  useEffect(() => {

    loadCategories();
    loadProducts();

  }, []);


  /* =========================
     CREATE CATEGORY
  ========================= */

  const handleCreateCategory = async (
    event
  ) => {

    event.preventDefault();

    try {

      setCreatingCategory(true);

      setCategoryError("");
      setCategoryMessage("");

      await createCategory({
        name: categoryName.trim(),
      });

      await loadCategories();

      setCategoryName("");

      setCategoryFormOpen(false);

      setCategoryMessage(
        "Category created successfully."
      );

    } catch (error) {

      setCategoryError(
        getApiError(
          error,
          "Unable to create category"
        )
      );

    } finally {

      setCreatingCategory(false);

    }
  };


  /* =========================
     CREATE PRODUCT CHANGE
  ========================= */

  const handleProductChange = (
    event
  ) => {

    const {
      name,
      value,
    } = event.target;

    setProductForm(
      (current) => ({
        ...current,
        [name]: value,
      })
    );
  };


  /* =========================
     CREATE PRODUCT
  ========================= */

  const handleCreateProduct = async (
    event
  ) => {

    event.preventDefault();

    try {

      setCreatingProduct(true);

      setProductError("");
      setProductMessage("");

      const payload = {

        name:
          productForm.name.trim(),

        sku:
          productForm.sku.trim(),

        description:
          productForm.description.trim(),
        imageUrl: productForm.imageUrl.trim() || null,

        price:
          Number(
            productForm.price
          ),

        stockQuantity:
          Number(
            productForm.stockQuantity
          ),

        categoryId:
          Number(
            productForm.categoryId
          ),
      };

      await createProduct(payload);

      await loadProducts();

      setProductForm({
        name: "",
        sku: "",
        description: "",
        imageUrl: "",
        price: "",
        stockQuantity: "",
        categoryId: "",
      });

      setProductFormOpen(false);

      setProductMessage(
        "Product created successfully."
      );

    } catch (error) {

      setProductError(
        getApiError(
          error,
          "Unable to create product"
        )
      );

    } finally {

      setCreatingProduct(false);

    }
  };


  /* =========================
     START EDIT PRODUCT
  ========================= */

  const handleStartEdit = (
    product
  ) => {

    setEditingProductId(
      product.productId
    );

    setEditError("");
    setProductMessage("");

    setEditForm({

      name:
        product.name ?? "",

      sku:
        product.sku ?? "",

      description:
        product.description ?? "",
      imageUrl:
        product.imageUrl ?? "",

      price:
        product.price ?? "",

      stockQuantity:
        product.stockQuantity ?? "",

      categoryId:
        product.categoryId != null
          ? String(
              product.categoryId
            )
          : "",
    });
  };


  /* =========================
     CANCEL EDIT
  ========================= */

  const handleCancelEdit = () => {

    setEditingProductId(null);

    setEditError("");

    setEditForm({
      name: "",
      sku: "",
      description: "",
      imageUrl: "",
      price: "",
      stockQuantity: "",
      categoryId: "",
    });
  };


  /* =========================
     EDIT FORM CHANGE
  ========================= */

  const handleEditChange = (
    event
  ) => {

    const {
      name,
      value,
    } = event.target;

    setEditForm(
      (current) => ({
        ...current,
        [name]: value,
      })
    );
  };


  /* =========================
     UPDATE PRODUCT
  ========================= */

  const handleUpdateProduct = async (
    event
  ) => {

    event.preventDefault();

    if (editingProductId == null) {
      return;
    }

    try {

      setUpdatingProduct(true);

      setEditError("");
      setProductMessage("");

      /*
       * SKU is intentionally NOT sent.
       *
       * Current backend UpdateProductRequest
       * does not support updating SKU.
       */

      const payload = {

        name:
          editForm.name.trim(),

        description:
          editForm.description.trim(),
        imageUrl: editForm.imageUrl.trim() || null,

        price:
          Number(
            editForm.price
          ),

        stockQuantity:
          Number(
            editForm.stockQuantity
          ),

        categoryId:
          Number(
            editForm.categoryId
          ),
      };

      await updateProduct(
        editingProductId,
        payload
      );

      await loadProducts();

      handleCancelEdit();

      setProductMessage(
        "Product updated successfully."
      );

    } catch (error) {

      setEditError(
        getApiError(
          error,
          "Unable to update product"
        )
      );

    } finally {

      setUpdatingProduct(false);

    }
  };

  /* =========================
   DEACTIVATE PRODUCT
========================= */

const handleDeactivateProduct = async (
  product
) => {

  const confirmed =
    window.confirm(
      `Deactivate "${product.name}"?\n\n` +
      "This product will no longer appear in the storefront."
    );

  if (!confirmed) {
    return;
  }

  try {

    setDeactivatingProductId(
      product.productId
    );

    setProductError("");
    setProductMessage("");

    await deleteProduct(
      product.productId
    );

    await loadProducts();

    setProductMessage(
      "Product deactivated successfully."
    );

  } catch (error) {

    setProductError(
      getApiError(
        error,
        "Unable to deactivate product"
      )
    );

  } finally {

    setDeactivatingProductId(null);

  }
};


  return (
    <section className="admin-catalog-page">

      {/* =========================
          HEADER
      ========================= */}

      <header className="admin-page-header">

        <div>

          <span>
            CATALOG MANAGEMENT
          </span>

          <h1>
            Catalog
          </h1>

          <p>
            Manage ShopSphere categories
            and products from the admin
            console.
          </p>

        </div>


        <div className="admin-page-actions">

          <button
            type="button"
            className="admin-secondary-button"
            onClick={() => {

              setCategoryFormOpen(
                (current) => !current
              );

              setCategoryError("");
              setCategoryMessage("");

            }}
          >

            {categoryFormOpen ? (
              <X size={17} />
            ) : (
              <Plus size={17} />
            )}

            {categoryFormOpen
              ? "Close"
              : "New category"}

          </button>


          <button
            type="button"
            className="admin-primary-button"
            onClick={() => {

              setProductFormOpen(
                (current) => !current
              );

              setProductError("");
              setProductMessage("");

            }}
          >

            {productFormOpen ? (
              <X size={17} />
            ) : (
              <PackagePlus size={17} />
            )}

            {productFormOpen
              ? "Close"
              : "New product"}

          </button>

        </div>

      </header>


      {/* =========================
          CATALOG GRID
      ========================= */}

      <div className="admin-catalog-grid">


        {/* =========================
            CATEGORIES
        ========================= */}

        <article className="admin-catalog-panel">

          <div className="admin-panel-heading">

            <span>
              CATEGORIES
            </span>

            <h2>
              Product categories
            </h2>

            <p>
              Organize products into
              catalog categories.
            </p>

          </div>


          {categoryMessage && (

            <div className="admin-catalog-success">

              {categoryMessage}

            </div>

          )}


          {categoryFormOpen && (

            <form
              className="admin-category-form"
              onSubmit={
                handleCreateCategory
              }
            >

              <label>

                <span>
                  Category name
                </span>

                <input
                  type="text"
                  value={
                    categoryName
                  }
                  onChange={(event) =>
                    setCategoryName(
                      event.target.value
                    )
                  }
                  placeholder="e.g. Smartphones"
                  required
                />

              </label>


              {categoryError && (

                <p className="admin-catalog-error">

                  {categoryError}

                </p>

              )}


              <button
                type="submit"
                className="admin-primary-button"
                disabled={
                  creatingCategory ||
                  !categoryName.trim()
                }
              >

                <Plus size={17} />

                {creatingCategory
                  ? "Creating..."
                  : "Create category"}

              </button>

            </form>

          )}


          <div className="admin-category-list">

            {loadingCategories ? (

              <p className="admin-catalog-muted">
                Loading categories...
              </p>

            ) : categoriesError ? (

              <p className="admin-catalog-error">
                {categoriesError}
              </p>

            ) : categories.length === 0 ? (

              <p className="admin-catalog-muted">
                No categories available.
              </p>

            ) : (

              categories.map(
                (category) => (

                  <div
                    key={
                      category.categoryId
                    }
                    className="admin-category-item"
                  >

                    <div>

                      <strong>
                        {category.name}
                      </strong>

                      {category.description && (

                        <span>
                          {
                            category.description
                          }
                        </span>

                      )}

                    </div>

                  </div>

                )
              )

            )}

          </div>

        </article>


        {/* =========================
            PRODUCTS
        ========================= */}

        <article className="admin-catalog-panel">

          <div className="admin-panel-heading">

            <span>
              PRODUCTS
            </span>

            <h2>
              Product inventory
            </h2>

            <p>
              Create, update and remove
              products from the storefront.
            </p>

          </div>


          {productMessage && (

            <div className="admin-catalog-success">

              {productMessage}

            </div>

          )}


          {/* =========================
              CREATE PRODUCT FORM
          ========================= */}

          {productFormOpen && (

            <form
              className="admin-product-form"
              onSubmit={
                handleCreateProduct
              }
            >

              <label>

                <span>
                  Product name
                </span>

                <input
                  type="text"
                  name="name"
                  value={
                    productForm.name
                  }
                  onChange={
                    handleProductChange
                  }
                  placeholder="e.g. iPhone 13"
                  required
                />

              </label>


              <label>

                <span>
                  SKU
                </span>

                <input
                  type="text"
                  name="sku"
                  value={
                    productForm.sku
                  }
                  onChange={
                    handleProductChange
                  }
                  placeholder="e.g. IPHONE-13-001"
                  maxLength={50}
                  required
                />

              </label>


              <label>

                <span>
                  Description
                </span>

                <textarea
                  name="description"
                  value={
                    productForm.description
                  }
                  onChange={
                    handleProductChange
                  }
                  rows="4"
                  placeholder="Product description"
                />

              </label>

              <label>
                <span>Product image URL</span>
                <input
                  type="url"
                  name="imageUrl"
                  value={productForm.imageUrl}
                  onChange={handleProductChange}
                  placeholder="https://example.com/product.webp"
                />
                <small>Use a direct HTTPS image URL. Leave blank to show the placeholder.</small>
              </label>


              <div className="admin-product-form-row">

                <label>

                  <span>
                    Price
                  </span>

                  <input
                    type="number"
                    name="price"
                    value={
                      productForm.price
                    }
                    onChange={
                      handleProductChange
                    }
                    min="0.01"
                    step="0.01"
                    placeholder="49999"
                    required
                  />

                </label>


                <label>

                  <span>
                    Stock quantity
                  </span>

                  <input
                    type="number"
                    name="stockQuantity"
                    value={
                      productForm.stockQuantity
                    }
                    onChange={
                      handleProductChange
                    }
                    min="0"
                    step="1"
                    placeholder="10"
                    required
                  />

                </label>

              </div>


              <label>

                <span>
                  Category
                </span>

                <select
                  name="categoryId"
                  value={
                    productForm.categoryId
                  }
                  onChange={
                    handleProductChange
                  }
                  disabled={
                    loadingCategories
                  }
                  required
                >

                  <option value="">

                    {loadingCategories
                      ? "Loading categories..."
                      : "Select category"}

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

              </label>


              {categoriesError && (

                <p className="admin-catalog-error">

                  {categoriesError}

                </p>

              )}


              {productError && (

                <p className="admin-catalog-error">

                  {productError}

                </p>

              )}


              <button
                type="submit"
                className="admin-primary-button"
                disabled={
                  creatingProduct ||
                  loadingCategories ||
                  !productForm.name.trim() ||
                  !productForm.sku.trim() ||
                  !productForm.price ||
                  productForm.stockQuantity === "" ||
                  !productForm.categoryId
                }
              >

                <PackagePlus size={17} />

                {creatingProduct
                  ? "Creating..."
                  : "Create product"}

              </button>

            </form>

          )}

{productError && !productFormOpen && (
  <p className="admin-catalog-error">
    {productError}
  </p>
)}
          {/* =========================
              PRODUCT INVENTORY
          ========================= */}

          <div className="admin-product-list">

            {loadingProducts ? (

              <div className="admin-catalog-placeholder">
                Loading products...
              </div>

            ) : productsError ? (

              <div className="admin-catalog-placeholder">

                <p className="admin-catalog-error">
                  {productsError}
                </p>

              </div>

            ) : products.length === 0 ? (

              <div className="admin-catalog-placeholder">
                No products available.
              </div>

            ) : (

              products.map(
                (product) => (

                  <div
                    key={
                      product.productId
                    }
                    className="admin-product-item"
                  >

                    {editingProductId ===
                    product.productId ? (

                      /* =========================
                         EDIT FORM
                      ========================= */

                      <form
                        className="admin-product-edit-form"
                        onSubmit={
                          handleUpdateProduct
                        }
                      >

                        <div className="admin-product-edit-heading">

                          <div>

                            <strong>
                              Edit product
                            </strong>

                            <span>
                              SKU: {editForm.sku}
                            </span>

                          </div>


                          <button
                            type="button"
                            className="admin-edit-close-button"
                            onClick={
                              handleCancelEdit
                            }
                            disabled={
                              updatingProduct
                            }
                            aria-label="Cancel editing"
                          >

                            <X size={16} />

                          </button>

                        </div>


                        <label>

                          <span>
                            Product name
                          </span>

                          <input
                            type="text"
                            name="name"
                            value={
                              editForm.name
                            }
                            onChange={
                              handleEditChange
                            }
                            required
                          />

                        </label>


                        <label>

                          <span>
                            SKU
                          </span>

                          <input
                            type="text"
                            value={
                              editForm.sku
                            }
                            readOnly
                            disabled
                          />

                        </label>


                        <label>

                          <span>
                            Description
                          </span>

                          <textarea
                            name="description"
                            value={
                              editForm.description
                            }
                            onChange={
                              handleEditChange
                            }
                            rows="4"
                          />

                        </label>

                        <label>
                          <span>Product image URL</span>
                          <input
                            type="url"
                            name="imageUrl"
                            value={editForm.imageUrl}
                            onChange={handleEditChange}
                            placeholder="https://example.com/product.webp"
                          />
                          <small>Use a direct HTTPS image URL. Leave blank to remove the image.</small>
                        </label>


                        <div className="admin-product-form-row">

                          <label>

                            <span>
                              Price
                            </span>

                            <input
                              type="number"
                              name="price"
                              value={
                                editForm.price
                              }
                              onChange={
                                handleEditChange
                              }
                              min="0.01"
                              step="0.01"
                              required
                            />

                          </label>


                          <label>

                            <span>
                              Stock quantity
                            </span>

                            <input
                              type="number"
                              name="stockQuantity"
                              value={
                                editForm.stockQuantity
                              }
                              onChange={
                                handleEditChange
                              }
                              min="0"
                              step="1"
                              required
                            />

                          </label>

                        </div>


                        <label>

                          <span>
                            Category
                          </span>

                          <select
                            name="categoryId"
                            value={
                              editForm.categoryId
                            }
                            onChange={
                              handleEditChange
                            }
                            disabled={
                              loadingCategories
                            }
                            required
                          >

                            <option value="">
                              Select category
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

                        </label>


                        {editError && (

                          <p className="admin-catalog-error">
                            {editError}
                          </p>

                        )}


                        <div className="admin-product-edit-actions">

                          <button
                            type="button"
                            className="admin-secondary-button"
                            onClick={
                              handleCancelEdit
                            }
                            disabled={
                              updatingProduct
                            }
                          >

                            <X size={16} />
                            Cancel

                          </button>


                          <button
                            type="submit"
                            className="admin-primary-button"
                            disabled={
                              updatingProduct ||
                              loadingCategories ||
                              !editForm.name.trim() ||
                              !editForm.price ||
                              editForm.stockQuantity === "" ||
                              !editForm.categoryId
                            }
                          >

                            <Save size={16} />

                            {updatingProduct
                              ? "Saving..."
                              : "Save changes"}

                          </button>

                        </div>

                      </form>

                    ) : (

                      <>
                        {/* PRODUCT INFO */}

                        <div className="admin-product-item-info">

                          <strong>
                            {product.name}
                          </strong>

                          <span>
                            SKU:{" "}
                            {product.sku}
                          </span>

                          <span>

                            {product.categoryName
                              ? product.categoryName
                              : "Uncategorized"}

                          </span>

                        </div>


                        {/* PRICE / STOCK / EDIT */}

                        <div className="admin-product-item-actions">

                          <div className="admin-product-item-meta">

                            <strong>

                              ₹
                              {Number(
                                product.price
                              ).toLocaleString(
                                "en-IN"
                              )}

                            </strong>

                            <span>

                              Stock:{" "}
                              {
                                product.stockQuantity
                              }

                            </span>

                          </div>


                         <div className="admin-product-row-buttons">

  <button
    type="button"
    className="admin-product-edit-button"
    onClick={() =>
      handleStartEdit(product)
    }
    disabled={
      deactivatingProductId ===
      product.productId
    }
  >
    <Pencil size={15} />
    Edit
  </button>


  <button
    type="button"
    className="admin-product-deactivate-button"
    onClick={() =>
      handleDeactivateProduct(product)
    }
    disabled={
      deactivatingProductId ===
      product.productId
    }
  >
    <Trash2 size={15} />

    {deactivatingProductId ===
    product.productId
      ? "Deactivating..."
      : "Deactivate"}
  </button>

</div>

                        </div>
                      </>

                    )}

                  </div>

                )
              )

            )}

          </div>

        </article>

      </div>

    </section>
  );
}


export default AdminCatalogPage;