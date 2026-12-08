import { describe, it, expect } from "vitest";
import { createUser } from "../src/users";

describe("users", () => {
  describe("createUser", () => {
    it("creates a user with all fields provided", () => {
      const user = createUser({
        name: "Alice",
        email: "alice@example.com",
        address: {
          city: "Paris",
          country: "France",
        },
        skills: ["TypeScript", "Vitest"],
        avatar: "https://example.com/alice.png",
      });

      expect(user.id).toBeTypeOf("number");
      expect(user.name).toBe("Alice");
      expect(user.email).toBe("alice@example.com");
      expect(user.address).toEqual({
        city: "Paris",
        country: "France",
      });
      expect(user.skills).toEqual(["TypeScript", "Vitest"]);
      expect(user.avatar).toBe("https://example.com/alice.png");
    });

    it("sets default values when optional fields are omitted", () => {
      const user = createUser({
        name: "Bob",
        email: "bob@example.com",
      });

      expect(user.id).toBeTypeOf("number");
      expect(user.address).toEqual({
        city: null,
        country: null,
      });
      expect(user.skills).toEqual([]);
      expect(user.avatar).toBeNull();
    });

    it("handles partial address fields by defaulting missing ones to null", () => {
      const user = createUser({
        name: "Charlie",
        email: "charlie@example.com",
        address: {
          city: "Lyon",
        },
      });

      expect(user.address).toEqual({
        city: "Lyon",
        country: null,
      });
    });

    it("assigns sequential IDs and clones the skills array", () => {
      const skills = ["JavaScript"];
      const first = createUser({
        name: "User 1",
        email: "u1@example.com",
        skills,
      });
      const second = createUser({
        name: "User 2",
        email: "u2@example.com",
      });

      skills.push("Mutated");

      expect(second.id).toBe((first.id ?? 0) + 1);
      expect(first.skills).toEqual(["JavaScript"]);
    });
  });
});