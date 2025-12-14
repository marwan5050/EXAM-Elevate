import React from "react";
import AuthSidebar from "./_components/auth-sidebar";



export default function layout({children} : {children: React.ReactNode} ) {
  return (
    <>
    <div className="flex h-screen">    
        
        <div className="w-1/3">
          <AuthSidebar />
        </div>

        <div className=" text-emerald-900 text-4xl  w-2/3">
        {children}
        </div>

      </div>

    </>
  )
}
