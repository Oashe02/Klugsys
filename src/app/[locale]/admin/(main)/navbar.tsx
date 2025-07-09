"use client";

import { UserCog2, LayoutDashboard, LogOut, Rss, Timer } from "lucide-react";
import ChangeThemeButton from "@/components/change-theme-button";
import ChangeLangButton from "@/components/change-lang-button";
import { LoadingButton } from "@/components/loading-button";
import { useState, useEffect, useCallback } from "react";
import { revalidateBlogs } from "./blog/actions";
import { Button } from "@/components/ui/button";
import { signOut } from "../(auth)/actions";
import Link from "@/components/locale-link";
import { cn } from "@/lib/utils";
import { Session } from "lucia";
import { toast } from "sonner";
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuGroup,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";

export default function AdminNavbar({
  className,
  session,
}: {
  className?: string;
  session: Session;
}) {
  return (
    <header
      className={cn(
        "sticky top-0 z-40 flex h-16 w-full items-center justify-between border-b bg-background px-4 shadow-sm",
        className,
      )}
    >
      <div className="flex items-center gap-2">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              className="flex select-none items-center gap-2 font-semibold"
            >
              <UserCog2 className="h-4 w-4" />
              <span className="hidden sm:inline-block">Admin Panel</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-56">
            <DropdownMenuLabel>Admin Controls</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem asChild>
                <Link
                  href="/admin"
                  className="flex w-full cursor-pointer items-center"
                >
                  <LayoutDashboard className="mr-1.5" />
                  <span>Dashboard</span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link
                  href="/admin"
                  className="flex w-full cursor-pointer items-center"
                >
                  <Rss className="mr-1.5" />
                  <span>Blogs</span>
                </Link>
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="flex cursor-pointer items-center text-destructive focus:text-destructive">
              <Timer className="mr-1.5 h-4 w-4 animate-pulse" />
              <SessionTimer expiresAt={session.expiresAt} />
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              className="flex cursor-pointer items-center text-destructive focus:text-destructive"
              onClick={() => signOut()}
            >
              <LogOut className="mr-1.5" />
              <span>Logout</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="flex items-center gap-2.5 sm:gap-4">
        <Link
          href="/"
          className="text-sm text-muted-foreground hover:text-foreground"
        >
          View Site
        </Link>
        <ChangeLangButton />
        <ChangeThemeButton />
      </div>
    </header>
  );
}

const SessionTimer = ({ expiresAt }: { expiresAt: Date }) => {
  const calculateTimeLeft = useCallback(() => {
    const diff = expiresAt.getTime() - Date.now();
    return Math.max(diff, 0);
  }, [expiresAt]);

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    if (timeLeft === 0) return;

    const interval = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 999);

    return () => clearInterval(interval);
  }, [calculateTimeLeft, timeLeft]);

  const formatTime = (ms: number) => {
    const totalSeconds = Math.floor(ms / 1000);
    const hours = String(Math.floor(totalSeconds / 3600)).padStart(2, "0");
    const minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(
      2,
      "0",
    );
    const seconds = String(totalSeconds % 60).padStart(2, "0");
    return `${hours}:${minutes}:${seconds}`;
  };
  return <span>{timeLeft > 0 ? formatTime(timeLeft) : "Session expired"}</span>;
};

export function RevalidateBlogButton() {
  const [isLoading, setIsLoading] = useState(false);
  return (
    <LoadingButton
      type="button"
      onClick={() => {
        setIsLoading(true);
        revalidateBlogs();
        setTimeout(() => {
          toast.success("Blogs revalidated successfully", {
            duration: 5000,
            description:
              "It may take about 30-40 seconds for the changes to reflect on the site",
          });
          setIsLoading(false);
        }, 3000);
      }}
      variant={"secondary"}
      className="font-bold"
      isLoading={isLoading}
    >
      Revalidate Blogs
    </LoadingButton>
  );
}
