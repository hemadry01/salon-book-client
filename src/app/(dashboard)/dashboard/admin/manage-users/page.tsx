import { Suspense } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import UserManagement from "@/components/UserManagement";
import type { IUser } from "@/type/user";
import { authClient } from "@/lib/auth-client";

function UsersLoading() {
  return (
    <div className="flex min-h-60 items-center justify-center">
      <p className="text-sm text-muted-foreground">Loading users...</p>
    </div>
  );
}

export default function ManageuserPage() {
  return (
    <Suspense fallback={<UsersLoading />}>
      <ManageUsersContent />
    </Suspense>
  );
}

async function ManageUsersContent() {

  let userData: IUser[] = [];

    const result = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/users`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        
      },
      cache: "no-store",
    });

  const userDatas = await result.json();
  userData = userDatas.data||[];

  return (
    <div className="w-full space-y-6 p-6">
      <div>
        <h1 className="text-2xl font-bold">Manage Users</h1>
        <p className="text-sm text-muted-foreground">
          Manage all registered users.
        </p>
      </div>

      {/* {errorMessage && <p className="text-sm text-red-500">{errorMessage}</p>} */}

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Image</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {userData.length > 0 ? (
              userData.map((user) => (
                <UserManagement key={user._id} users={user} />
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={6} className="h-24 text-center">
                  {/* {errorMessage ? "Unable to load users" : "No users found"} */}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
