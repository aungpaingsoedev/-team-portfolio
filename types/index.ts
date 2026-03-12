export interface IPortfolio {
  id: number;
  title: string;
  description: string;
  cover_photo: string;
  url: string;
  slug: string;
  client_name: string;
  category: string;
  created_at: string;
  updated_at: string;
}

export interface IProduct {
  id: number;
  title: string;
  description: string;
  cover_photo: string;
  url: string;
  slug: string;
  category: string;
  created_at: string;
  updated_at: string;
}

export interface IMember {
  id: number;
  name: string;
  profile_photo: string;
  email: string;
  position: string;
  bio: string;
  social_links: {
    url: string;
    name: string;
  }[];
  created_at: string;
  updated_at: string;
}

export interface IArticle {
  id: number;
  slug: string;
  title: string;
  cover_photo: string;
  description: string;
  content: string;
  member_id: number;
  author: IMember;
  status: boolean;
  created_at: string;
  updated_at: string;
}
