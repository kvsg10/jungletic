"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar } from "@/components/ui/avatar";
import type { Activity } from "@/types";

const recentActivity: Activity[] = [
  {
    id: "1",
    user: "Kevin Segura",
    action: "created",
    target: "new user account",
    timestamp: "2 minutes ago",
  },
  {
    id: "2",
    user: "Kevin Segura",
    action: "updated",
    target: "system settings",
    timestamp: "15 minutes ago",
  },
  {
    id: "3",
    user: "AI Assistant",
    action: "generated",
    target: "monthly analytics report",
    timestamp: "1 hour ago",
  },
  {
    id: "4",
    user: "Kevin Segura",
    action: "deployed",
    target: "dashboard to production",
    timestamp: "2 hours ago",
  },
  {
    id: "5",
    user: "System",
    action: "completed",
    target: "scheduled backup",
    timestamp: "4 hours ago",
  },
];

export function ActivityFeed() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Recent Activity</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {recentActivity.map((activity) => (
          <div key={activity.id} className="flex items-start gap-3">
            <Avatar fallback={activity.user} size="sm" />
            <div className="flex-1 space-y-1">
              <p className="text-sm text-foreground">
                <span className="font-medium">{activity.user}</span>{" "}
                <span className="text-muted-foreground">{activity.action}</span>{" "}
                <span className="font-medium">{activity.target}</span>
              </p>
              <p className="text-xs text-muted-foreground">{activity.timestamp}</p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
