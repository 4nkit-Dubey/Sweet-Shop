export const PIECE_OPTIONS = ["1pcs"];
export const WEIGHT_OPTIONS = ["100g", "500g", "1kg", "2kg"];

export const getOptionPrices = (sellingType, basePrice, quantities) => {
  const allowedOptions = sellingType === "pieces" ? PIECE_OPTIONS : WEIGHT_OPTIONS;
  if (!["pieces", "weight"].includes(sellingType)) {
    throw new Error("Select a valid selling type.");
  }
  if (
    !Array.isArray(quantities) ||
    quantities.length === 0 ||
    new Set(quantities).size !== quantities.length ||
    quantities.some((size) => !allowedOptions.includes(size))
  ) {
    throw new Error("Select valid quantity options for the selling type.");
  }

  const prices = quantities.map((size) => {
    if (sellingType === "pieces") return { size, price: basePrice };
    const grams = size === "1kg" ? 1000 : size === "2kg" ? 2000 : Number(size.replace("g", ""));
    return { size, price: Math.round((basePrice * grams) / 1000) };
  });
  if (prices.some((option) => option.price < 1)) {
    throw new Error("The selected weight price rounds below ₹1. Increase the price per kg.");
  }
  return prices;
};

export const getPriceForOption = (product, size) =>
  product.prices?.find((option) => option.size === size)?.price ?? product.price;
