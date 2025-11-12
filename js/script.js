// Select all necessary elements
const plusBtns = document.querySelectorAll(".fa-plus-circle");
const minusBtns = document.querySelectorAll(".fa-minus-circle");
const deleteBtns = document.querySelectorAll(".fa-trash-alt");
const heartBtns = document.querySelectorAll(".fa-heart");
const totalDisplay = document.querySelector(".total");

// Function to update total price
function updateTotal() {
  let total = 0;
  const products = document.querySelectorAll(".card-body");

  products.forEach(product => {
    const unitPrice = parseFloat(
      product.querySelector(".unit-price").textContent.replace("$", "")
    );
    const quantity = parseInt(product.querySelector(".quantity").textContent);
    total += unitPrice * quantity;
  });

  totalDisplay.textContent = `${total} $`;
}

// Handle + button
plusBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const quantitySpan = btn.parentElement.querySelector(".quantity");
    let quantity = parseInt(quantitySpan.textContent);
    quantity++;
    quantitySpan.textContent = quantity;
    updateTotal();
  });
});

// Handle - button
minusBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const quantitySpan = btn.parentElement.querySelector(".quantity");
    let quantity = parseInt(quantitySpan.textContent);
    if (quantity > 0) quantity--;
    quantitySpan.textContent = quantity;
    updateTotal();
  });
});

// Handle delete button
deleteBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    btn.closest(".card-body").remove();
    updateTotal();
  });
});

// Handle like button
heartBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    btn.classList.toggle("liked");
    btn.style.color = btn.classList.contains("liked") ? "red" : "black";
  });
});
