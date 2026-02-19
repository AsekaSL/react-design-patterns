export interface User {
  id: string;
  name: string;
  email: string;
  bio: string;
  avatar?: string;
}

export interface FormData {
  name: string;
  email: string;
  bio: string;
}

export interface Post {
  id: string;
  title: string;
  content: string;
  createdAt: string;
}