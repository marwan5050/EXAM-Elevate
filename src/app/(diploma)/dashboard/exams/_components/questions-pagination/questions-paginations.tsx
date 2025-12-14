'use client'

import { ChevronRight, ChevronLeft } from 'lucide-react';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
} from "@/components/ui/pagination";



import { useRouter, usePathname } from "next/navigation";
import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';

type Props = {
  currentIndex: number;
  total: number;
  duration: number; // minutes
  userAnswers: [];
  exID : string;
  onNext: () => void;
  onPrevious: () => void;
};

type SessionUser = {
  
  accessToken?: string; 
};




export default function QuestionsPaginations({
  currentIndex,
  total,
  duration,
  userAnswers,
  exID ,
  onNext,
  onPrevious
}: Props) {

  const router = useRouter();
  const pathname = usePathname();
  const [progress, setProgress] = useState(0);
  const totalSeconds = duration * 60;
  const [timeLeft, setTimeLeft] = useState(totalSeconds);

  const isFirst = currentIndex === 0;
  const isLast = currentIndex === total - 1;
  const spentTime = duration - Math.ceil(timeLeft / 60);
  const { data: session } = useSession();


  const payload = {
    answers: userAnswers,
    time: spentTime,
  };

  const examResult = async ()=> {
     const token = (session?.user as SessionUser)?.accessToken;

     if (!token) {
      console.error("No token found in session");
      return null;
    }

    const res = await fetch("/api/exams/check-questions", {
    method: "POST",
    headers: { 
      "Content-Type": "application/json" ,
        "token": token,
      },

    body: JSON.stringify(payload),
  });

  const data = await res.json();

  if (!res.ok) return;

localStorage.setItem("current_exam_id", exID);

  localStorage.setItem(
    `exam_result_${exID}`,
    JSON.stringify({
      ...data,
      time: spentTime,
    })
  );
   return data;
  }



  // handle next button after time or questions end
  const handleTimeFinished = async () => {
    const questionsPath = `${pathname}/questions`;
     await examResult();
    router.push(questionsPath);
    sessionStorage.clear();   
  };

  // ⭐ حساب الوقت المتبقي حسب reload
  const initTimer = () => {
    const storedStart = sessionStorage.getItem("exam_start");

    const storedTimeLeft = sessionStorage.getItem(
      `exam_time_left_${exID}`
    );
    

    if (storedTimeLeft) {
       return Number(storedTimeLeft);
     }

    if (!storedStart) {
      const start = Date.now();
      sessionStorage.setItem("exam_start", start.toString());
      return totalSeconds;
    } else {
      const passed = Math.floor((Date.now() - Number(storedStart)) / 1000);
      if (passed >= totalSeconds) return 0;
      return totalSeconds - passed;
    }
  };

  // // ⭐ التايمر + progress
  // useEffect(() => {
  //   const initialLeft = initTimer();
  //   setTimeLeft(initialLeft);

  //   // 🔥 حساب progress عند أول Load
  //   const passed = totalSeconds - initialLeft;
  //   const initialProgress = (passed / totalSeconds) * 100;
  //   setProgress(initialProgress);

  //   const interval = setInterval(() => {
  //     // setTimeLeft(prev => {
  //     //   if (prev <= 1) {
  //     //     clearInterval(interval);
  //     //     handleTimeFinished();
  //     //     return 0;
  //     //   }
  //     //   return prev - 1;
  //     // });

  //     setTimeLeft(prev => {
  //       const next = prev - 1;

  //       sessionStorage.setItem(
  //     `exam_time_left_${exID}`,
  //     next.toString()
  //    );

  // if (next <= 0) {
  //   clearInterval(interval);
  //   handleTimeFinished();
  //   return 0;
  // }

  // return next;
  //      });

  //     setProgress(prev => {
  //       const next = prev + (100 / totalSeconds);
  //       return next >= 100 ? 100 : next;
  //     });

  //   }, 1000);

  //   return () => clearInterval(interval);
  // }, [timeLeft]);





  // // ⭐ التايمر + progress
  useEffect(() => {
  const initialLeft = initTimer();
  setTimeLeft(initialLeft);

  const passed = totalSeconds - initialLeft;
  setProgress((passed / totalSeconds) * 100);

  const interval = setInterval(() => {
    setTimeLeft(prev => {
      const next = prev - 1;

      sessionStorage.setItem(
        `exam_time_left_${exID}`,
        next.toString()
      );

      if (next <= 0) {
        clearInterval(interval);
        handleTimeFinished();
        return 0;
      }

      return next;
    });

    setProgress(prev => {
      const next = prev + (100 / totalSeconds);
      return next >= 100 ? 100 : next;
    });
  }, 1000);

  return () => clearInterval(interval);
}, []); // 👈 مهم جدًا



  // ⏱ Format time
  const formatTime = () => {
    const minutes = Math.floor(timeLeft / 60).toString().padStart(2, '0');
    const seconds = Math.floor(timeLeft % 60).toString().padStart(2, '0');
    return `${minutes}:${seconds}`;
  };

  const handleNextClick = () => {
    if (isLast) return handleTimeFinished();
    onNext();
  };

  return (
    <div className="flex justify-between w-full">
      <Pagination>
        <PaginationContent className="flex justify-between">

          <PaginationItem>
            <button
              disabled={isFirst}
              onClick={onPrevious}
              className={`flex items-center justify-center w-[27rem] h-11  
              ${isFirst ? 
                "cursor-not-allowed bg-gray-200 text-gray-400" :
                "cursor-pointer bg-blue-600 text-white hover:bg-blue-500"
              }`}
            >
              <ChevronLeft size={18} />
              Previous
            </button>
          </PaginationItem>

          {/* Progress Circle */}
          <div className="flex items-center mx-4 justify-center w-14 h-14">
            <div
              className="relative flex items-center justify-center w-14 h-14 rounded-full bg-blue-100"
              style={{
                background: `conic-gradient(from 180deg, #2563eb ${progress * 3.6}deg, #bfdbfe ${progress * 3.6}deg)`
              }}
            >
              <div className="absolute flex items-center justify-center w-10 h-10 rounded-full bg-white text-blue-600 font-bold">
                {formatTime()}
              </div>
            </div>
          </div>

          <PaginationItem>
            <button
              onClick={handleNextClick}
              className={`flex items-center justify-center w-[27rem] h-11 text-white
                ${isLast ? "bg-green-500 hover:bg-green-400" : "bg-blue-600 hover:bg-blue-500"}
              `}
            >
              {isLast ? "Finish" : "Next"}
              <ChevronRight size={18} />
            </button>
          </PaginationItem>

        </PaginationContent>
      </Pagination>
    </div>
  );
}

