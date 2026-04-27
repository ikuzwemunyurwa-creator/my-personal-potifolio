var SELLER_API = {
  // Shop endpoints
  SHOP_URL: "http://localhost:5000/api/shops",
  PRODUCT_URL: "http://localhost:5000/api/products",
  ORDER_URL: "http://localhost:5000/api/orders",
  
  // Get auth headers
  getHeaders: function() {
    var token = getToken();
    return {
      "Content-Type": "application/json",
      "Authorization": "Bearer " + token
    };
  },
  
  // Shop operations
  getMyShop: function(callback) {
    fetch(this.SHOP_URL + "/my-shop", {
      method: "GET",
      headers: this.getHeaders()
    })
    .then(function(response) { return response.json(); })
    .then(callback)
    .catch(function(error) { console.error("Error:", error); });
  },
  
  createShop: function(shopData, callback) {
    fetch(this.SHOP_URL, {
      method: "POST",
      headers: this.getHeaders(),
      body: JSON.stringify(shopData)
    })
    .then(function(response) { return response.json(); })
    .then(callback)
    .catch(function(error) { console.error("Error:", error); });
  },
  
  updateShop: function(shopId, shopData, callback) {
    fetch(this.SHOP_URL + "/" + shopId, {
      method: "PUT",
      headers: this.getHeaders(),
      body: JSON.stringify(shopData)
    })
    .then(function(response) { return response.json(); })
    .then(callback)
    .catch(function(error) { console.error("Error:", error); });
  },
  
  // Product operations
  getMyProducts: function(callback) {
    fetch(this.PRODUCT_URL + "/my-products", {
      method: "GET",
      headers: this.getHeaders()
    })
    .then(function(response) { return response.json(); })
    .then(callback)
    .catch(function(error) { console.error("Error:", error); });
  },
  
  createProduct: function(productData, callback) {
    fetch(this.PRODUCT_URL, {
      method: "POST",
      headers: this.getHeaders(),
      body: JSON.stringify(productData)
    })
    .then(function(response) { return response.json(); })
    .then(callback)
    .catch(function(error) { console.error("Error:", error); });
  },
  
  updateProduct: function(productId, productData, callback) {
    fetch(this.PRODUCT_URL + "/" + productId, {
      method: "PUT",
      headers: this.getHeaders(),
      body: JSON.stringify(productData)
    })
    .then(function(response) { return response.json(); })
    .then(callback)
    .catch(function(error) { console.error("Error:", error); });
  },
  
  deleteProduct: function(productId, callback) {
    fetch(this.PRODUCT_URL + "/" + productId, {
      method: "DELETE",
      headers: this.getHeaders()
    })
    .then(function(response) { return response.json(); })
    .then(callback)
    .catch(function(error) { console.error("Error:", error); });
  },
  
  // Order operations
  getMyOrders: function(callback) {
    fetch(this.ORDER_URL + "/my-orders", {
      method: "GET",
      headers: this.getHeaders()
    })
    .then(function(response) { return response.json(); })
    .then(callback)
    .then(callback)
    .catch(function(error) { console.error("Error:", error); });
  },
  
  updateOrderStatus: function(orderId, status, callback) {
    fetch(this.ORDER_URL + "/" + orderId + "/status", {
      method: "PUT",
      headers: this.getHeaders(),
      body: JSON.stringify({ status: status })
    })
    .then(function(response) { return response.json(); })
    .then(callback)
    .catch(function(error) { console.error("Error:", error); });
  }
};

// Check if user is a seller
function isSeller() {
  var user = getUser();
  return user && user.role === "seller";
}

// Require seller role
function requireSeller() {
  if (!getToken()) {
    window.location.href = getLoginPath();
    return false;
  }
  if (!isSeller()) {
    window.location.href = getIndexPath();
    return false;
  }
  return true;
}

// Get seller dashboard path
function getSellerPath() {
  var depth = window.location.pathname.includes("/pages/") ? "../" : "";
  return depth + "pages/seller.html";
}

// Redirect to seller dashboard
function goToSeller() {
  window.location.href = getSellerPath();
}