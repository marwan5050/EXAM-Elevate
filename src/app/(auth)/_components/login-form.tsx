'use client'

import { useState } from "react";
import { Eye, EyeOff } from 'lucide-react';
import { signIn } from "next-auth/react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import {zodResolver} from '@hookform/resolvers/zod'
import { LoginFields } from "@/lib/types/auth";
import { loginSchema } from "@/lib/schemes/auth.schema";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage
} from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Spinner  } from "@/components/ui/spinner";






export default function LoginForm() {


  const [show, setShow] = useState(false);
  const [serverError, setServerError] = useState("");

  
  const form = useForm<LoginFields>({

    defaultValues:{

      email: '',
      password: ''
    },

    resolver: zodResolver(loginSchema)
  })

  
  
  const onHandleSubmit = async (data: LoginFields) => {
    setServerError("");

    try {

      const response = await signIn("credentials", {
          email: data.email,
          password : data.password  ,
          redirect: false,
      });
          // success
       if (response?.ok) {
          const callbackUrl = new URLSearchParams(location.search).get("callbackUrl") || "/dashboard";
           

          return (location.href = callbackUrl);
         }

      if (response?.error) {
        setServerError("Invalid email or password");
        return;
      }

      
    } catch (err) {
      setServerError("Something went wrong. Try again.");
    }
  };
    

  return (
    <>
    <div className="flex justify-center items-center  h-full">

      <div className="w-[28.2rem]">
        <h2 className="font-inter font-bold text-[30px] leading-[100%]" >Login</h2>
      <Form {...form}> 
        <form onSubmit={form.handleSubmit(onHandleSubmit)} className="flex flex-col w-full  gap-4 mx-auto my-10 ">
            

              
                  {/* email input */}
                   <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                    <FormItem className="mb-4">
                      <Label>Email</Label>

                      <FormControl>
                        <Input
                          {...field}
                          type="email"
                          placeholder="user@example.com"
                          className={
                            form.formState.errors.email &&
                            "border-red-600 focus-visible:border-red-600 focus-visible:ring-red-600"
                          }
                        />
                      </FormControl>

                      <FormMessage className="text-red-600 text-sm" />
                    </FormItem>
                    )}
                  />

                {/* password input */}
                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Input
                          type={show ? "text" : "password"}
                          placeholder="********"
                          {...field}
                        />
                        <button
                          type="button"
                          onClick={() => setShow(!show)}
                          className="absolute top-1/2 -translate-y-1/2 right-2 text-gray-500"
                        >
                          {show ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                  )}
                />


              <p className="capitalize mb-4  text-blue-600  font-medium line-height:100% text-[14px] text-right">
                <Link href={`/forget-password`}> forget your password? </Link>    
              </p>
        
                  { serverError && (
                <div className=" border border-bg-red-600 text-red-600 text-sm px-4 py-2 text-center bg-red-50">{serverError} </div>
              )}

              

                <Button
                  type="submit"
                  className="gap-3 leading-none min-w-[120px]"
                  variant="default"
                  disabled={form.formState.isSubmitting || !form.formState.isDirty}
                >
                  {form.formState.isSubmitting ? (
                    <>
                      <Spinner  className="size-5 text-gray-400" />
                      Loading...
                    </>
                  ) : (
                    "Login"
                  )}
                </Button>

              <p className=" text-gray-500 text-sm font-medium text-center"> Don't have an account? <span  className="text-blue-600 "> <Link href={`/register`}> create yours</Link>  </span></p>
        </form> 
      </Form>
      </div>
   </div>
    
    </>
  )
}


