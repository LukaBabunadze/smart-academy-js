const prodcutsContainer = document.getElementById("products");
const statusEl = document.getElementById("status");
const sortSelect = document.getElementById("sort");
const filterSelect = document.getElementById("filter");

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
    prodcutsContainer.appendChild(productEl);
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
