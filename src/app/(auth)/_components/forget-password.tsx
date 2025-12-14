'use client';

import { useEffect, useState } from "react";
import { MoveRight } from 'lucide-react';
import Link from "next/link";
import OtpCode from "../forget-password/_components/otp-code";
import { sendOtp } from "@/app/api/auth/OTP";
import RestPassword from "../forget-password/_components/rest-password";
import { Button } from "@/components/ui/button";


export default function ForgetPassword() {
  const [email, setEemail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [step, setStep] = useState<number | null>(null); // start with null
  const [hydrated, setHydrated] = useState(false);

  // Load step from localStorage
  useEffect(() => {
    const savedStep = localStorage.getItem("forget-step");
    setStep(savedStep ? Number(savedStep) : 1);
    setHydrated(true);
  }, []);

  // Save step to localStorage
  useEffect(() => {
    if (step !== null) localStorage.setItem("forget-step", step.toString());
  }, [step]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

      
      if (!email) {
        setError("Please fill in all fields");
        setIsLoading(false);
        return;
      }


      const response = await sendOtp(email);

      if (response.ok) {

         // حفظ الايميل حتى نقدر نستخدمه في الـ OTP component
         localStorage.setItem("forget-email", email);


        //  تحقق قبل تعيين وقت جديد
      if (!localStorage.getItem("otp-start")) {
        localStorage.setItem("otp-start", Date.now().toString());
      }

        setStep(2); // move to OTP

      } else {

        setError("Request failed. Try again.");

      }

      setIsLoading(false);

  };

  // Don't render until hydration completes
  if (!hydrated || step === null) {
    return <div className="flex justify-center items-center h-screen">Loading...</div>;
  }

  return (
    <>
      {step === 1 ? (
        <div className="flex justify-center items-center h-screen">
          <div>
            <h2 className="font-inter capitalize font-bold text-[30px] mb-[10px] leading-[100%]">
              forget password
            </h2>

            <p className="text-gray-500 text-sm font-normal normal-case">
              Don't worry, we will help you recover your <br /> account.
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col w-full gap-4 mx-auto my-10">
              {error && (
                <div className="bg-destructive/10 border border-destructive/20 text-destructive px-4 py-2 rounded-md text-sm">
                  {error}
                </div>
              )}

              <div className="mb-4">
                <label htmlFor="email" className="block font-medium text-[16px] capitalize">
                  Email
                </label>

                <input
                  type="email"
                  value={email}
                  id="email"
                  onChange={(e) => setEemail(e.target.value)}
                  className="border border-gray-200 text-sm text-gray-400 w-[542px] p-[10px] focus:outline-none"
                  placeholder="user@example.com"
                />
              </div>

              {/* <div className="flex bg-blue-600 hover:bg-blue-500 justify-center items-center gap-2 px-5 h-[46px] mb-[36px]">
                <button
                  className="text-[14px] text-white capitalize font-medium leading-none"
                  type="submit"
                >
                  continue
                </button>
                <MoveRight className="text-white w-5 h-5" />
              </div> */}

             
                <Button
                  className="leading-none "
                  type="submit" variant='default'
                >
                  continue
                <MoveRight className="text-white w-5 h-5" />
                </Button>
              

              <p className="text-gray-500 text-sm font-medium text-center">
                Don't have an account?
                <span className="text-blue-600">
                  <Link href="/register"> Create yours</Link>
                </span>
              </p>
            </form>
          </div>
        </div>
      ) : step === 2 ? (
        <OtpCode setStep={setStep} />
      ) : (
        <RestPassword setStep={setStep} />
      )}
    </>
  );
}

