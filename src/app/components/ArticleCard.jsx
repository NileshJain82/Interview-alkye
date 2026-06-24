"use client";
import { useRouter } from "next/navigation";
import React from "react";

const ArticleCard = ({ articleDetails }) => {
  const router = useRouter();
  return (
    <div
      onClick={() => router.push(`/article/${articleDetails.id}`)}
      className="cursor-pointer w-[1000px] h-[1000px] bg-[#F5F5F5] w-[auto] h-[auto] p-[95px_69px_95px_69px] flex flex-col gap-[10px] bg-no-repeat bg-cover bg-center"
      style={{ backgroundImage: `url(${articleDetails.image_url})` }}
    >
      {/* <Image src={articleDetails.image_url} height={1000} width={1000} /> */}
      <div className="flex flex-col gap-[7px] max-w-[718px]">
        <p className="w-fit rounded-[40px] m-[10px] px-[40px] py-[10px] text-[#fff] text-[24px] bg-[#000]">
          {articleDetails.prompt}
        </p>
        <p className="font-medium text-white text-[32px] leading-[24px]">
          {articleDetails.title}
        </p>
      </div>
    </div>
  );
};

export default ArticleCard;
