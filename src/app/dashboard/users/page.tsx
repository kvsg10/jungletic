import { UsersTable } from "@/components/dashboard/users-table";

export default function UsersPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Users</h1>
        <p className="text-sm text-muted-foreground">
          Manage user accounts, roles, and permissions.
        </p>
      </div>
      <UsersTable />
    </div>
  );
}
