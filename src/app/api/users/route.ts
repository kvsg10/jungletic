import { NextRequest, NextResponse } from "next/server";
import type { User, ApiResponse, PaginatedResponse } from "@/types";

// ── Mock Data ───────────────────────────────────────────────────────────────

const users: User[] = [
  {
    id: "1",
    name: "Sarah Chen",
    email: "sarah@jungletic.com",
    role: "admin",
    status: "active",
    createdAt: "2025-11-15T10:00:00Z",
    lastLogin: "2026-02-23T09:30:00Z",
  },
  {
    id: "2",
    name: "Marcus Johnson",
    email: "marcus@jungletic.com",
    role: "editor",
    status: "active",
    createdAt: "2025-12-01T14:00:00Z",
    lastLogin: "2026-02-22T16:45:00Z",
  },
  {
    id: "3",
    name: "Elena Rodriguez",
    email: "elena@jungletic.com",
    role: "viewer",
    status: "active",
    createdAt: "2026-01-10T08:00:00Z",
    lastLogin: "2026-02-20T11:15:00Z",
  },
  {
    id: "4",
    name: "James Park",
    email: "james@jungletic.com",
    role: "editor",
    status: "inactive",
    createdAt: "2026-01-20T12:00:00Z",
    lastLogin: "2026-01-30T10:00:00Z",
  },
  {
    id: "5",
    name: "Aisha Patel",
    email: "aisha@jungletic.com",
    role: "viewer",
    status: "suspended",
    createdAt: "2025-12-15T09:00:00Z",
    lastLogin: "2026-02-10T14:30:00Z",
  },
];

// ── GET /api/users ── List all users with pagination ────────────────────────

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const page = parseInt(searchParams.get("page") || "1");
  const pageSize = parseInt(searchParams.get("pageSize") || "10");
  const search = searchParams.get("search")?.toLowerCase();
  const role = searchParams.get("role");
  const status = searchParams.get("status");

  let filtered = [...users];

  if (search) {
    filtered = filtered.filter(
      (u) =>
        u.name.toLowerCase().includes(search) ||
        u.email.toLowerCase().includes(search)
    );
  }

  if (role) {
    filtered = filtered.filter((u) => u.role === role);
  }

  if (status) {
    filtered = filtered.filter((u) => u.status === status);
  }

  const total = filtered.length;
  const totalPages = Math.ceil(total / pageSize);
  const start = (page - 1) * pageSize;
  const data = filtered.slice(start, start + pageSize);

  return NextResponse.json<PaginatedResponse<User>>({
    success: true,
    data,
    total,
    page,
    pageSize,
    totalPages,
  });
}

// ── POST /api/users ── Create a new user ────────────────────────────────────

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const newUser: User = {
      id: String(users.length + 1),
      name: body.name,
      email: body.email,
      role: body.role || "viewer",
      status: "active",
      createdAt: new Date().toISOString(),
    };

    users.push(newUser);

    return NextResponse.json<ApiResponse<User>>(
      { success: true, data: newUser, message: "User created successfully" },
      { status: 201 }
    );
  } catch {
    return NextResponse.json<ApiResponse<null>>(
      { success: false, error: "Invalid request body" },
      { status: 400 }
    );
  }
}
