import logo from "../assets/logo.png";
function Footer() {
  return (
    <div className="w-[100%]  mb-[77px] md:mb-[0px]">
      <div className="w-[100%] h-[100%]  md:mb-[0px] md:pb-[10px] bg-[#dbfcfcec] flex flex-col md:flex-row items-center justify-center md:px-[50px] px-[5px]">
        <div className="md:w-[30%] w-[35%] h-[100%] flex items-start justify-center flex-col gap-[5px]  ">
          <div className="flex items-start justify-start gap-[5px] mt-[10px] md:mt-[40px]">
            <img
              src={logo}
              alt=""
              className="md:w-[40px] md:h-[40px] w-[30px] h-[30px]"
            />
            <p
              className="text-[19px] md:text-[20px] text-[black] "
              style={{ fontFamily: "'Cookie', cursive", fontSize: "36px" }}
            >
              Clothzy
            </p>
          </div>
          <p className="text-[15px] text-[#1e2223] hidden md:block">
            ClothZy is your all-in-one online shopping destination, offering
            top-quality products, unbeatable deals, and fast delivery—all backed
            by trusted service designed to make your life easier every day.
          </p>
          <p className="text-[15px] text-[#1e2223] flex md:hidden">
            Fast. Easy. Reliable. ClothZy Shopping
          </p>
        </div>
        <div className="md:w-[25%] w-[30%] h-[100%] flex  items-center justify-center flex-col text-center">
          <div className="flex items-center justify-center gap-[5px] mt-[10px] md:mt-[40px]">
            <p className="text-[25px] md:text-[20px] text-black font-sans py-2">
              COMPANY
            </p>
          </div>
          <ul>
            <li className="text-[15px] text-[#1e2223] hidden md:block cursor-pointer">
              Home
            </li>
            <li className="text-[15px] text-[#1e2223] cursor-pointer ">
              About us
            </li>
            <li className="text-[15px] text-[#1e2223] hidden md:block cursor-pointer">
              Delivery
            </li>
            <li className="text-[15px] text-[#1e2223] cursor-pointer">
              Privacy Policy
            </li>
          </ul>
        </div>

        <div className="md:w-[25%] w-[40%]  h-[100%] flex items-center justify-center flex-col text-center ">
          <div className="flex items-center justify-center gap-[5px] mt-[10px] md:mt-[40px]">
            <p className="text-[19px] md:text-[20px] text-black font-sans py-2">
              GET IN TOUCH
            </p>
          </div>
          <ul>
            <li className="text-[15px] text-[#1e2223] ">+91 6397105488</li>
            <li className="text-[15px] text-[#1e2223] ">
              deepanshulavania69@gmail.com
            </li>
            <li className="text-[15px] text-[#1e2223] hidden md:block">
              +1-123-456-7890
            </li>

            <li className="text-[15px] text-[#1e2223] hidden md:block">
              clothzy@gmail.com
            </li>
          </ul>
        </div>
      </div>
      <div className="w-[100%] h-[1px] bg-slate-400"></div>
      <div className="w-[100%] h-full bg-[#dbfcfcec] flex items-center justify-center pb-3">
        Copyright 2025 clothzy@gmail.com - All Rights Reserved
      </div>
    </div>
  );
}

export default Footer;
