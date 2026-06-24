import React from "react";

const Header = ({ title, subTitle }) => {
  return (
    <div className="flex flex-col justify-center items-center">
      <p className="font-bold text-[54px] md:text-[70px] text-[#000000]">{title}</p>
      <p className="text-[18px] md:text-[24px] text-[#6D6D6D]">{subTitle}</p>
    </div>
  );
};

export default Header;
