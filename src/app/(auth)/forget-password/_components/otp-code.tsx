'use client';

import { useRef } from "react";

import { useEffect, useState } from "react";
import { MoveLeft } from 'lucide-react';
import Link from "next/link";
import { sendOtp } from "@/app/api/auth/OTP";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";


// Simple type for setStep function
type SetStepFunction = (step: number) => void;

export default function OtpCode({ setStep }: { setStep: SetStepFunction }) {

 const [email , setEemail] =  useState('');
 const [isLoading , setIsLoading] =  useState(false);
 const [error , setError] =  useState('');
 const [otp, setOtp] = useState(Array(6).fill(""));
  const inputsRef = useRef<HTMLInputElement[]>([]);
  const [timer, setTimer] = useState<number>(60);
  const [canResend, setCanResend] = useState<boolean>(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const router = useRouter();
  

 useEffect(() => {
   localStorage.setItem("forget-step", "2");

  
 }, []);



useEffect(() => {
  const start = Number(localStorage.getItem("otp-start"));

  if (!start) {
    setTimer(60);
    return;
  }

  const passed = Math.floor((Date.now() - start) / 1000);
  const remaining = 60 - passed;

  if (remaining <= 0) {
    setTimer(0);
    setCanResend(true);
    return;
  }

  setTimer(remaining);
  setCanResend(false);

  // نبدأ العداد
  intervalRef.current = setInterval(() => {
    setTimer(prev => {
      if (prev <= 1) {
        if (intervalRef.current) clearInterval(intervalRef.current);
        setCanResend(true);
        return 0;
      }
      return prev - 1;
    });
  }, 1000);

  return () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
  };
}, []);



const handleResend = async () => {
  const email = localStorage.getItem("forget-email") || "";
  if (!email) return;

  try {
    const resp = await sendOtp(email);

    if (!resp.ok) {
      console.error("Resend failed");
      return;
    }

    // 📌 حفظ وقت جديد للعدّاد (عند النجاح فقط!)
    localStorage.setItem("otp-start", Date.now().toString());

    // move to step 3
    // localStorage.setItem("forget-step", "3");
    // setStep(3);

    // Reset UI
    setCanResend(false);
    setTimer(60);

    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    intervalRef.current = setInterval(() => {
      setTimer(prev => {
        if (prev <= 1) {
          if (intervalRef.current) clearInterval(intervalRef.current);
          intervalRef.current = null;
          setCanResend(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

  } catch (err) {
    console.error(err);
  }
};




  const handleChange = (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
    const value = e.target.value.replace(/\D/, ""); // يسمح برقم فقط
    if (!value) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // انتقال تلقائي للمربع التالي
    if (index < 5) {
      inputsRef.current[index + 1].focus();
    }
  };

  const handleVerify = async (e: React.FormEvent) => {
  e.preventDefault();

  const code = otp.join("");

  if (code.length !== 6) {
    setError("Please enter the full 6-digit code");
    return;
  }

   try {
      // Replace with your actual API endpoint
      
      const response = await fetch('/api/auth/verifycode', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resetCode: code }),
      });

        const result = await response.json();

               console.log('Submitting:', result); 

         if (response.ok) {

          // لو صحيح → روح للخطوة 3
        localStorage.setItem("forget-step", "3");
        setStep(3);
      // 🔥 بعد نجاح الريجستر
      // router.push("/login");
      return;
    }

    // لو في error من الـ API
    console.log(result.error);
    setError(result.error ||  'Verification failed, please try again.' );


    } catch (error) {
      console.error('Verification error:', error);
      console.log("Submitted OTP:", code);
      setError('An unexpected error occurred. Please try again later.' );
    }
  };

  return (
    <>
    <div className="flex justify-center items-center h-screen   ">

      

      <div>

        <div className="border-[1px] mb-[48px] gap-[10px] cursor-pointer flex justify-center items-center   border-gray-600 w-[40px] h-[40px] hover:border-blue-600 " >
           <MoveLeft  size={24} onClick={() => {
                                setStep(1);
                                localStorage.setItem("forget-step", "1");
                              }} 
            />
        </div>


        <h2 className="font-inter capitalize font-bold text-[30px] mb-[10px] leading-[100%]" >verify OTP</h2>

        <p className=" text-gray-500 text-base font-normal  "> please enter the 6-digits code we have sent to: <br/>
        <span className="font-medium text-gray-800 " > user@example.com. <span className="underline text-blue-600 cursor-pointer" onClick={()=> setStep(1)}> Edit </span>  </span>  </p>
      
        <form onSubmit={handleVerify} className="flex flex-col w-full  gap-4 mx-auto my-10 ">
            {error && (
                <div className="bg-destructive/10 border border-destructive/20 text-destructive px-4 py-2 rounded-md text-sm">{error}</div>
              )}

              {/* otp code */}
              
              <div className="flex justify-center gap-2">
                {otp.map((digit, idx) => (
                  <input
                    key={idx}
                    type="text"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleChange(e, idx)}
                    
                    ref={(el) => { if (el) inputsRef.current[idx] = el; }}
                    className="w-[40px] h-[40px] border text-center text-xl  focus:outline-blue-500"
                  />
                ))}
               </div>

              <div>  
              <p className="text-gray-500 text-sm font-medium text-center mt-[24px] mb-[16px]">
                  {canResend ? (
                    <>Didn't receive the code? <span onClick={handleResend} className="cursor-pointer text-blue-600">Resend</span></>
                  ) : (
                    <>You can request another code in: {timer}s</>
                  )}
              </p>
              </div>

               

                    <Button
                        className="leading-none"
                        variant='default'
                        type="submit"
                    >
                        verify code
                    </Button>
                
        
  
              <p className=" text-gray-500 text-sm font-medium text-center"> Don't have an account? <span  className="text-blue-600 "> <Link href={`/register`}> Create yours</Link>  </span></p>
        </form>
        
      </div>
   </div>
    
    </>
  )
}




