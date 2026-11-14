export const isNonDeliverableProduct = (product) =>
  String(product?.subCategory ?? "")
    .toLowerCase()
    .replace(/[^a-z]/g, "") === "nondeliverable";
