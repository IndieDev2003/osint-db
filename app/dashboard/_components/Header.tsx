import { Button } from "@/components/ui/button";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { PlusCircle } from "lucide-react";
import Link from "next/link";
import React from "react";

function Header() {
  return (
    <header className="flex flex-row justify-between w-full py-2 px-4 border-b">
      <div className="flex flex-row gap-4 items-center">
        <SidebarTrigger />
        <Link href={"/dashboard"}>
          <h2>OSINT DB</h2>
        </Link>
      </div>
      <Link href={"/dashboard/new-case"}>
        <Button>
          <PlusCircle />
          Add New Case
        </Button>
      </Link>
    </header>
  );
}

export default Header;
