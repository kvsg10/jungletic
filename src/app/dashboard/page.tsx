import { Users, DollarSign, Activity, TrendingUp } from "lucide-react";
import { StatCard } from "@/components/dashboard/stat-card";
import { ActivityFeed } from "@/components/dashboard/activity-feed";
import { QuickActions } from "@/components/dashboard/quick-actions";

export default function DashboardPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Dashboard</h1>
        <p className="text-sm text-muted-foreground">
          Welcome back, Kevin. Here&apos;s what&apos;s happening today.
        </p>
      </div>

      {/* Stat Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Users"
          value="2,847"
          change="+12.5% from last month"
          changeType="positive"
          icon={Users}
          iconColor="text-primary"
        />
        <StatCard
          title="Revenue"
          value="$45,231"
          change="+20.1% from last month"
          changeType="positive"
          icon={DollarSign}
          iconColor="text-emerald-500"
        />
        <StatCard
          title="Active Now"
          value="573"
          change="+201 since last hour"
          changeType="positive"
          icon={Activity}
          iconColor="text-violet-500"
        />
        <StatCard
          title="Growth Rate"
          value="24.5%"
          change="-2.3% from last month"
          changeType="negative"
          icon={TrendingUp}
          iconColor="text-amber-500"
        />
      </div>

      {/* Activity + Quick Actions */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ActivityFeed />
        </div>
        <QuickActions />
      </div>
    </div>
  );
}
