"use client";
import { useRouter } from "next/navigation";
import React from "react";

const ArticleCard = ({ articleDetails }) => {
  const router = useRouter();
  return (
    <div
      onClick={() => router.push(`/article/${articleDetails.id}`)}
      className="cursor-pointer w-full h-[1000px] md:h-[650px] bg-[#F5F5F5] rounded-[32px] p-[40px] md:p-[60px] flex flex-col gap-[16px] bg-no-repeat bg-cover bg-center"
      style={{ backgroundImage: `url(${articleDetails.image_url})` }}
    >
      <div className="flex flex-col gap-[16px] max-w-[80%]">
        <span className="w-fit rounded-full px-[20px] py-[8px] text-white text-[14px] font-medium bg-black">
          {articleDetails.prompt || "Photography"}
        </span>
        <p className="font-medium text-white text-[18px] md:text-[24px] leading-snug drop-shadow-md">
          {articleDetails.title}
        </p>
      </div>
    </div>
  );
};

export default ArticleCard;
