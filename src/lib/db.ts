import type { User } from "@/types";

// ── In-Memory User Store ────────────────────────────────────────────────────
//
// This store lives in the serverless function's memory. Data persists while
// the function is warm (typically a few minutes on Vercel). When you're ready
// to add a real database (Vercel Postgres, Supabase, etc.), swap this file.
//

let users: User[] = [
  {
    id: "u_001",
    name: "Kevin Segura",
    email: "kevinseguraarias@gmail.com",
    role: "admin",
    status: "active",
    createdAt: "2026-01-01T00:00:00Z",
    lastLogin: new Date().toISOString(),
  },
];

let nextId = 2;

function generateId(): string {
  return `u_${String(nextId++).padStart(3, "0")}`;
}

// ── CRUD Operations ─────────────────────────────────────────────────────────

export function getUsers(filters?: {
  search?: string;
  role?: string;
  status?: string;
  page?: number;
  pageSize?: number;
}) {
  let filtered = [...users];

  if (filters?.search) {
    const s = filters.search.toLowerCase();
    filtered = filtered.filter(
      (u) =>
        u.name.toLowerCase().includes(s) ||
        u.email.toLowerCase().includes(s)
    );
  }

  if (filters?.role) {
    filtered = filtered.filter((u) => u.role === filters.role);
  }

  if (filters?.status) {
    filtered = filtered.filter((u) => u.status === filters.status);
  }

  const total = filtered.length;
  const page = filters?.page || 1;
  const pageSize = filters?.pageSize || 50;
  const totalPages = Math.ceil(total / pageSize);
  const start = (page - 1) * pageSize;
  const data = filtered.slice(start, start + pageSize);

  return { data, total, page, pageSize, totalPages };
}

export function getUserById(id: string): User | undefined {
  return users.find((u) => u.id === id);
}

export function createUser(input: {
  name: string;
  email: string;
  role?: User["role"];
}): User {
  const existing = users.find((u) => u.email.toLowerCase() === input.email.toLowerCase());
  if (existing) {
    throw new Error("A user with this email already exists");
  }

  const newUser: User = {
    id: generateId(),
    name: input.name,
    email: input.email,
    role: input.role || "viewer",
    status: "active",
    createdAt: new Date().toISOString(),
  };

  users.push(newUser);
  return newUser;
}

export function updateUser(
  id: string,
  updates: Partial<Pick<User, "name" | "email" | "role" | "status">>
): User {
  const index = users.findIndex((u) => u.id === id);
  if (index === -1) {
    throw new Error("User not found");
  }

  // Prevent demoting the last admin
  if (updates.role && updates.role !== "admin") {
    const admins = users.filter((u) => u.role === "admin");
    if (admins.length === 1 && admins[0].id === id) {
      throw new Error("Cannot change the role of the last admin");
    }
  }

  // Check email uniqueness if changing email
  if (updates.email) {
    const emailConflict = users.find(
      (u) => u.email.toLowerCase() === updates.email!.toLowerCase() && u.id !== id
    );
    if (emailConflict) {
      throw new Error("A user with this email already exists");
    }
  }

  users[index] = { ...users[index], ...updates };
  return users[index];
}

export function deleteUser(id: string): void {
  const user = users.find((u) => u.id === id);
  if (!user) {
    throw new Error("User not found");
  }

  // Prevent deleting the last admin
  const admins = users.filter((u) => u.role === "admin");
  if (admins.length === 1 && admins[0].id === id) {
    throw new Error("Cannot delete the last admin account");
  }

  users = users.filter((u) => u.id !== id);
}
