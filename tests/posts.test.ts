import { describe, it, expect } from "vitest";
import { createUser } from "../src/users";
import {
  createPost,
  getPostsByAuthor,
  countPostsByAuthor,
  type Post,
} from "../src/posts";

describe("posts", () => {
  describe("createPost", () => {
    it("creates a post with tags, an assigned id, and a creation date", () => {
      const author = createUser({ name: "Alice", email: "alice@example.com" });
      const post = createPost({
        title: "TypeScript Basics",
        body: "Learning how to link types across files.",
        authorID: author.id!,
        tags: ["typescript", "tutorial"],
      });

      expect(post.id).toBeTypeOf("number");
      expect(post.title).toBe("TypeScript Basics");
      expect(post.body).toBe("Learning how to link types across files.");
      expect(post.authorID).toBe(author.id);
      expect(post.tags).toEqual(["typescript", "tutorial"]);
      expect(post.creationDate).toBeInstanceOf(Date);
    });

    it("defaults tags to an empty array when tags are omitted", () => {
      const post = createPost({
        title: "Post Without Tags",
        body: "No tags were passed in.",
        authorID: 1,
      });

      expect(post.tags).toEqual([]);
    });

    it("assigns unique sequential IDs to new posts", () => {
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
    const charlie = createUser({
      name: "Charlie",
      email: "charlie@example.com",
    });

    const posts: Post[] = [
      createPost({ title: "Post 1", body: "Body 1", authorID: alice.id! }),
      createPost({ title: "Post 2", body: "Body 2", authorID: bob.id! }),
      createPost({ title: "Post 3", body: "Body 3", authorID: alice.id! }),
    ];

    it("returns only the posts belonging to the given author", () => {
      const alicePosts = getPostsByAuthor(posts, alice.id!);

      expect(alicePosts).toHaveLength(2);
      expect(alicePosts.map((p) => p.title)).toEqual(["Post 1", "Post 3"]);
    });

    it("returns an empty array when the author has no posts", () => {
      const result = getPostsByAuthor(posts, charlie.id!);

      expect(result).toEqual([]);
    });
  });

  describe("countPostsByAuthor", () => {
    const alice = createUser({ name: "Alice", email: "alice@example.com" });
    const bob = createUser({ name: "Bob", email: "bob@example.com" });
    const charlie = createUser({
      name: "Charlie",
      email: "charlie@example.com",
    });

    const posts: Post[] = [
      createPost({ title: "Post A", body: "Body A", authorID: alice.id! }),
      createPost({ title: "Post B", body: "Body B", authorID: bob.id! }),
      createPost({ title: "Post C", body: "Body C", authorID: alice.id! }),
    ];

    it("counts the correct number of posts for a given author", () => {
      expect(countPostsByAuthor(posts, alice.id!)).toBe(2);
      expect(countPostsByAuthor(posts, bob.id!)).toBe(1);
    });

    it("returns 0 when the author has no posts", () => {
      expect(countPostsByAuthor(posts, charlie.id!)).toBe(0);
    });
  });
});
