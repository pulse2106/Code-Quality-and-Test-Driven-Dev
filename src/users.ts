export type User = {
  id?: number;
  name: string;
  email: string;
  address: {
    city: string | null;
    country: string | null;
  };
  skills: string[];
  avatar: string | null;
};

type userInput = {
  name: string;
  email: string;
  address?: {
    city?: string | null;
    country?: string | null;
  };
  skills?: string[];
  avatar?: string | null;
};

let nextId = 1;

export function createUser(input: userInput): User {
  return {
    id: nextId++,
    name: input.name,
    email: input.email,
    address: {
      city: input.address?.city ?? null,
      country: input.address?.country ?? null,
    },
    skills: [...(input.skills ?? [])],
    avatar: input.avatar ?? null,
  };
}

export function formatUser(user: User): string {
  const location =
    user.address.city && user.address.country
      ? `${user.address.city}, ${user.address.country}`
      : user.address.city ?? user.address.country ?? "Unknown location";

  return `${user.name} (${user.email}) - ${location}`;
}

export function addSkill(user: User, skill: string): User {
  const skills = user.skills.includes(skill)
    ? [...user.skills]
    : [...user.skills, skill];

  return {
    ...user,
    skills,
  };
}

export function findUserByEmail(
  users: User[],
  email: string
): User | undefined {
  return users.find((user) => user.email === email);
}

export function filterUsersByCountry(users: User[], country: string): User[] {
  return users.filter((user) => user.address.country === country);
}