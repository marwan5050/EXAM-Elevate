'use client'

import {ChevronLeft} from 'lucide-react';
import {UserRound} from 'lucide-react';
import { useRouter } from "next/navigation";


export default function AccountHeader() {

    
const router = useRouter()

  return (
    <>
     <div className=" mb-6 flex items-center h-[4.8125rem]">
              <button onClick={()=> router.back()} className="w-9 h-16  border border-blue-600 gap-2 mr-2">
              <ChevronLeft size={24} />
              </button>
              <div className="flex items-center bg-blue-600 w-full">
                  <div>
                  <UserRound  size={45} className="text-white m-4"/>
                  </div>
    
                  <div>
                 <p className="font-inter font-semibold text-white    text-3xl ">Account Settings</p>
                  </div>
              </div>
            </div>
    
    </>
  )
}
