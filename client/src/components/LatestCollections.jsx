import React, { useContext, useEffect, useState } from "react";
import Title from "./Title";
import { shopDataContext } from "../contexts/ShopContext";
import Card from "./Card";
import Loader from "./Loader";

const LatestCollections = () => {
  const { products } = useContext(shopDataContext);
  const [latestProducts, setLatestProducts] = useState([]);

  useEffect(() => {
    setLatestProducts(products.slice(0, 8));
  }, [products]);

  return (
    <section className="mx-auto w-full max-w-7xl py-12 px-4 sm:px-6 md:py-16 lg:px-8">
      {/* Section header */}
      <div className="text-center mb-10">
        <Title text1="LATEST" text2="COLLECTIONS" />
        <p className="max-w-xl mx-auto text-sm md:text-base text-blue-200/80 leading-relaxed mt-3">
          Pure ingredients, authentic flavor. Order our latest sweets and snacks today!
        </p>
      </div>

      {/* Products grid */}
      {latestProducts.length === 0 ? (
        <Loader message="Loading latest collections..." />
      ) : (
        <div className="grid grid-cols-2 justify-items-center gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4 lg:gap-8">
          {latestProducts.map((item, index) => (
            <Card
              key={item._id ?? index}
              name={item.name}
              image={item.image1}
              id={item._id}
              price={item.price}
              sellingType={item.sellingType}
              subCategory={item.subCategory}
            />
          ))}
        </div>
      )}
    </section>
  );
};

export default LatestCollections;
