import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart3, PieChart, TrendingUp, ArrowUpRight, ArrowDownRight } from "lucide-react";

const metrics = [
  { label: "Page Views", value: "124,892", change: "+14.2%", up: true },
  { label: "Bounce Rate", value: "32.1%", change: "-3.1%", up: true },
  { label: "Avg. Session", value: "4m 32s", change: "+0.8%", up: true },
  { label: "Conversion", value: "3.24%", change: "-0.4%", up: false },
];

const topPages = [
  { path: "/dashboard", views: "45,231", percentage: 36 },
  { path: "/products", views: "28,109", percentage: 23 },
  { path: "/pricing", views: "18,472", percentage: 15 },
  { path: "/blog", views: "15,890", percentage: 13 },
  { path: "/docs", views: "12,340", percentage: 10 },
];

export default function AnalyticsPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Analytics</h1>
        <p className="text-sm text-muted-foreground">
          Track your platform performance and user engagement.
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric) => (
          <Card key={metric.label}>
            <CardContent className="p-6">
              <p className="text-sm font-medium text-muted-foreground">{metric.label}</p>
              <div className="mt-2 flex items-baseline gap-2">
                <p className="text-2xl font-bold text-foreground">{metric.value}</p>
                <span
                  className={`flex items-center text-xs font-medium ${
                    metric.up
                      ? "text-emerald-600 dark:text-emerald-400"
                      : "text-red-600 dark:text-red-400"
                  }`}
                >
                  {metric.up ? (
                    <ArrowUpRight className="mr-0.5 h-3 w-3" />
                  ) : (
                    <ArrowDownRight className="mr-0.5 h-3 w-3" />
                  )}
                  {metric.change}
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Chart Placeholder */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <BarChart3 className="h-4 w-4 text-primary" />
              Traffic Overview
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex h-[300px] items-center justify-center rounded-lg border border-dashed border-border">
              <div className="text-center">
                <TrendingUp className="mx-auto h-10 w-10 text-muted-foreground/50" />
                <p className="mt-2 text-sm text-muted-foreground">
                  Chart visualization ready for integration
                </p>
                <p className="text-xs text-muted-foreground/70">
                  Connect your analytics provider or add recharts
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Top Pages */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <PieChart className="h-4 w-4 text-primary" />
              Top Pages
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {topPages.map((page) => (
              <div key={page.path} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-foreground">{page.path}</span>
                  <span className="text-muted-foreground">{page.views}</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-primary to-emerald-400 transition-all"
                    style={{ width: `${page.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
