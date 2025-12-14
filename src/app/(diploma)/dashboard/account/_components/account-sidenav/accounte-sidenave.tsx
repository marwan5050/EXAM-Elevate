"use client"

import Image from "next/image";
import logo from '@/assets/images/folder-code.png';
import mainLogo from '@/assets/images/Final Logo 1.png';
import avatar from '@/assets/images/Avatar.png';
import Link from "next/link";
import { GraduationCap } from "lucide-react";
import { CircleUserRound } from "lucide-react";
import { usePathname } from "next/navigation";
import { UserRound } from "lucide-react";
import { Lock } from "lucide-react";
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



export default function AccounteSidenave() {

  const pathname = usePathname();

  const isActive = (route: string) => pathname === route;

  const router = useRouter();


  return (
  <>
    

            {/* body  */}
            <div className="bg-white h-full mx-6  grid content-between p-6">
              <div>
                {/* diplomas */}
                <div
                  className={`flex items-center gap-2 mb-2 px-4 py-2 font-normal capitalize text-sm ${
                    isActive("/dashboard/account/profile")
                      ? " text-blue-600  bg-blue-50 "
                      : "text-gray-500 "
                  }`}
                >
                  <span>
                    <CircleUserRound size={24} className={` ${
                    isActive("/dashboard/account/profile")
                      ? " text-blue-600 " : "text-gray-500"
                      
                  }`} />
                  </span>
                  <Link
                    href="/dashboard/account/profile"
                    
                  >
                    profile
                  </Link>
                </div>

                {/* account */}
                <div
                  className={`flex items-center gap-2 mb-2 px-4 py-2 font-normal capitalize text-sm ${
                    isActive("/dashboard/account/change-password")
                      ? " text-blue-600  bg-blue-50 "
                      : "text-gray-500 "
                  }`}
                >
                  <span>
                    <Lock size={24} className={` ${
                    isActive("/dashboard/account/change-password")
                      ? " text-blue-600 " : "text-gray-500" }`} />
                  </span>

                  <Link href="/dashboard/account/change-password" >
                    change password
                  </Link>
                </div>
              </div>

              {/* bottom part */}
               
                <div className="flex bg-red-50 py-2 px-4" >
                                  <LogOut
                                    size={18}
                                    className="  mr-2 rotate-180 text-red-500"
                                  />{" "}
                  <button onClick={() => signOut({ callbackUrl: "/login" })} className="text-red-600 font-normal text-sm cursor-pointer">Logout</button>
                 </div>
                

            
            </div>
  </>
  )
}
