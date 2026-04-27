// types/article.ts
export type Article = {
  _id: string;
  date: string;
  title: string;
  category: string;
  slug: string;
  excerpt?: string;
  content?: string;
};