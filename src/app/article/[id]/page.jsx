import { fetchArticles } from "@/services";
import React from "react";

const page = async ({ params }) => {
  const pageParams = await params;
  const articleList = await fetchArticles();
  console.log(pageParams);
  const selectedArticle = articleList.find(
    (article) => article.id == pageParams.id,
  );
  return (
    <div className='mb-[268px]'>
      <img
        className="w-[441px] md:w-full h-[255px] md:h-[1000px]  mt-[48px] md:mt-[88px] md:mb-[89px]"
        src={selectedArticle.image_url}
      />
      <div className="flex flex-col gap-[7px] mx-[52px] lg:mx-[200px] md:max-w-[1328px]">
        <p
          className="w-fit mt-[10px]
p-[3.58_14.31_3.58_14.31]
       rounded-[40px] md:m-[10px] md:px-[40px] md:py-[10px] text-[#fff] text-[8.9px] md:text-[24px] bg-[#000]"
        >
          {selectedArticle.prompt}
        </p>
        <p className="text-[16px] text-black font-medium md:text-[62px]">
          {selectedArticle?.title}
        </p>
        <p className="text-black font-medium mt-8  text-[11px] md:text-[32px]">
          {selectedArticle?.content}
        </p>
      </div>
    </div>
  );
};

export default page;
