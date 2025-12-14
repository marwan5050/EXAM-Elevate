'use client'

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";


interface Diploma {
  _id: string;
  name: string;
  icon: string;
  description?: string;
  createdAt: string;
}

export default function DisplayDiplomas() {
  
   const [diplomas, setDiplomas] = useState<Diploma[]>([]);
   const [loading, setLoading] = useState(true);
   const [error, setError] = useState<string | null>(null);




   const getDiplomas = async () => {
     try {
       setLoading(true);
       setError(null);
       const response = await fetch("/api/exams/get-diplomas");
       
       if (!response.ok) {
         const errorData = await response.json();
         setError(errorData.error || "Failed to fetch diplomas");
         return;
       }

       const result = await response.json();
       console.log("diploma data", result?.data.subjects);
       setDiplomas(result?.data.subjects || []);
     } catch (error) {
       console.error("diplomas error", error);
       setError("Failed to load diplomas. Please try again.");
     } finally {
       setLoading(false);
     }
   };

   useEffect(() => {
     getDiplomas();
   }, []);


  return (
    <div className="p-6">
      {loading && <p className="text-center text-3xl my-6 capitalize text-gray-500">Loading diplomas...</p>}
      {error && <p className="text-center text-red-500">{error}</p>}
      {diplomas.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 ">
          {diplomas.map((diploma: Diploma) => (
            <div key={diploma._id} className="overflow-hidden flex flex-col h-[448px]">
            <Link href={`/dashboard/exams`}>
              <div className="w-full h-[336px] flex items-center relative justify-center bg-gray-100 overflow-hidden">
                <Image src={diploma.icon} width={336} height={336} alt={diploma.name} className="object-cover w-full h-full" />
                <div className="absolute bottom-0 left-0 right-0 mx-2 mb-2 p-2 gap-2 bg-diplomaBlue opacity-60">
                  <h3 className="font-semibold text-sm lg:text-sm xl:text-3xl text-white">{diploma.name}</h3>
                </div>
              </div>
              </Link>

            </div>
          ))}
        </div>
      )}
      {!loading && diplomas.length === 0 && !error && (
        <p className="text-center text-gray-500">No diplomas found</p>
      )}
    </div>
  )
}
