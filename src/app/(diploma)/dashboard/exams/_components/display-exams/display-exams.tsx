'use client'

import Link from "next/link";
import { useEffect, useState } from "react";
import {Timer} from 'lucide-react';


interface Exams {
  _id: string;
  title: string;
  numberOfQuestions: string;
  duration: string;
  
  
}

export default function DisplayExams() {
const [exams, setExams] = useState<Exams[]>([]);
   const [loading, setLoading] = useState(true);
   const [error, setError] = useState<string | null>(null);

   const slugify = (text : string) =>
  text.toLowerCase().replace(/\s+/g, "-");

    const getDiplomas = async () => {
     try {
       setLoading(true);
       setError(null);
       const response = await fetch("/api/exams/get-exams");
       
       if (!response.ok) {
         const errorData = await response.json();
         setError(errorData.error || "Failed to fetch diplomas");
         return;
       }

       const result = await response.json();
       
       setExams(result?.data.exams || []);
     } catch (error) {
       
       setError("Failed to load diplomas. Please try again.");
     } finally {
       setLoading(false);
     }
   };

   useEffect(() => {
     getDiplomas();
   }, []);


  return (
   <>
   {loading ? <div className='text-center text-gray-500 capitalize my-6 text-3xl'> loading exams... </div> : (
    <div className="bg-white p-6 m-6">
        {exams.map((exam , index)=> <div key={index}>
                <Link href={`/dashboard/exams/${exam._id}/${slugify(exam.title)}`}>
                    <div className="flex justify-between items-center bg-blue-50 p-4 mb-4">
                            <div>
                                <p className="font-semibold text-blue-600 text-base capitalize">{exam.title}</p>
                                <p className="font-normal text-gray-500 text-sm">{exam.numberOfQuestions} Questions</p>
                            </div>
                            <div className="flex items-center gap-1">
                                <div> <Timer size={20} className="text-gray-400" /></div>
                                <div> <p className="font-medium capitalize text-gray-800">duration : <span className="font-normal text-sm"> {exam.duration} minutes </span> </p></div>
                                
                            </div>
                    </div>
                </Link>
        </div> )}
        <p className="text-gray-600 font-normal text-base text-center mt-6">End of list</p>
    </div>
    ) }
   </>
  )
}
