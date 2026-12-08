import { type User } from "./users.js";

export type Post = {
  id?: number;
  title: string;
  body: string;
  authorID: NonNullable<User["id"]>;
  tags: string[];
  creationDate: Date;
};

export type CreatePostInput = {
  title: string;
  body: string;
  authorID: NonNullable<User["id"]>;
  tags?: string[];
  creationDate?: Date;
};

let nextId = 1;

export function createPost(input: CreatePostInput): Post {
  return {
    id: nextId++,
    title: input.title,
    body: input.body,
    authorID: input.authorID,
    tags: [...(input.tags ?? [])],
    creationDate: input.creationDate ?? new Date(),
  };
}

export function getPostsByAuthor(
  posts: Post[],
  authorID: NonNullable<User["id"]>
): Post[] {
  return posts.filter((post) => post.authorID === authorID);
}

export function countPostsByAuthor(
  posts: Post[],
  authorID: NonNullable<User["id"]>
): number {
  return getPostsByAuthor(posts, authorID).length;
}