import React, { useContext } from "react";
import { shopDataContext } from "../contexts/ShopContext";
import { useNavigate } from "react-router-dom";

const Card = ({ name, image, id, price, sellingType, subCategory }) => {
  const { currency } = useContext(shopDataContext);
  const navigate = useNavigate();
  const deliveryStatus = String(subCategory ?? "").toLowerCase().replace(/[^a-z]/g, "");
  const isDeliverable = deliveryStatus === "deliverable";
  const isNonDeliverable = deliveryStatus === "nondeliverable";

  return (
    <div
      onClick={() => navigate(`/productdetail/${id}`)}
      className="group flex h-full w-full flex-col bg-white/5 backdrop-blur-sm rounded-2xl overflow-hidden cursor-pointer border border-white/10 hover:border-[#a5faf7]/50 transition-all duration-300 hover:shadow-[0_0_20px_rgba(165,250,247,0.15)] hover:-translate-y-1"
    >
      {/* Image container */}
      <div className="relative w-full aspect-square overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {/* Subtle overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        {(isDeliverable || isNonDeliverable) && (
          <span
            aria-label={isDeliverable ? "Deliverable" : "Non-deliverable"}
            className={`pointer-events-none absolute -right-8 top-4 z-10 flex h-7 w-[150px] rotate-[35deg] items-center justify-center border-y-2 border-white/80 text-[8px] font-extrabold tracking-[0.07em] text-white shadow-md ${
              isDeliverable ? "bg-[#16834f]" : "bg-[#c92f2b]"
            }`}
          >
            {isDeliverable ? "DELIVERABLE" : "NON-DELIVERABLE"}
          </span>
        )}
      </div>

      {/* Card footer */}
      <div className="p-3 md:p-4 flex flex-col gap-1">
        <p className="text-[#c3f6fa] text-sm md:text-base font-semibold leading-tight line-clamp-2">
          {name}
        </p>
        <p className="text-[#a5faf7] text-sm md:text-base font-bold">
          {sellingType === "weight" ? `From ${currency}${price}` : `${currency}${price}`}
        </p>
      </div>
    </div>
  );
};

export default Card;
