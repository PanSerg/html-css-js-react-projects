// localStorage loading
export function loadCartFromStorage() {
  const storedCart = localStorage.getItem("cartItems");

  if (storedCart) {
    cartItems = JSON.parse(storedCart);
    updateCartCount();
    renderCart();
  }
}

// localStorage save
export function saveCartToStorage() {
  localStorage.setItem("cartItems", JSON.stringify(cartItems));
}
