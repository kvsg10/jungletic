"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, Plus } from "lucide-react";
import type { User } from "@/types";

const mockUsers: User[] = [
  {
    id: "1",
    name: "Sarah Chen",
    email: "sarah@jungletic.com",
    role: "admin",
    status: "active",
    createdAt: "2025-11-15",
    lastLogin: "2026-02-23",
  },
  {
    id: "2",
    name: "Marcus Johnson",
    email: "marcus@jungletic.com",
    role: "editor",
    status: "active",
    createdAt: "2025-12-01",
    lastLogin: "2026-02-22",
  },
  {
    id: "3",
    name: "Elena Rodriguez",
    email: "elena@jungletic.com",
    role: "viewer",
    status: "active",
    createdAt: "2026-01-10",
    lastLogin: "2026-02-20",
  },
  {
    id: "4",
    name: "James Park",
    email: "james@jungletic.com",
    role: "editor",
    status: "inactive",
    createdAt: "2026-01-20",
    lastLogin: "2026-01-30",
  },
  {
    id: "5",
    name: "Aisha Patel",
    email: "aisha@jungletic.com",
    role: "viewer",
    status: "suspended",
    createdAt: "2025-12-15",
    lastLogin: "2026-02-10",
  },
];

const statusVariant: Record<string, "success" | "secondary" | "destructive"> = {
  active: "success",
  inactive: "secondary",
  suspended: "destructive",
};

const roleColors: Record<string, string> = {
  admin: "bg-violet-500/10 text-violet-700 dark:text-violet-400 border-violet-500/20",
  editor: "bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/20",
  viewer: "bg-gray-500/10 text-gray-700 dark:text-gray-400 border-gray-500/20",
};

export function UsersTable() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="text-base">User Management</CardTitle>
          <CardDescription>Manage your team members and their permissions.</CardDescription>
        </div>
        <Button size="sm" className="gap-1.5">
          <Plus className="h-4 w-4" />
          Add User
        </Button>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="pb-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  User
                </th>
                <th className="pb-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Role
                </th>
                <th className="pb-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Status
                </th>
                <th className="pb-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Last Login
                </th>
                <th className="pb-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {mockUsers.map((user) => (
                <tr key={user.id} className="group transition-colors hover:bg-muted/50">
                  <td className="py-3">
                    <div className="flex items-center gap-3">
                      <Avatar fallback={user.name} size="sm" />
                      <div>
                        <p className="text-sm font-medium text-foreground">{user.name}</p>
                        <p className="text-xs text-muted-foreground">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3">
                    <Badge variant="outline" className={roleColors[user.role]}>
                      {user.role}
                    </Badge>
                  </td>
                  <td className="py-3">
                    <Badge variant={statusVariant[user.status]}>{user.status}</Badge>
                  </td>
                  <td className="py-3">
                    <span className="text-sm text-muted-foreground">{user.lastLogin || "Never"}</span>
                  </td>
                  <td className="py-3">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="opacity-0 transition-opacity group-hover:opacity-100"
                    >
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
