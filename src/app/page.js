import { fetchArticles } from "@/services";
import React from "react";
import ArticleList from "./components/ArticleList";

const Home = async () => {
  const articles = await fetchArticles();
  return (
    <>
      <ArticleList articles={articles} />
    </>
  );
};

export default Home;
