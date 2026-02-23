"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  UserPlus,
  FileDown,
  Shield,
  RefreshCw,
  Database,
  Mail,
} from "lucide-react";

const actions = [
  { name: "Add User", icon: UserPlus, color: "text-blue-500" },
  { name: "Export Data", icon: FileDown, color: "text-emerald-500" },
  { name: "Security Scan", icon: Shield, color: "text-amber-500" },
  { name: "Sync Data", icon: RefreshCw, color: "text-violet-500" },
  { name: "Backup DB", icon: Database, color: "text-rose-500" },
  { name: "Send Invite", icon: Mail, color: "text-cyan-500" },
];

export function QuickActions() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Quick Actions</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-2">
          {actions.map((action) => (
            <Button
              key={action.name}
              variant="outline"
              className="h-auto flex-col gap-2 py-4 text-xs"
            >
              <action.icon className={`h-5 w-5 ${action.color}`} />
              {action.name}
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
