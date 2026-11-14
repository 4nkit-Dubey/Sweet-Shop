import { useContext, useState } from "react";
import { FaCheck } from "react-icons/fa";
import { toast } from "sonner";
import Nav from "../components/Nav";
import Sidebar from "../components/Sidebar";
import uplodImage from "../assets/uploadImage.jpg";
import { authDataContext } from "../context/AuthContext";
import axios from "axios";
import logger from "../utils/logger.js";

const quantityOptions = ["1pcs", "100g", "500g", "1kg", "2kg"];
const getSellingType = (size) => (size === "1pcs" ? "pieces" : "weight");

// Shared classes so every field looks the same
const labelClass = "mb-1.5 block text-sm font-semibold text-[#a5faf7]";
const fieldClass =
  "w-full rounded-lg border border-white/20 bg-black/30 px-4 py-2.5 text-sm text-white outline-none transition placeholder:text-white/40 focus:border-[#a5faf7] focus:ring-2 focus:ring-[#a5faf7]/30 sm:text-base";

const Add = () => {
  let [image1, setImage1] = useState(false);
  let [image2, setImage2] = useState(false);
  let [image3, setImage3] = useState(false);
  let [image4, setImage4] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Sweets");
  const [subcategory, setSubCategory] = useState("Deliverable");
  const [price, setPrice] = useState("");
  const [sellingType, setSellingType] = useState("");
  const [bestseller, setBestseller] = useState(false);
  const [quantity, setQunatity] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);
  let {serverUrl} = useContext(authDataContext);

  const imageSlots = [
    { id: "image1", file: image1, setFile: setImage1 },
    { id: "image2", file: image2, setFile: setImage2 },
    { id: "image3", file: image3, setFile: setImage3 },
    { id: "image4", file: image4, setFile: setImage4 },
  ];

  const toggleQuantity = (size) => {
    const selectedType = getSellingType(size);
    if (sellingType && sellingType !== selectedType) return;

    if (quantity.includes(size)) {
      const nextQuantity = quantity.filter((item) => item !== size);
      setQunatity(nextQuantity);
      if (nextQuantity.length === 0) setSellingType("");
      return;
    }

    if (!sellingType) setPrice("");
    setSellingType(selectedType);
    setQunatity((current) => [...current, size]);
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    setErrorMessage("");

    if (imageSlots.some(({ file }) => !file)) {
      setErrorMessage("Please upload all four product images.");
      return;
    }

    if (!sellingType || quantity.length === 0) {
      setErrorMessage("Please select at least one product quantity.");
      return;
    }

    setLoading(true);
    try {
      let formData = new FormData();
      formData.append("image1", image1);
      formData.append("image2", image2);
      formData.append("image3", image3);
      formData.append("image4", image4);
      formData.append("name", name);
      formData.append("description", description);
      formData.append("category", category);
      formData.append("subCategory", subcategory);
      formData.append("price", price);
      formData.append("sellingType", sellingType);
      formData.append("bestSeller", bestseller);
      formData.append("quantity", JSON.stringify(quantity));

      let result = await axios.post(serverUrl + "/api/product/addproduct", formData, { withCredentials: true });

      logger.log(result.data);

      if (result.data){
        setName("");
        setDescription("");
        setCategory("Sweets");
        setSubCategory("Deliverable");
        setPrice("");
        setSellingType("");
        setBestseller(false);
        setQunatity([]);
        setImage1(false);
        setImage2(false);
        setImage3(false);
        setImage4(false);
        toast.success("Product added successfully! 🎉");
      }
    } catch (error) {
      logger.error("Error adding product:", error.response?.data || error);
      const errorMsg = error.response?.data?.error ||
          error.response?.data?.message ||
          "Unable to add product. Please try again.";
      setErrorMessage(errorMsg);
      toast.error("Failed to add product. Please try again.");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div
      className="fixed inset-0 overflow-hidden bg-linear-to-br from-[#0c2025] via-[#10282e] to-[#141414]"
    >
      <Nav />
      <Sidebar />

      <main className="absolute bottom-0 left-0 right-0 top-20 overflow-y-auto overflow-x-hidden md:left-[18%] pb-16 md:pb-0">
        <div className="px-4 py-6 sm:px-6 lg:px-10">
          <form
            action=""
            onSubmit={handleAddProduct}
            className="mx-auto w-full max-w-4xl rounded-2xl border-2 border-dashed border-white/50 p-4 shadow-2xl backdrop-blur-sm sm:p-6 lg:p-8"
          >
            {/* Heading */}
            <div className="mb-6 border-b border-dashed border-white/25 pb-4">
              <h1 className="font-serif text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Add product
              </h1>
              <p className="mt-1 text-sm text-white/70">
                Fill in the details below to add a new item to your menu.
              </p>
            </div>

            {/* Images */}
            <div className="mb-6">
              <p className={labelClass}>Upload images</p>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
                {imageSlots.map((slot, index) => (
                  <label
                    key={slot.id}
                    htmlFor={slot.id}
                    className="group relative block aspect-square cursor-pointer overflow-hidden rounded-xl border-2 border-dashed border-white/45 bg-black/30 transition hover:border-white/80"
                  >
                    <img
                      src={
                        slot.file ? URL.createObjectURL(slot.file) : uplodImage
                      }
                      alt={`Product image ${index + 1}`}
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                    <span className="absolute inset-x-0 bottom-0 bg-black/60 py-1 text-center text-xs font-medium text-white">
                      {slot.file ? "Change image" : `Image ${index + 1}`}
                    </span>
                    <input
                      type="file"
                      id={slot.id}
                      accept="image/*"
                      hidden
                      onChange={(e) => slot.setFile(e.target.files[0])}
                    />
                  </label>
                ))}
              </div>
            </div>

            {/* Name */}
            <div className="mb-5">
              <label htmlFor="name" className={labelClass}>
                Product name
              </label>
              <input
                type="text"
                id="name"
                placeholder="e.g. Kaju Katli"
                className={fieldClass}
                onChange={(e) => setName(e.target.value)}
                value={name}
                required
              />
            </div>

            {/* Description */}
            <div className="mb-5">
              <label htmlFor="description" className={labelClass}>
                Product description
              </label>
              <textarea
                id="description"
                rows={4}
                placeholder="Write a short description of the product..."
                className={`${fieldClass} resize-y`}
                onChange={(e) => setDescription(e.target.value)}
                value={description}
                required
              />
            </div>

            {/* Category / Sub category */}
            <div className="mb-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="category" className={labelClass}>
                  Product category
                </label>
                <select
                  id="category"
                  className={fieldClass}
                  onChange={(e) => setCategory(e.target.value)}
                  value={category}
                >
                  <option value="Sweets">Sweets</option>
                  <option value="Snacks">Snacks</option>
                </select>
              </div>

              <div>
                <label htmlFor="subcategory" className={labelClass}>
                  Sub category
                </label>
                <select
                  id="subcategory"
                  className={fieldClass}
                  onChange={(e) => setSubCategory(e.target.value)}
                  value={subcategory}
                >
                  <option value="Deliverable">Deliverable</option>
                  <option value="NON-Deliverable">NON-Deliverable</option>
                </select>
              </div>

            </div>

            {/* Base price */}
            <div className="mb-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="price" className={labelClass}>
                  {sellingType === "weight"
                    ? "Base price per kg (₹)"
                    : sellingType === "pieces"
                      ? "Price per piece (₹)"
                      : "Price (₹) — select a quantity first"}
                </label>
                <input
                  type="number"
                  id="price"
                  min="1"
                  step="1"
                  placeholder={sellingType === "weight" ? "e.g. 450" : "e.g. 50"}
                  className={fieldClass}
                  disabled={!sellingType}
                  onChange={(e) => setPrice(e.target.value)}
                  value={price}
                  required
                />
              </div>
            </div>

            {/* Quantity */}
            <div className="mb-5">
              <p className={labelClass}>Product quantity and selling type</p>
              <div className="flex flex-wrap gap-2 sm:gap-3">
                {quantityOptions.map((size) => {
                  const selected = quantity.includes(size);
                  const optionType = getSellingType(size);
                  const disabled = Boolean(sellingType && sellingType !== optionType);
                  return (
                    <button
                      key={size}
                      type="button"
                      aria-pressed={selected}
                      aria-disabled={disabled}
                      disabled={disabled}
                      onClick={() => toggleQuantity(size)}
                      className={`flex min-w-20 flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg border-2 px-3 py-2 text-sm font-semibold transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a5faf7] focus-visible:ring-offset-2 focus-visible:ring-offset-black/60 active:scale-95 sm:flex-none sm:min-w-22 sm:px-4 ${disabled ? "cursor-not-allowed opacity-35" : ""} ${
                        selected
                          ? "border-[#a5faf7] bg-[#a5faf7] text-[#0c2025] shadow-lg shadow-[#a5faf7]/20"
                          : "border-white/30 bg-black/30 text-white/80 hover:border-white/70 hover:text-white"
                      }`}
                    >
                      {selected && <FaCheck className="text-xs" />}
                      {size}
                    </button>
                  );
                })}
              </div>
              <p className="mt-2 text-xs text-white/60">
                {quantity.length
                  ? `Selected: ${quantity.join(", ")}`
                  : "Choose 1pcs or one or more weight sizes. Pieces and weights cannot be mixed."}
              </p>
              {sellingType === "weight" && quantity.length > 0 && Number(price) > 0 && (
                <p className="mt-2 text-sm font-medium text-[#a5faf7]">
                  Price preview: {quantity.map((size) => {
                    const grams = size === "1kg" ? 1000 : size === "2kg" ? 2000 : Number(size.replace("g", ""));
                    return `${size} ₹${Math.round(Number(price) * grams / 1000)}`;
                  }).join(" · ")}
                </p>
              )}
            </div>

            {/* Bestseller */}
            <label
              htmlFor="checkbox"
              className="mb-6 flex w-full cursor-pointer items-center gap-3 rounded-lg border border-white/20 bg-black/30 px-4 py-3 text-sm font-medium text-white transition hover:border-white/50 sm:w-fit sm:text-base"
            >
              <input
                type="checkbox"
                id="checkbox"
                className="h-5 w-5 cursor-pointer accent-[#a5faf7]"
                checked={bestseller}
                onChange={() => setBestseller((prev) => !prev)}
              />
              Add to bestseller
            </label>

            {/* Submit */}
            {errorMessage && (
              <p className="mb-4 text-sm text-[#a5faf7]" role="alert">
                {errorMessage}
              </p>
            )}
            <button
              type="submit"
              disabled={loading}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-slate-700 px-8 py-3 text-base font-semibold text-white shadow-md ring-1 ring-white/20 transition hover:bg-slate-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a5faf7] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
            >
              {loading && (
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
              )}
              {loading ? "Adding product…" : "Add product"}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
};

export default Add;
