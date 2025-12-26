// Корзина
let cart = {
    items: [],
    total: 0
  };
  
  // Цены товаров
  const prices = {
    "Рамен": 150,
    "Кимпаб": 200,
    "Соджу": 350,
    "Чипсы": 120,
    "Банановое молоко": 90,
    "Мармелад": 80,
    "Тток": 150,
    "Кукурузное мороженое": 100,
    "Газированные напитки": 80,
    "Токпокки": 130
  };
  
  // Загрузка корзины из localStorage при старте
  window.onload = function() {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      cart = JSON.parse(savedCart);
      updateCartDisplay();
    }
  };
  
  // Добавление товара в корзину
  function addToCart(productName) {
    cart.items.push(productName);
    cart.total += prices[productName];
  
    // Сохраняем в localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
  
    updateCartDisplay();
    alert(productName + " добавлен в корзину!");
  }
  
  // Обновление отображения корзины
  function updateCartDisplay() {
    const cartCountElem = document.getElementById('cart-count');
    if (cartCountElem) {
      cartCountElem.innerText = `${cart.items.length} (₸${cart.total})`;
    }
  }
  
  // Очистка корзины (по желанию)
  function clearCart() {
    cart.items = [];
    cart.total = 0;
    localStorage.removeItem('cart');
    updateCartDisplay();
    alert("Корзина очищена!");
  }
  