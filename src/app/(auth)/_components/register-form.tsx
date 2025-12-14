 "use client";

 import PhoneInput from "react-phone-number-input"
 import "react-phone-number-input/style.css"
 import { cn } from "@/lib/utils"

 import { useState } from "react";
 import Link from "next/link";
 import { useRouter } from "next/navigation";
 import { Eye, EyeOff } from "lucide-react";
 import { useForm } from "react-hook-form";
 import { zodResolver } from "@hookform/resolvers/zod";

 import { RegisterFields } from "@/lib/types/auth";
 import { registerSchema } from "@/lib/schemes/auth.schema";

 import {
   Form,
   FormField,
   FormItem,
   FormControl,
   FormMessage
 } from "@/components/ui/form";
 import { Label } from "@/components/ui/label";
 import { Input } from "@/components/ui/input";
 import { Button } from "@/components/ui/button";
 import { Spinner  } from "@/components/ui/spinner";



 export default function RegisterForm() {
   
   const [showRePass, setShowRePass] = useState(false);
   const [serverError, setServerError] = useState("");
   const [show, setShow] = useState(false);

   const router = useRouter();

   const form = useForm<RegisterFields>({
    
     defaultValues: {
       username: "",
       firstName: "",
       lastName: "",
       email: "",
       password: "",
       rePassword: "",
       phone: "",
     },
     resolver: zodResolver(registerSchema),
   });



   const onHandleSubmit = async (data: RegisterFields) => {
     console.log(form.formState.errors);
     setServerError("");

     try {

       const response = await fetch("/api/auth/register", {
         method: "POST",
         headers: { "Content-Type": "application/json" },
         body: JSON.stringify(data),
       });

       const result = await response.json();
        console.log(result , 'result in scuss')
       if (response.ok) {
         router.push("/login");
         return;
       }

       // setServerError( "Registration failed");
     } catch (err) {
       setServerError(`${err ||"Something went wrong, try again."}`);
     }
   };

   return (
     <div className="flex justify-center items-center h-full">
       <div>
        
         <h2 className="font-inter font-bold text-3xl text-gray-800 leading-[100%] capitalize" >create account</h2>
         <Form {...form}>
           <form
             onSubmit={form.handleSubmit(onHandleSubmit)}
             className="flex flex-col gap-4 mx-auto my-10"
           >
            

             {/* First + Last Name */}
             <div className="flex justify-between w-[542px]">
               <FormField
                 control={form.control}
                 name="firstName"
                 render={({ field }) => (
                   <FormItem>
                     <Label>First name</Label>
                     <FormControl>
                       <Input
                         {...field}
                         placeholder="Ahmed"
                         className={
                             form.formState.errors.firstName &&
                             "border-red-600 focus-visible:border-red-600 focus-visible:ring-red-600"
                           }
                       />
                     </FormControl>
                     <FormMessage />
                   </FormItem>
                 )}
               />

               {/* last name */}
               <FormField
                 control={form.control}
                 name="lastName"
                 render={({ field }) => (
                   <FormItem>
                     <Label>Last name</Label>
                     <FormControl>
                       <Input
                         {...field}
                         placeholder="Abdullah"
                         className={
                             form.formState.errors.lastName &&
                             "border-red-600 focus-visible:border-red-600 focus-visible:ring-red-600"
                           }
                       />
                     </FormControl>
                     <FormMessage />
                   </FormItem>
                 )}
               />
             </div>

             {/* Username */}
             <FormField
               control={form.control}
               name="username"
               render={({ field }) => (
                 <FormItem>
                   <Label>Username</Label>
                   <FormControl>
                     <Input
                       {...field}
                       placeholder="user123"
                       className={
                             form.formState.errors.username &&
                             "border-red-600 focus-visible:border-red-600 focus-visible:ring-red-600"
                           }
                     />
                   </FormControl>
                   <FormMessage />
                 </FormItem>
               )}
             />

             {/* Email */}
             <FormField
               control={form.control}
               name="email"
               render={({ field }) => (
                 <FormItem>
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
                   <FormMessage />
                 </FormItem>
               )}
             />

               {/* Phone */}
             <FormField
               control={form.control}
               name="phone"
               render={({ field }) => (
                 <FormItem>
                   <Label>Phone</Label>
                   <FormControl>
                     <PhoneInput
                       international
                       withCountryCallingCode
                       defaultCountry="EG"
                       value={field.value}
                       onChange={field.onChange}
                       inputComponent={Input}
                       className={cn(
                           form.formState.errors.phone
                             ? "border-red-600 focus-visible:border-red-600 focus-visible:ring-red-600"
                             : "border-gray-200",
                           "[&_ .PhoneInputCountryIcon]:w-6",
                           "[&_ .PhoneInputCountryIcon]:h-4",
                           "[&_ .PhoneInputCountrySelect]:max-h-[200px]",
                           "[&_ .PhoneInputCountrySelect]:overflow-y-auto",
                           "[&_ .PhoneInputCountrySelect]:absolute",
                           "[&_ .PhoneInputCountrySelect]:z-10"
                         )} 
                         />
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
                    <Label>Password</Label>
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
               <div className="text-red-600 text-sm">Something went wrong {serverError}</div>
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
                    "creat account"
                  )}
                </Button>

             <p className="text-gray-500 text-sm text-center">
               Already have an account?{" "}
               <Link href="/login" className="text-blue-600">
                 login
               </Link>
             </p>
           </form>
         </Form>
       </div>
     </div>
   );
 }

  