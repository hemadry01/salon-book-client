"use client";

import { IUser } from "@/type/user";
import {
  TableCell,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { Ban, CheckCircle, MoreHorizontal } from "lucide-react";
import { toast } from "@/components/ui/toast";
import { API_BASE_URL } from "@/lib/api";
import { useState } from "react";

interface IUserProps {
  users: IUser;
}

const UserManagement = ({ users }: IUserProps) => {
  const [isBlock,setIsBock] = useState(users.isBlocked);

  const handleBlockStatus = async() => {
    // const newStatus = !users.isBlocked
    const newStatus = !isBlock
    try {

      const res = await fetch(
        `${API_BASE_URL}/admin/user/${users._id}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          cache:"no-store",
          body: JSON.stringify({
            isBlocked: newStatus,
          }),
        },
      );
      const data = await res.json();

      console.log("Status Code:", res.status);
      console.log("API Response:", data);

      if (res.ok) {
        setIsBock(newStatus);
        toast.add({
          title: "status",
          description: "User bolock",
        });
      } else {
        toast.add({
          title: "Failed",
          description: "User bolock failed",
        });
      }
      
    } catch (error) {
      console.log(error);
       toast.add({
         title: "Error",
         description: "Something went wrong",
       });
    }
  };
  return (
    <TableRow className="w-full transition-colors hover:bg-gray-50">
      <TableCell>
        <Avatar className="h-10 w-10">
          <AvatarImage src={users.image} alt={users.name} />
          <AvatarFallback>{users.name?.charAt(0).toUpperCase()}</AvatarFallback>
        </Avatar>
      </TableCell>

      <TableCell className="font-medium text-gray-900">{users.name}</TableCell>

      <TableCell className="text-gray-700">{users.email}</TableCell>

      <TableCell>
        <Badge
          variant={users.role === "admin" ? "default" : "secondary"}
          className="capitalize"
        >
          {users.role}
        </Badge>
      </TableCell>

      {/* Account Status */}
      <TableCell>
        <Badge
          className={
            isBlock
              ? "border-0 bg-red-100 text-red-700 hover:bg-red-100"
              : "border-0 bg-emerald-100 text-emerald-700 hover:bg-emerald-100"
          }
        >
          {isBlock ? "Blocked" : "Active"}
        </Badge>
      </TableCell>

      {/* Action Dropdown */}
      <TableCell>
        <DropdownMenu>
          <DropdownMenuTrigger className="inline-flex items-center justify-center gap-2 rounded-md border border-input bg-background px-3 py-2 text-sm font-medium shadow-sm hover:bg-accent hover:text-accent-foreground">
            Actions
            <MoreHorizontal className="h-4 w-4" />
          </DropdownMenuTrigger>

          <DropdownMenuContent align="end">
            {isBlock ? (
              <DropdownMenuItem
                onClick={handleBlockStatus}
                className="text-emerald-600"
              >
                <CheckCircle className="mr-2 h-4 w-4" />
                Unblock User
              </DropdownMenuItem>
            ) : (
              <DropdownMenuItem
                onClick={handleBlockStatus}
                className="text-red-600"
              >
                <Ban className="mr-2 h-4 w-4" />
                Block User
              </DropdownMenuItem>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      </TableCell>
    </TableRow>
  );
};

export default UserManagement;
