import Image from "next/image";
import React from "react";

const Logo = ({ url }) => {
  return (
    <div className="mt-[70px] md:mt-[135px] mb-[34px]">
      <div className="flex justify-center items-center">
        <Image src={url} alt="Logo" width={127} height={59} />
      </div>
    </div>
  );
};

export default Logo;
