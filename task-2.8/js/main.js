document.addEventListener("DOMContentLoaded", () => {
  const burgerMenu = document.querySelector(".menu");
  const burgerOverlay = document.querySelector(".burger-overlay");
  const closeBtn = document.querySelector(".burger-close");
  const header = document.querySelector(".header");
  const basketIcon = document.querySelector(".basket");
  const cardOverlay = document.querySelector(".cart-overlay");
  const closeBasket = document.querySelector(".burger-close-bag");
  const allFoxesBtn = document.querySelector(".main-button.with-margin");
  const searchInput = document.querySelector(".input-all-items");
  const sliderValue = document.getElementById("slider-value");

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

      if (container) {
        renderCards(allItems);
        attachAddToCartListeners();

        filterButtons.forEach((btn) => {
          btn.addEventListener("click", () => {
            filterButtons.forEach((b) => b.classList.remove("active"));

            btn.classList.add("active");

            const searchInput = document.querySelector(".input-all-items");

            if (searchInput) {
              searchInput.value = "";
            }

            const type = btn.dataset.type;
            // the slider value
            const slider = document.getElementById("slider");
            const maxPrice = slider ? parseInt(slider.value) : Infinity;

            let filteredItems = allItems.filter(
              (item) => item.price <= maxPrice
            );

            if (type !== "All") {
              filteredItems = filteredItems.filter(
                (item) => item.type === type
              );
            }
            document.addEventListener("DOMContentLoaded", () => {
              const burgerMenu = document.querySelector(".menu");
              const burgerOverlay = document.querySelector(".burger-overlay");
              const closeBtn = document.querySelector(".burger-close");
              const header = document.querySelector(".header");
              const basketIcon = document.querySelector(".basket");
              const cardOverlay = document.querySelector(".cart-overlay");
              const closeBasket = document.querySelector(".burger-close-bag");
              const allFoxesBtn = document.querySelector(
                ".main-button.with-margin"
              );
              const searchInput = document.querySelector(".input-all-items");
              const sliderValue = document.getElementById("slider-value");

              slider.dispatchEvent(new Event("input"));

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

                  if (container) {
                    renderCards(allItems);
                    attachAddToCartListeners();

                    filterButtons.forEach((btn) => {
                      btn.addEventListener("click", () => {
                        filterButtons.forEach((b) =>
                          b.classList.remove("active")
                        );

                        btn.classList.add("active");

                        const searchInput =
                          document.querySelector(".input-all-items");

                        if (searchInput) {
                          searchInput.value = "";
                        }

                        const type = btn.dataset.type;
                        // the slider value
                        const slider = document.getElementById("slider");
                        const maxPrice = slider
                          ? parseInt(slider.value)
                          : Infinity;

                        let filteredItems = allItems.filter(
                          (item) => item.price <= maxPrice
                        );

                        if (type !== "All") {
                          filteredItems = filteredItems.filter(
                            (item) => item.type === type
                          );
                        }

                        renderCards(filteredItems);
                      });
                    });
                  }

                  if (searchInput) {
                    searchInput.addEventListener("input", () => {
                      filterButtons.forEach((b) =>
                        b.classList.remove("active")
                      );

                      const searchValue = searchInput.value
                        .trim()
                        .toLowerCase();
                      const slider = document.getElementById("slider");
                      const maxPrice = slider
                        ? parseInt(slider.value)
                        : Infinity;

                      const filteredItems = allItems.filter((item) => {
                        const matchesPrice = item.price <= maxPrice;
                        const matchesSearch = item.type
                          .toLowerCase()
                          .includes(searchValue);
                        return matchesPrice && matchesSearch;
                      });

                      renderCards(filteredItems);
                    });
                  }

                  loadCartFromStorage();
                })
                .catch((err) => console.error("Loading error:", err));

              function createCard(item) {
                const card = document.createElement("div");
                card.classList.add("fox-card");
                card.innerHTML = `
      <div class="img-wrapper">
        <img src="${item.image}" alt="${item.title}" />
        <button type="button" class="fox-card-btn" data-id="${item.id}">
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
                if (!container) return;

                container.innerHTML = "";
                items.forEach((item) => {
                  container.appendChild(createCard(item));
                });
                attachAddToCartListeners();
              }

              // Adding an item to your cart
              let cartItems = [];

              function updateCartCount() {
                const cartCount = document.querySelector(".cart-count");
                const totalQuantity = cartItems.reduce(
                  (sum, item) => sum + item.quantity,
                  0
                );
                cartCount.textContent = totalQuantity;
              }

              function handleAddToCard(item) {
                const existingItem = cartItems.find(
                  (cartItem) => cartItem.id === item.id
                );

                if (existingItem) {
                  existingItem.quantity += 1;
                } else {
                  cartItems.push({ ...item, quantity: 1 });
                }

                updateCartCount();
                saveCartToStorage();
                renderCart();
              }

              function renderCart() {
                const cartItemsContainer = document.querySelector(".card-item");
                if (!cartItemsContainer) return;

                cartItemsContainer.innerHTML = "";

                cartItems.forEach((item) => {
                  const card = document.createElement("div");
                  card.classList.add("fox-card");

                  // Create DOM element of the product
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
              <div class="remove-point" data-id="${item.id}">
                <img src="./img/-.svg" alt="minus" />
              </div>
              <div class="button-bag">${item.quantity}</div>
              <div class="add-point" data-id="${item.id}">
                <img src="./img/+.svg" alt="plus" />
              </div>
            </div>
            <div class="delete-part">
            <div class="delete-good" data-id="${item.id}">
              <img src="./img/close-circle.svg" alt="close circle" />
               </div>
              <div class="delete-btn-text-item">
              <p class="delete-btn-text">Remove</p>
              </div>
           </div>
          </div>
        </div>
      </div>
      `;

                  cartItemsContainer.appendChild(card);
                });

                // add and remove goods by btn
                document.querySelectorAll(".add-point").forEach((btn) => {
                  btn.addEventListener("click", () => {
                    const id = parseInt(btn.dataset.id);
                    const item = cartItems.find((i) => i.id === id);

                    if (item) {
                      item.quantity += 1;
                      updateCartCount();
                      saveCartToStorage();
                      renderCart();
                    }
                  });
                });

                document.querySelectorAll(".remove-point").forEach((btn) => {
                  btn.addEventListener("click", () => {
                    const id = parseInt(btn.dataset.id);
                    const itemIndex = cartItems.findIndex((i) => i.id === id);

                    if (itemIndex !== -1) {
                      if (cartItems[itemIndex].quantity > 1) {
                        cartItems[itemIndex].quantity -= 1;
                      } else {
                        cartItems.splice(itemIndex, 1);
                      }
                      updateCartCount();
                      saveCartToStorage();
                      renderCart();
                    }
                  });
                });

                document.querySelectorAll(".delete-good").forEach((btn) => {
                  btn.addEventListener("click", () => {
                    const id = parseInt(btn.dataset.id);
                    cartItems = cartItems.filter((i) => i.id !== id);
                    updateCartCount();
                    saveCartToStorage();
                    renderCart();
                  });
                });

                // For total price in the bag
                const totalPrice = cartItems.reduce((sum, item) => {
                  return sum + item.price * item.quantity;
                }, 0);

                const priceElement = document.querySelector(
                  ".basket-total-price"
                );
                if (priceElement) {
                  priceElement.textContent = `$${totalPrice.toFixed(2)}`;
                }
              }

              // localStorage loading
              function loadCartFromStorage() {
                const storedCart = localStorage.getItem("cartItems");

                if (storedCart) {
                  cartItems = JSON.parse(storedCart);
                  updateCartCount();
                  renderCart();
                }
              }

              // localStorage save
              function saveCartToStorage() {
                localStorage.setItem("cartItems", JSON.stringify(cartItems));
              }

              loadCartFromStorage();

              // attach handlers to the "Add" buttons
              function attachAddToCartListeners() {
                const buttons = document.querySelectorAll(".fox-card-btn");
                buttons.forEach((button) => {
                  // Remove previous handlers
                  button.replaceWith(button.cloneNode(true));
                });

                const freshButtons = document.querySelectorAll(".fox-card-btn");
                freshButtons.forEach((button) => {
                  // Add goods to the basket
                  button.addEventListener("click", () => {
                    const id = parseInt(button.dataset.id);
                    const selectedItem = allItems.find(
                      (item) => item.id === id
                    );

                    if (selectedItem) {
                      handleAddToCard(selectedItem);
                    }
                  });
                  // Dynamic color for button
                  button.addEventListener("mousedown", () => {
                    button.classList.add("white-press");
                  });
                  button.addEventListener("mouseup", () => {
                    button.classList.remove("white-press");
                  });
                  button.addEventListener("mouseleave", () => {
                    button.classList.remove("white-press");
                  });
                });
              }

              if (allFoxesBtn) {
                allFoxesBtn.addEventListener("click", () => {
                  filterButtons.forEach((btn) =>
                    btn.classList.remove("active")
                  );

                  if (searchInput) {
                    searchInput.value = "";
                  }

                  if (slider) {
                    slider.value = slider.max;

                    if (sliderValue) {
                      sliderValue.textContent = `Value: $${slider.max}`;
                    }
                  }

                  slider.dispatchEvent(new Event("input"));

                  renderCards(allItems);
                });
              }

              const slider = document.getElementById("slider");

              if (slider && sliderValue) {
                slider.addEventListener("change", () => {
                  const maxPrice = parseInt(slider.value);
                  sliderValue.textContent = `Value: $${maxPrice}`;

                  filterButtons.forEach((b) => b.classList.remove("active"));
                  if (searchInput) searchInput.value = "";

                  const filteredItems = allItems.filter(
                    (item) => item.price <= maxPrice
                  );
                  renderCards(filteredItems);
                });
              }
            });

            renderCards(filteredItems);
          });
        });
      }

      if (searchInput) {
        searchInput.addEventListener("input", () => {
          filterButtons.forEach((b) => b.classList.remove("active"));

          const searchValue = searchInput.value.trim().toLowerCase();
          const slider = document.getElementById("slider");
          const maxPrice = slider ? parseInt(slider.value) : Infinity;

          const filteredItems = allItems.filter((item) => {
            const matchesPrice = item.price <= maxPrice;
            const matchesSearch = item.type.toLowerCase().includes(searchValue);
            return matchesPrice && matchesSearch;
          });

          renderCards(filteredItems);
        });
      }

      loadCartFromStorage();
    })
    .catch((err) => console.error("Loading error:", err));

  function createCard(item) {
    const card = document.createElement("div");
    card.classList.add("fox-card");
    card.innerHTML = `
      <div class="img-wrapper">
        <img src="${item.image}" alt="${item.title}" />
        <button type="button" class="fox-card-btn" data-id="${item.id}">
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
    if (!container) return;

    container.innerHTML = "";
    items.forEach((item) => {
      container.appendChild(createCard(item));
    });
    attachAddToCartListeners();
  }

  // Adding an item to your cart
  let cartItems = [];

  function updateCartCount() {
    const cartCount = document.querySelector(".cart-count");
    const totalQuantity = cartItems.reduce(
      (sum, item) => sum + item.quantity,
      0
    );
    cartCount.textContent = totalQuantity;
  }

  function handleAddToCard(item) {
    const existingItem = cartItems.find((cartItem) => cartItem.id === item.id);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cartItems.push({ ...item, quantity: 1 });
    }

    updateCartCount();
    saveCartToStorage();
    renderCart();
  }

  function renderCart() {
    const cartItemsContainer = document.querySelector(".card-item");
    if (!cartItemsContainer) return;

    cartItemsContainer.innerHTML = "";

    cartItems.forEach((item) => {
      const card = document.createElement("div");
      card.classList.add("fox-card");

      // Create DOM element of the product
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
              <div class="remove-point" data-id="${item.id}">
                <img src="./img/-.svg" alt="minus" />
              </div>
              <div class="button-bag">${item.quantity}</div>
              <div class="add-point" data-id="${item.id}">
                <img src="./img/+.svg" alt="plus" />
              </div>
            </div>
            <div class="delete-good" data-id="${item.id}">
              <img src="./img/close-circle.svg" alt="close circle" />
              <p class="delete-btn-text">Remove</p>
            </div>
          </div>
        </div>
      </div>
      `;

      cartItemsContainer.appendChild(card);
    });

    // add and remove goods by btn
    document.querySelectorAll(".add-point").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = parseInt(btn.dataset.id);
        const item = cartItems.find((i) => i.id === id);

        if (item) {
          item.quantity += 1;
          updateCartCount();
          saveCartToStorage();
          renderCart();
        }
      });
    });

    document.querySelectorAll(".remove-point").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = parseInt(btn.dataset.id);
        const itemIndex = cartItems.findIndex((i) => i.id === id);

        if (itemIndex !== -1) {
          if (cartItems[itemIndex].quantity > 1) {
            cartItems[itemIndex].quantity -= 1;
          } else {
            cartItems.splice(itemIndex, 1);
          }
          updateCartCount();
          saveCartToStorage();
          renderCart();
        }
      });
    });

    document.querySelectorAll(".delete-good").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = parseInt(btn.dataset.id);
        cartItems = cartItems.filter((i) => i.id !== id);
        updateCartCount();
        saveCartToStorage();
        renderCart();
      });
    });

    // For total price in the bag
    const totalPrice = cartItems.reduce((sum, item) => {
      return sum + item.price * item.quantity;
    }, 0);

    const priceElement = document.querySelector(".basket-total-price");
    if (priceElement) {
      priceElement.textContent = `$${totalPrice.toFixed(2)}`;
    }
  }

  // localStorage loading
  function loadCartFromStorage() {
    const storedCart = localStorage.getItem("cartItems");

    if (storedCart) {
      cartItems = JSON.parse(storedCart);
      updateCartCount();
      renderCart();
    }
  }

  // localStorage save
  function saveCartToStorage() {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }

  loadCartFromStorage();

  // attach handlers to the "Add" buttons
  function attachAddToCartListeners() {
    const buttons = document.querySelectorAll(".fox-card-btn");
    buttons.forEach((button) => {
      // Remove previous handlers
      button.replaceWith(button.cloneNode(true));
    });

    const freshButtons = document.querySelectorAll(".fox-card-btn");
    freshButtons.forEach((button) => {
      // Add goods to the basket
      button.addEventListener("click", () => {
        const id = parseInt(button.dataset.id);
        const selectedItem = allItems.find((item) => item.id === id);

        if (selectedItem) {
          handleAddToCard(selectedItem);
        }
      });
      // Dynamic color for button
      button.addEventListener("mousedown", () => {
        button.classList.add("white-press");
      });
      button.addEventListener("mouseup", () => {
        button.classList.remove("white-press");
      });
      button.addEventListener("mouseleave", () => {
        button.classList.remove("white-press");
      });
    });
  }

  if (allFoxesBtn) {
    allFoxesBtn.addEventListener("click", () => {
      filterButtons.forEach((btn) => btn.classList.remove("active"));

      if (searchInput) {
        searchInput.value = "";
      }

      if (slider) {
        slider.value = slider.max;

        if (sliderValue) {
          sliderValue.textContent = `Value: $${slider.max}`;
        }
      }

      slider.dispatchEvent(new Event("input"));

      renderCards(allItems);
    });
  }

  const slider = document.getElementById("slider");

  if (slider && sliderValue) {
    slider.addEventListener("change", () => {
      const maxPrice = parseInt(slider.value);
      sliderValue.textContent = `Value: $${maxPrice}`;

      filterButtons.forEach((b) => b.classList.remove("active"));
      if (searchInput) searchInput.value = "";

      const filteredItems = allItems.filter((item) => item.price <= maxPrice);
      renderCards(filteredItems);
    });
  }
});
