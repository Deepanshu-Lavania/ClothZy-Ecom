import { useContext } from "react";
import { shopDataContext } from "../context/ShopContext";
import { useNavigate } from "react-router-dom";

function Card({ name, image, id, price }) {
  const { currency } = useContext(shopDataContext);
  const navigate = useNavigate();

  return (
    <div
      className="w-full max-w-[250px] bg-[#ffffff0a] border border-[#80808049] rounded-lg cursor-pointer hover:shadow-md transition-transform duration-200 hover:scale-[1.015] overflow-hidden"
      onClick={() => navigate(`/productdetail/${id}`)}
    >
      <div className="w-full aspect-[3/4] bg-[#ffffff10]">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover rounded-t-lg"
        />
      </div>
      <div className="p-2">
        <p className="text-[#c3f6fa] text-[14px] font-medium leading-[1.2] truncate">
          {name}
        </p>
        <p className="text-[#f3fafa] text-[13px] font-semibold mt-1">
          {currency} {price}
        </p>
      </div>
    </div>
  );
}

export default Card;
