import { useContext, useEffect, useState } from "react";
import Title from "./Title";
import { shopDataContext } from "../context/ShopContext";
import Card from "./Card";

function BestSeller() {
  let { products } = useContext(shopDataContext);
  let [bestSeller, setBestSeller] = useState([]);

  useEffect(() => {
    let filterProduct = products.filter((item) => item.bestseller);

    setBestSeller(filterProduct.slice(0, 4));
  }, [products]);
  return (
  
      <>
        <div className="h-[8%] w-[100%] text-center mt-[10px] ">
          <Title text1={"BEST"} text2={"SELLER"} />
          <p className="w-[100%] m-auto text-[13px] md:text-[20px] px-[10px] text-blue-100">
            Tried, Tested, Loved – Discover Our All-Time Best Sellers.
          </p>
        </div>
        <div className="w-full px-4 grid grid-cols-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 mt-4 place-items-center">
          {bestSeller.map((item, index) => (
            <Card
              key={index}
              name={item.name}
              id={item._id}
              price={item.price}
              image={item.image1}
            />
          ))}
        </div>
      </>
  );
}

export default BestSeller;
