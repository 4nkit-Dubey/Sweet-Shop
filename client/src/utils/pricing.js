export const getOptionPrice = (product, size) =>
  product?.prices?.find((option) => option.size === size)?.price ?? product?.price ?? 0;

export const getStartingPrice = (product) => {
  const optionPrices = product?.prices?.map((option) => Number(option.price)).filter(Number.isFinite) ?? [];
  return optionPrices.length ? Math.min(...optionPrices) : Number(product?.price ?? 0);
};
