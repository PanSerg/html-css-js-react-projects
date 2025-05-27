document.addEventListener("DOMContentLoaded", () => {
  const burgerMenu = document.querySelector(".menu");
  const burgerOverlay = document.querySelector(".burger-overlay");
  const closeBtn = document.querySelector(".burger-close");
  const header = document.querySelector(".header");
  const basketIcon = document.querySelector(".basket");
  const cardOverlay = document.querySelector(".cart-overlay");
  const closeBasket = document.querySelector(".burger-close-bag");

  // burger-menu
  burgerMenu.addEventListener("click", () => {
    burgerOverlay.classList.remove("hidden");
    header.classList.add("burger-open");
  });

  closeBtn.addEventListener("click", () => {
    burgerOverlay.classList.add("hidden");
    header.classList.remove("burger-open");
  });

  // bag-menu
  basketIcon.addEventListener("click", () => {
    cardOverlay.classList.remove("hidden-bag");
    header.classList.add("basket-open");
  });

  closeBasket.addEventListener("click", () => {
    cardOverlay.classList.add("hidden-bag");
    header.classList.remove("basket-open");
  });

  // Loading cards
  const container = document.querySelector(".fox-cards");
  const filterButtons = document.querySelectorAll(".filter-btn");
  let allItems = [];

  fetch("items.json")
    .then((res) => res.json())
    .then((items) => {
      allItems = items;
      renderCards(allItems);

      // Setting the slider values
      const slider = document.getElementById("slider");
      const sliderValue = document.getElementById("slider-value");

      function filterByPrice(maxPrice) {
        const filtered = allItems.filter((item) => item.price <= maxPrice);
        renderCards(filtered);
      }

      slider.addEventListener("change", () => {
        const value = parseInt(slider.value);
        sliderValue.textContent = `Value: $${value}`;
        filterByPrice(value);
      });
    })
    .catch((err) => console.error("Ошибка загрузки:", err));

  function createCard(item) {
    const card = document.createElement("div");
    card.classList.add("fox-card");
    card.innerHTML = `
      <div class="img-wrapper">
        <img src="${item.image}" alt="${item.title}" />
        <button type="button" class="fox-card-btn">
          <div class="btn-content">
            <p class="btn-plus">+</p>
            <p class="btn-text">Add</p>
          </div>
        </button>
      </div>
      <div class="card-data">
        <p class="fox-card-text">${item.title}</p>
        <p class="card-prise">$${item.price.toFixed(2)}</p>
        <img src="${item.ratingImage}" alt="level of star" />
        <p class="card-type">${item.type}</p>
      </div>`;
    return card;
  }

  function renderCards(items) {
    container.innerHTML = "";
    items.forEach((item) => {
      container.appendChild(createCard(item));
    });
    attachAddToCartListeners();
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const type = btn.dataset.type;
      if (type === "All") {
        renderCards(allItems);
      } else {
        const filtered = allItems.filter((item) => item.type === type);
        renderCards(filtered);
      }
    });
  });

  // Adding an item to your cart
  let cartItems = [];

  function updateCartCount() {
    const cartCount = document.querySelector(".cart-count");
    cartCount.textContent = cartItems.length;
  }

  function handleAddToCard(item) {
    cartItems.push(item);
    updateCartCount();
    renderCartItem(item);
    saveCartToStorage();
  }

  function renderCartItem(item) {
    const cartItemsContainer = document.querySelector(".card-item");

    // Create DOM element of the product
    const card = document.createElement("div");
    card.classList.add("fox-card");

    card.innerHTML = `
    <div class="fox-item">
      <div class="card-block">
        <div class="card-img">
          <img src="${item.image}" alt="${item.title}" />
          <div class="card-data">
            <p class="fox-card-text">${item.title}</p>
            <p class="card-prise">$${item.price.toFixed(2)}</p>
          </div>
        </div>
        <div class="count-part">
          <div class="card-count">
            <div class="remove-point">
              <img src="./img/-.svg" alt="minus" />
            </div>
            <div class="button-bag">1</div>
            <div class="add-point">
              <img src="./img/+.svg" alt="plus" />
            </div>
          </div>
          <div class="delete-good">
            <img src="./img/close-circle.svg" alt="close circle" />
            <p class="delete-btn-text">Remove</p>
          </div>
        </div>
      </div>
    </div>
    `;
    cartItemsContainer.appendChild(card);
  }

  function attachAddToCartListeners() {
    const addButtons = document.querySelectorAll(".fox-card-btn");
    addButtons.forEach((btn, index) => {
      btn.addEventListener("click", () => {
        const item = allItems[index];
        handleAddToCard(item);
      });
    });
  }

  // localStorage loading
  function loadCartFromStorage() {
    const storedCart = localStorage.getItem("cartItems");

    if (storedCart) {
      cartItems = JSON.parse(storedCart);
      updateCartCount();
      cartItems.forEach((item) => {
        renderCartItem(item);
      });
    }
  }

  // localStorage save
  function saveCartToStorage() {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }

  loadCartFromStorage();
});
