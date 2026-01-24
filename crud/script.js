const prodcutsContainer = document.getElementById("products");
const statusEl = document.getElementById("status");
const sortSelect = document.getElementById("sort");
const filterSelect = document.getElementById("filter");
console.log(filterSelect);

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

const sortProducts = (type) => {
  const sortedProducts = [...products];
  if (type === "price-asc") {
    sortedProducts.sort((a, b) => a.price - b.price);
  } else if (type === "price-desc") {
    sortedProducts.sort((a, b) => b.price - a.price);
  } else if (type === "title-asc") {
    sortedProducts.sort((a, b) => a.title.localeCompare(b.title));
  } else if (type === "title-desc") {
    sortedProducts.sort((a, b) => b.title.localeCompare(a.title));
  }
  return sortedProducts;
};

sortSelect.addEventListener("change", (event) => {
  const sorted = sortProducts(event.target.value);
  renderProducts(sorted);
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
