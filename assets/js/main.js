// === Product Data with BRAND ===
const products = [
  {
    id: 1,
    title: "Air Boost Ultra",
    category: "Men's Running",
    price: 179.99,
    oldPrice: 220,
    color: "black",
    size: [7, 8, 9, 10],
    sale: true,
    rating: 4.5,
    brand: "nike",
    img: "https://image-cdn.hypb.st/https%3A%2F%2Fbae.hypebeast.com%2Ffiles%2F2021%2F03%2Fbest-running-shoes-for-women-workout-sneakers-nike-react-flyknit-adidas-ultraboost-asics-14.jpg?w=1260&cbr=1&q=90&fit=max",
    link: "product1.html",
  },
  {
    id: 2,
    title: "Ultraboost 5X",
    category: "Unisex",
    price: 199.99,
    oldPrice: null,
    color: "white",
    size: [7, 8, 9],
    sale: false,
    rating: 5,
    brand: "adidas",
    img: "https://vader-prod.s3.amazonaws.com/1759249404-adidas-ultraboost-5x-001-68dc03e3d1df2.jpg",
    link: "product2.html",
  },
  {
    id: 3,
    title: "Clifton 9",
    category: "Men's Running",
    price: 149.99,
    oldPrice: 180,
    color: "red",
    size: [8, 9, 10],
    sale: true,
    rating: 4.8,
    brand: "hoka",
    img: "https://cdn.fleetfeet.com/a:2.4-f:cover-w:1440/assets/HOKA-Clifton-7-Profile.png?s=c060e130",
    link: "product3.html",
  },
  {
    id: 4,
    title: "Velocity NITRO 4",
    category: "Women's Running",
    price: 139.99,
    oldPrice: null,
    color: "blue",
    size: [7, 8, 9],
    sale: false,
    rating: 4.7,
    brand: "puma",
    img: "https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_500,h_500/global/311141/06/fnd/SEA/fmt/png/Velocity-NITRO%E2%84%A2-4-Running-Shoes-Women",
    link: "product4.html",
  },
  {
    id: 5,
    title: "Neo Vista 3",
    category: "Men's",
    price: 189.99,
    oldPrice: 220,
    color: "black",
    size: [8, 9, 10],
    sale: true,
    rating: 4.9,
    brand: "mizuno",
    img: "https://cdn.fleetfeet.com/a:1.3333333333333-f:cover-w:1200/assets/Mizuno-Neo-Vista-3.jpg?s=c4873ce3",
    link: "product5.html",
  },
  {
    id: 6,
    title: "Pegasus 41",
    category: "Women's Running",
    price: 139.99,
    oldPrice: null,
    color: "white",
    size: [7, 8],
    sale: false,
    rating: 4.6,
    brand: "nike",
    img: "https://storage.googleapis.com/bitr-cdn/wp-content/uploads/2024/05/nike-pegasus-41-two-shoes.jpg",
    link: "product6.html",
  },
  {
    id: 7,
    title: "Adizero Adios",
    category: "Unisex Racing",
    price: 129.99,
    oldPrice: 160,
    color: "red",
    size: [8, 9],
    sale: true,
    rating: 4.4,
    brand: "adidas",
    img: "https://hips.hearstapps.com/vader-prod.s3.amazonaws.com/1758829663-adidas-evo-sl10505-preview-maxwidth-3000-maxheight-3000-ppi-300-quality-75-685193304acc4.jpg?crop=1xw:1xh;center,top&resize=980:*",
    link: "product7.html",
  },
  {
    id: 8,
    title: "Rocket X 2",
    category: "Men's Racing",
    price: 249.99,
    oldPrice: 280,
    color: "blue",
    size: [9, 10],
    sale: true,
    rating: 5,
    brand: "hoka",
    img: "https://www.alastairrunning.com/content/images/size/w1600/2025/07/Mizuno-Neo-Vista-2-Review.webp",
    link: "product8.html",
  },
  {
    id: 9,
    title: "Deviate NITRO Elite",
    category: "Women's",
    price: 219.99,
    oldPrice: null,
    color: "black",
    size: [7, 8, 9],
    sale: false,
    rating: 4.8,
    brand: "puma",
    img: "https://solewhat.com/cdn/shop/files/M1906REU_01_666918d0-6271-4dfa-8506-a73b1a82131a.jpg?v=1757563514",
    link: "product9.html",
  },
  {
    id: 10,
    title: "Wave Rebellion Pro",
    category: "Unisex",
    price: 239.99,
    oldPrice: 280,
    color: "white",
    size: [8, 9, 10],
    sale: true,
    rating: 4.9,
    brand: "mizuno",
    img: "https://runtothefinish.com/wp-content/uploads/2025/01/Nike-Zoomfly-6-Review-1024x632.jpg",
    link: "product10.html",
  },
  {
    id: 11,
    title: "ZoomX Vaporfly",
    category: "Men's Racing",
    price: 259.99,
    oldPrice: null,
    color: "red",
    size: [9, 10],
    sale: false,
    rating: 5,
    brand: "nike",
    img: "https://i.ebayimg.com/images/g/S8QAAOSwGN5nCAq1/s-l1200.png",
    link: "product11.html",
  },
  {
    id: 12,
    title: "Solarboost 6",
    category: "Women's",
    price: 159.99,
    oldPrice: 190,
    color: "blue",
    size: [7, 8, 9],
    sale: true,
    rating: 4.5,
    brand: "adidas",
    img: "https://brand.assets.adidas.com/image/upload/v1741640449/edi_ss25_howtochoosearunningshoe_blog_image_02_16bed18df6.jpg",
    link: "product12.html",
  },
];

