// frontend/src/utils/formatPrice.js
export const formatPrice = (num) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(
    Math.round(num)
  );
