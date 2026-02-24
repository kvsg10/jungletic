import { NextRequest, NextResponse } from "next/server";
import type { User, ApiResponse, PaginatedResponse } from "@/types";
import { getUsers, createUser, updateUser, deleteUser } from "@/lib/db";

// ── GET /api/users ── List users with filters and pagination ────────────────

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  const result = getUsers({
    search: searchParams.get("search") || undefined,
    role: searchParams.get("role") || undefined,
    status: searchParams.get("status") || undefined,
    page: parseInt(searchParams.get("page") || "1"),
    pageSize: parseInt(searchParams.get("pageSize") || "50"),
  });

  return NextResponse.json<PaginatedResponse<User>>({
    success: true,
    data: result.data,
    total: result.total,
    page: result.page,
    pageSize: result.pageSize,
    totalPages: result.totalPages,
  });
}

// ── POST /api/users ── Create a new user ────────────────────────────────────

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (!body.name || !body.email) {
      return NextResponse.json<ApiResponse<null>>(
        { success: false, error: "Name and email are required" },
        { status: 400 }
      );
    }

    const user = createUser({
      name: body.name,
      email: body.email,
      role: body.role,
    });

    return NextResponse.json<ApiResponse<User>>(
      { success: true, data: user, message: "User created successfully" },
      { status: 201 }
    );
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to create user";
    return NextResponse.json<ApiResponse<null>>(
      { success: false, error: message },
      { status: 400 }
    );
  }
}

// ── PUT /api/users ── Update an existing user ───────────────────────────────

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();

    if (!body.id) {
      return NextResponse.json<ApiResponse<null>>(
        { success: false, error: "User ID is required" },
        { status: 400 }
      );
    }

    const user = updateUser(body.id, {
      name: body.name,
      email: body.email,
      role: body.role,
      status: body.status,
    });

    return NextResponse.json<ApiResponse<User>>({
      success: true,
      data: user,
      message: "User updated successfully",
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to update user";
    return NextResponse.json<ApiResponse<null>>(
      { success: false, error: message },
      { status: 400 }
    );
  }
}

// ── DELETE /api/users ── Delete a user ──────────────────────────────────────

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json<ApiResponse<null>>(
        { success: false, error: "User ID is required" },
        { status: 400 }
      );
    }

    deleteUser(id);

    return NextResponse.json<ApiResponse<null>>({
      success: true,
      message: "User deleted successfully",
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to delete user";
    return NextResponse.json<ApiResponse<null>>(
      { success: false, error: message },
      { status: 400 }
    );
  }
}
