const prodcutsContainer = document.getElementById("products");
const statusEl = document.getElementById("status");
const sortSelect = document.getElementById("sort");
const filterSelect = document.getElementById("filter");
const body = document.getElementById("body");

const modal = document.createElement("div");
modal.classList.add("modal");

let products = [];
let currentSort = "";
let currentFilter = "all";

const fetchProducts = async () => {
  try {
    const response = await fetch("https://fakestoreapi.com/products");
    products = await response.json();
    statusEl.style.display = "none";
    renderProducts(products);
  } catch (error) {
    console.error("error");
  }
};

const renderProducts = (list) => {
  prodcutsContainer.innerHTML = "";
  list.map((product, index, array) => {
    const productEl = document.createElement("div");
    productEl.classList.add("product");

    productEl.innerHTML = `
        <img src="${product.image}" alt="${product.title}"/>
        <h3>${product.title}</h3>
        <div class="category">${product.category}</div>
        <div class="price">${product.price}</div>
    `;
    productEl.addEventListener("click", () => {
      renderSingleProductModal(product.id);
    });
    prodcutsContainer.appendChild(productEl);
  });
};

const renderSingleProductModal = async (id) => {
  const response = await fetch(`https://fakestoreapi.com/products/${id}`);
  const singleProduct = await response.json();
  const deleteButton = document.createElement("button");
  deleteButton.textContent = "Delete";
  modal.style.display = "flex";
  modal.innerHTML = `
      <div class="modal-content">
        <img src="${singleProduct.image}" alt="${singleProduct.title}"/>
        <h3>${singleProduct.title}</h3>
        <div class="category">${singleProduct.category}</div>
        <div class="price">${singleProduct.price}</div>
      </div>
    `;
  modal.appendChild(deleteButton);
  body.appendChild(modal);

  deleteButton.addEventListener("click", async (event) => {
    event.stopPropagation();
    const response = await fetch(`https://fakestoreapi.com/products/${id}`, {
      method: "DELETE",
    });

    const result = await response.json();
    if (result?.id) {
      let remainingProducts = [...products];
      remainingProducts = remainingProducts.filter((item) => item.id !== id);
      renderProducts(remainingProducts);
      modal.style.display = "none";
    }
  });
};

const applyFilterAndSort = () => {
  let result = [...products];

  if (currentFilter !== "all") {
    result = result.filter((prod) => prod.category === currentFilter);
  }

  if (currentSort === "price-asc") {
    result.sort((a, b) => a.price - b.price);
  } else if (currentSort === "price-desc") {
    result.sort((a, b) => b.price - a.price);
  } else if (currentSort === "title-asc") {
    result.sort((a, b) => a.title.localeCompare(b.title));
  } else if (currentSort === "title-desc") {
    result.sort((a, b) => b.title.localeCompare(a.title));
  }
  renderProducts(result);
};

sortSelect.addEventListener("change", (event) => {
  currentSort = event.target.value;
  applyFilterAndSort();
});

filterSelect.addEventListener("change", (event) => {
  currentFilter = event.target.value;
  applyFilterAndSort();
});

modal.addEventListener("click", () => {
  modal.style.display = "none";
});

fetchProducts();

// const renderProducts = (products) => {
//   prodcutsContainer.innerHTML = "";
//   products.map((product, index, array) => {
//     const productEl = document.createElement("div");
//     productEl.classList.add("product");

//     const image = document.createElement("img");
//     image.src = product.image;
//     image.alt = product.title;

//     const title = document.createElement("h3");
//     title.textContent = product.title;

//     productEl.appendChild(image);
//     productEl.appendChild(title);

//     prodcutsContainer.appendChild(productEl);
//   });
// };
