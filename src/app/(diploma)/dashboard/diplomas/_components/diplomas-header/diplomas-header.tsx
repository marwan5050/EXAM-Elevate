'use client'

import {GraduationCap} from 'lucide-react';
import { useRouter } from "next/navigation";


export default function DiplomasHeader() {

    
const router = useRouter()

  return (
    <>
     <div className=" mb-6 flex items-center h-[4.8125rem]">
              
              <div className="flex items-center bg-blue-600 w-full">
                  <div>
                  <GraduationCap  size={45} className="text-white m-4"/>
                  </div>
    
                  <div>
                 <p className="font-inter font-semibold text-white capitalize text-3xl ">Diplomas</p>
                  </div>
              </div>
            </div>
    
    </>
  )
}