// === Render Stars ===
function renderStars(rating) {
  let stars = "";
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(rating)) stars += '<i class="bi bi-star-fill"></i>';
    else if (i === Math.ceil(rating) && rating % 1 !== 0)
      stars += '<i class="bi bi-star-half"></i>';
    else stars += '<i class="bi bi-star"></i>';
  }
  return stars;
}

// === Create Product Card ===
// function createCard(product) {
//   return `
//           <div class="col-12 col-sm-6  col-md-3 product-item"
//                data-brand="${product.brand}"
//                data-color="${product.color}"
//                data-size="${product.size.join(",")}"
//                data-price="${product.price}">
//             <a href="${product.link}" class="text-decoration-none">
//               <div class="product-card position-relative">
//                 ${product.sale ? '<span class="badge-sale">SALE</span>' : ""}
//                 <img src="${
//                   product.img
//                 }" class="product-img w-100  rounded-4" alt="${product.title}">

//                 <div class="overlay">
//                   <div class="social-icons">
//                     <a href="https://www.facebook.com/share/1Kdu76f2Yj/?mibextid=wwXIfr" target="_blank" class="social-icon"><i class="bi bi-facebook"></i></a>
//                     <a href="https://www.instagram.com/tiny.storekh/" target="_blank" class="social-icon"><i class="bi bi-instagram"></i></a>
//                     <a href="https://www.tiktok.com/@tinystorekh" target="_blank" class="social-icon"><i class="bi bi-tiktok"></i></a>
//                     <a href="https://t.me" target="_blank" class="social-icon"><i class="bi bi-telegram"></i></a>
//                   </div>
//                 </div>

//                 <div class="product-info">
//                   <div class="product-category">${product.category}</div>
//                   <div class="product-title">${product.title}</div>
//                   <div class="d-flex align-items-center mb-2">
//                     <div class="stars me-2">${renderStars(product.rating)}</div>
//                     <small class="text-muted">(${product.rating})</small>
//                   </div>
//                   <div>
//                     <span class="price">$${product.price.toFixed(2)}</span>
//                     ${
//                       product.oldPrice
//                         ? `<span class="old-price">$${product.oldPrice.toFixed(
//                             2
//                           )}</span>`
//                         : ""
//                     }
//                   </div>
//                 </div>
//               </div>
//             </a>
//           </div>
//         `;
// }

