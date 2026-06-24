export const fetchArticles = async () => {
  const result = await fetch(
    "https://alkyetest-738240239910.us-central1.run.app/myapp/list/",
  );
  const data = await result.json();
  return data;
};

export const fetchArticleDetails = async (id) => {
  const result = await fetch(
    `https://alkyetest-738240239910.us-central1.run.app/myapp/list/${id}/`,
  );
  const data = await result.json();
  return data;
};
