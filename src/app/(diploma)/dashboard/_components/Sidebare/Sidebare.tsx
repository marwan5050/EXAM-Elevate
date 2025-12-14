"use client"

import Image from "next/image";
import logo from '@/assets/images/folder-code.png';
import mainLogo from '@/assets/images/Final Logo 1.png';
import avatar from '@/assets/images/Avatar.png';
import Link from "next/link";
import { GraduationCap } from "lucide-react";
import { usePathname } from "next/navigation";
import { UserRound } from "lucide-react";
import { MoreVerticalIcon } from "lucide-react"
 import {
   DropdownMenu,
   DropdownMenuTrigger,
   DropdownMenuContent,
   DropdownMenuItem,
 } from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button";
import { signOut } from "next-auth/react";
import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";




export default function Sidebare() {
  
  const pathname = usePathname();

  const isActive = (route: string) => pathname.startsWith(route);

  const router = useRouter();


  return (
    <>
    
  

      <div className="min-h-screen flex flex-col bg-blue-50">
          {/* header */}
          <main>
            <header className="pt-10 pl-10 pb-14 ">
              <div>
                <Image src={mainLogo} alt="main logo" />
              </div>
              <div className="logo flex items-center">
                <div className="logo-icon gap-2">
                  <Image src={logo} alt="logo img" />
                </div>
                <div className="logo-content">
                  <h4 className="font-semibold text-xl text-blue-600 capitalize">
                    exam app
                  </h4>
                </div>
              </div>
            </header>
          </main>

            {/* body  */}
            <div className="flex flex-col flex-1  justify-between px-10">
              <div>
                {/* diplomas */}
                <div
                  className={`flex items-center gap-2 mb-2 font-normal text-sm p-4 ${
                    isActive("/dashboard/diplomas")
                      ? "border border-blue-600 bg-blue-100 "
                      : "text-gray-500"
                  }`}
                >
                  <span>
                    <GraduationCap size={24} className={` ${
                    isActive("/dashboard/diplomas")
                      ? " text-blue-600 "
                      : "text-gray-500"
                  }`} />
                  </span>
                  <Link
                    href="/dashboard/diplomas">
                    Diplomas
                  </Link>
                </div>

                {/* account */}
                <div
                  className={`flex items-center gap-2 mb-2 font-normal text-sm p-4 ${
                    isActive("/dashboard/account")
                      ? "border border-blue-500 bg-blue-100 "
                      : "text-gray-500"
                  }`}
                >
                  <span>
                    <UserRound size={24} className={` 
                    ${isActive("/dashboard/account")? " text-blue-600"
                      : "text-gray-500"
                  }`} />
                  </span>

                  <Link
                    href="/dashboard/account">
                    account
                  </Link>
                </div>
              </div>

                  {/* bottom part */}
              <div className="flex justify-between items-center mb-10">
                <div className="avatar border border-blue-600">
                  <Image src={avatar} alt="avatar" />
                </div>
                <div className="avatar-content">
                  <p className="text-blue-600 font-medium text-xs">Firstname</p>
                  <p className="text-gray-500 font-normal text-xs">
                    user-email@example.com
                  </p>
                </div>
                <div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreVerticalIcon className="h-5 w-5 " />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-40 ">
                      <DropdownMenuItem onClick={() => router.push("/dashboard/account")}>
                        <UserRound size={18} className="text-gray-500" /> Account
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => signOut({ callbackUrl: "/login" })}>
                        <LogOut
                          size={18}
                          className="h-5 w-5 rotate-180 text-red-500"
                        />{" "}
                        <span className="text-red-600 font-normal text-xs">Logout</span>
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            </div>
       </div>

          
</>
  )
}