function createCard(product) {
  return `
    <div class="col-6 col-md-3 product-item"
         data-brand="${product.brand}"
         data-color="${product.color}"
         data-size="${product.size.join(",")}"
         data-price="${product.price}">
      <a href="${product.link}" class="text-decoration-none">
        <div class="product-card position-relative">
          ${product.sale ? '<span class="badge-sale">SALE</span>' : ""}
          <img src="${product.img}" class="product-img w-100 rounded-4" alt="${
    product.title
  }">
          
          <div class="overlay">
            <div class="social-icons">
              <a href="https://www.facebook.com/share/1Kdu76f2Yj/?mibextid=wwXIfr" target="_blank" class="social-icon"><i class="bi bi-facebook"></i></a>
              <a href="https://www.instagram.com/tiny.storekh/" target="_blank" class="social-icon"><i class="bi bi-instagram"></i></a>
              <a href="https://www.tiktok.com/@tinystorekh" target="_blank" class="social-icon"><i class="bi bi-tiktok"></i></a>
              <a href="https://t.me" target="_blank" class="social-icon"><i class="bi bi-telegram"></i></a>
            </div>
          </div>

          <div class="product-info">
            <div class="product-category">${product.category}</div>
            <div class="product-title">${product.title}</div>
            <div class="d-flex align-items-center mb-2">
              <div class="stars me-2">${renderStars(product.rating)}</div>
              <small class="text-muted">(${product.rating})</small>
            </div>
            <div>
              <span class="price">$${product.price.toFixed(2)}</span>
              ${
                product.oldPrice
                  ? `<span class="old-price">$${product.oldPrice.toFixed(
                      2
                    )}</span>`
                  : ""
              }
            </div>
          </div>
        </div>
      </a>
    </div>
  `;
}
// === Filters State ===
const filters = { brand: "all", color: "all", size: "all", price: "all" };

// === Apply Filters ===
function applyFilters() {
  const items = document.querySelectorAll(".product-item");
  let visible = 0;

  items.forEach((item) => {
    const matchBrand =
      filters.brand === "all" || item.dataset.brand === filters.brand;
    const matchColor =
      filters.color === "all" || item.dataset.color === filters.color;
    const matchSize =
      filters.size === "all" || item.dataset.size.includes(filters.size);
    const price = parseFloat(item.dataset.price);
    let matchPrice = true;

    if (filters.price === "under100") matchPrice = price < 100;
    else if (filters.price === "100-200")
      matchPrice = price >= 100 && price <= 200;
    else if (filters.price === "over200") matchPrice = price > 200;

    const show = matchBrand && matchColor && matchSize && matchPrice;
    item.style.display = show ? "" : "none";
    if (show) visible++;
  });

  document.getElementById("result-count").textContent = visible;
  document.getElementById("no-results").classList.toggle("d-none", visible > 0);
}

// === Render Products ===
function renderProducts() {
  const grid = document.getElementById("product-grid");
  grid.innerHTML = products.map(createCard).join("");
  applyFilters();
}

// === Chip Click Handler ===
document.querySelectorAll(".chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    const group = chip.closest(".filter-group").dataset.filter;
    const value = chip.dataset.value;

    // Deactivate all in group
    chip
      .closest(".filter-group")
      .querySelectorAll(".chip")
      .forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");

    filters[group] = value;
    applyFilters();
  });
});

// === Clear Filters ===
document.getElementById("clear-filters").addEventListener("click", () => {
  document
    .querySelectorAll(".chip")
    .forEach((c) => c.classList.remove("active"));
  document
    .querySelectorAll('.chip[data-value="all"]')
    .forEach((c) => c.classList.add("active"));
  Object.keys(filters).forEach((k) => (filters[k] = "all"));
  applyFilters();
});

// === Init ===
renderProducts();
