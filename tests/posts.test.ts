import { describe, it, expect } from "vitest";
import { createUser, type User } from "../src/users.js";
import {
  createPost,
  getPostsByAuthor,
  countPostsByAuthor,
  type Post,
} from "../src/posts.js";

describe("createPost", () => {
  it("returns an object with the expected shape when tags are provided", () => {
    const user: User = createUser({
      name: "Alice",
      email: "alice@example.com",
    });

    const post: Post = createPost({
      title: "Hello World",
      body: "First post content",
      authorID: user.id!,
      tags: ["news", "intro"],
    });

    expect(post).toEqual({
      id: expect.any(Number),
      title: "Hello World",
      body: "First post content",
      authorID: user.id,
      tags: ["news", "intro"],
      creationDate: expect.any(Date),
    });
  });

  it("defaults tags to an empty array when tags are omitted", () => {
    const post = createPost({
      title: "No Tags Post",
      body: "Content without tags",
      authorID: 1,
    });

    expect(post.tags).toEqual([]);
    expect(post.tags).toHaveLength(0);
  });

  it("assigns sequential IDs to created posts", () => {
    const first = createPost({
      title: "First",
      body: "Body 1",
      authorID: 1,
    });
    const second = createPost({
      title: "Second",
      body: "Body 2",
      authorID: 1,
    });

    expect(second.id).toBe((first.id ?? 0) + 1);
  });
});

describe("getPostsByAuthor", () => {
  const alice = createUser({ name: "Alice", email: "alice@example.com" });
  const bob = createUser({ name: "Bob", email: "bob@example.com" });
  const charlie = createUser({ name: "Charlie", email: "charlie@example.com" });

  const posts: Post[] = [
    createPost({ title: "Post 1", body: "Body 1", authorID: alice.id! }),
    createPost({ title: "Post 2", body: "Body 2", authorID: bob.id! }),
    createPost({ title: "Post 3", body: "Body 3", authorID: alice.id! }),
  ];

  it("returns only posts belonging to the specified author", () => {
    const result = getPostsByAuthor(posts, alice.id!);

    expect(result).toHaveLength(2);
    expect(result.map((p) => p.title)).toEqual(["Post 1", "Post 3"]);
  });

  it("returns an empty array when the author has no posts", () => {
    const result = getPostsByAuthor(posts, charlie.id!);

    expect(result).toEqual([]);
    expect(result).toHaveLength(0);
  });
});

describe("countPostsByAuthor", () => {
  const alice = createUser({ name: "Alice", email: "alice@example.com" });
  const bob = createUser({ name: "Bob", email: "bob@example.com" });
  const charlie = createUser({ name: "Charlie", email: "charlie@example.com" });

  const posts: Post[] = [
    createPost({ title: "Post A", body: "Body A", authorID: alice.id! }),
    createPost({ title: "Post B", body: "Body B", authorID: bob.id! }),
    createPost({ title: "Post C", body: "Body C", authorID: alice.id! }),
  ];

  it("returns the correct post count for an author", () => {
    expect(countPostsByAuthor(posts, alice.id!)).toBe(2);
    expect(countPostsByAuthor(posts, bob.id!)).toBe(1);
  });

  it("returns 0 when the author has no posts", () => {
    expect(countPostsByAuthor(posts, charlie.id!)).toBe(0);
  });
});