"use client";

 import { useState } from "react";
 import { Eye, EyeOff } from "lucide-react";
 import {Check} from 'lucide-react'
 import { useForm } from "react-hook-form";
 import { zodResolver } from "@hookform/resolvers/zod";

 import { UpdatePassword} from "@/lib/types/auth";
 import { changePassword } from "@/lib/schemes/auth.schema";

 import {
   Form,
   FormField,
   FormItem,
   FormControl,
   FormMessage
 } from "@/components/ui/form";
 import { Label } from "@/components/ui/label";
 import { Input } from "@/components/ui/input";
 import { Button } from "@/components/ui/button"
import toast from "react-hot-toast";


 export default function ChangePasswordForm() {
   
   const [currentPass, setCurrentPass] = useState(false);
   const [showRePass, setShowRePass] = useState(false);
   const [serverError, setServerError] = useState("");
   const [show, setShow] = useState(false);

   const form = useForm<UpdatePassword>({
    
     defaultValues: {
       
       oldPassword: "",
       password: "",
       rePassword: "",
       
     },
     resolver: zodResolver(changePassword),
   });



   const onHandleSubmit = async (data: UpdatePassword) => {
     console.log(form.formState.errors);

     setServerError("");

     try {

        await fetch("/api/auth/change-password", {
         method: "PATCH",
         headers: { "Content-Type": "application/json" },
         body: JSON.stringify(data),
       });

       toast.success("Your password has been updated.", {
                icon: <Check className="w-6 h-6 text-green-400 " />,
                duration: 3000,
                 });

       // setServerError( "Registration failed");
     } catch (err) {
       setServerError(`${err ||"Something went wrong, try again."}`);
       toast.error("Failed to update password!", {
             duration: 3000
           });
     }
   };


   return (

     <div className="w-[45.2rem] h-full">
       <div>
        
         <Form {...form}>
           <form
             onSubmit={form.handleSubmit(onHandleSubmit)}
             className="flex flex-col gap-4">
            

              {/* current password input */}
                <FormField
                  control={form.control}
                  name="oldPassword"
                  render={({ field }) => (
                  <FormItem>
                    <Label>Current Password</Label>
                    <FormControl>
                      <div className="relative">
                        <Input
                          type={currentPass ? "text" : "password"}
                          placeholder="********"
                          {...field}
                           className={
                            form.formState.errors.oldPassword &&
                           "border-red-600 focus-visible:border-red-600 focus-visible:ring-red-600"
                          }
                        />
                        <button
                          type="button"
                          onClick={() => setCurrentPass(!currentPass)}
                          className="absolute top-1/2 -translate-y-1/2 right-2 text-gray-500"
                         >
                           {currentPass ? <EyeOff size={18} /> : <Eye size={18} />}
                         </button>
                       </div>
                     </FormControl>
                     <FormMessage />
                   </FormItem>
                   )}
                 />


            {/* password input */}
                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                  <FormItem>
                    <Label>New Password</Label>
                    <FormControl>
                      <div className="relative">
                        <Input
                          type={show ? "text" : "password"}
                          placeholder="********"
                          {...field}
                           className={
                            form.formState.errors.password &&
                           "border-red-600 focus-visible:border-red-600 focus-visible:ring-red-600"
                          }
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

             {/* Confirm Password */}
             <FormField
               control={form.control}
               name="rePassword"
               render={({ field }) => (
                <FormItem>
                  <Label>Confirm Password</Label>
                  <div className="relative">
                    <FormControl>
                      <Input
                        {...field}
                        type={showRePass ? "text" : "password"}
                        placeholder="********"
                        className={
                            form.formState.errors.rePassword &&
                             "border-red-600 focus-visible:border-red-600 focus-visible:ring-red-600"
                           }
                       />
                     </FormControl>

                     <button
                       type="button"
                       onClick={() => setShowRePass(!showRePass)}
                       className="absolute bottom-3 right-3"
                    >
                      {showRePass ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                  <FormMessage />
                 </FormItem>
              )}
            />

             {serverError && (
               <div className="text-red-600 text-sm"> {serverError}</div>
             )}

            <Button type="submit"  variant='default' >update password</Button>

             
           </form>
         </Form>
       </div>
     </div>
   );
 }


  