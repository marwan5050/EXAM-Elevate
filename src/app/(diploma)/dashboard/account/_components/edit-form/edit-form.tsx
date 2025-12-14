 "use client";
import {toast} from 'react-hot-toast';
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";
import { cn } from "@/lib/utils";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { updateProfileSchema } from "@/lib/schemes/auth.schema";


 import {
   Form,
   FormField,
   FormItem,
   FormControl,
   FormMessage
 } from "@/components/ui/form";
  import {
    Dialog,
    DialogTrigger,
    DialogContent,
    DialogHeader,
    DialogDescription,
    DialogFooter,
  } from "@/components/ui/dialog";


 import { Label } from "@/components/ui/label";
 import { Input } from "@/components/ui/input";
 import { Button } from "@/components/ui/button"
import { UpdateFields } from "@/lib/types/auth";

import {TriangleAlert} from 'lucide-react'
import {Check} from 'lucide-react'


// Extend Session type for this component
type SessionUser = {
  email?: string;
  name?: string;
  image?: string;
  username?: string;
  firstName?: string;
  lastName?: string;
  phone?: string;
};



export default function EditForm() {

   const [serverError, setServerError] = useState("");

   const router = useRouter();

   const {data : session , update} = useSession()
   const user = session?.user as SessionUser | undefined;


   const form = useForm<UpdateFields>({
    
     defaultValues: {
       username: "",
       firstName: "",
       lastName: "",
       email: "",
       password: "",
       rePassword: "",
       phone: "",
     },
     resolver: zodResolver(updateProfileSchema),
   });

  //  get user data on intial render

   useEffect(()=>{

    if(user){
      
      form.setValue('username' , user.username || '')
      form.setValue('firstName' , user.firstName || '')
      form.setValue('lastName' , user.lastName || '')
      form.setValue('email' , user.email || '')

          // PHONE 
        let phone = user.phone || '';

        if (typeof phone !== "string") phone = String(phone);

        // handle egyption number
        if (/^01[0-9]{9}$/.test(phone)) {
          phone = "+2" + phone;
        }

        
        form.setValue("phone", phone);
     }
  

   }, [user, form])


   const onHandleSubmit = async (data: UpdateFields) => {
     console.log(form.formState.errors);
     setServerError("");

     try {

       console.log("Submitting data:", data);

        
       const response = await fetch("/api/auth/update-profile", {
         method: "PUT",
         headers: { "Content-Type": "application/json" },
         body: JSON.stringify(data),
       });

       const result = await response.json();
        
         toast.success("Profile updated successfully!", {
         icon: <Check className="w-6 h-6 text-green-400 " />,
         duration: 2000,
          })

       if (response.ok) {
        await update();
         router.push("/login");
         return;
       }

       // setServerError( "Registration failed");
     } catch (err) {
       setServerError(`${err ||"Something went wrong, try again."}`);
       toast.error("Failed to update profile!", {
      duration: 2000
    })
     }
   };

  const deleteAcount = async () => {
      console.log(form.formState.errors);
      setServerError("");

      try {

        console.log("ACOUNT DELETED:");

          
        const response = await fetch("/api/auth/delete-account", {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          
        });

        const result = await response.json();
          console.log(result , 'result in scuss')
          
        if (response.ok) {
          // Sign out the user and redirect to login
          await signOut({ redirect: false });
          return;
        }

        // setServerError( "Registration failed");
      } catch (err) {
        setServerError(`${err ||"Something went wrong, try again."}`);
        console.log(err );
      }
  };
   

   return (
     <div className=" h-full">
       <div>
        
         
         <Form {...form}>
           <form
             onSubmit={form.handleSubmit(onHandleSubmit)}
             className="flex flex-col gap-4  w-[45.2rem]"
           >
            

             {/* First + Last Name */}
             <div className="flex justify-between w-[33.8rem]">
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


            

             {/* buttons */}

             <div className="buts flex w-full gap-10 ">

                {serverError && (
               <div className="text-red-600 text-sm">Something went wrong {serverError}</div>
             )}

            {/* <Button type="button"  className="w-full bg-red-50 text-red-600 font-medium text-xs hover:bg-red-50 hover:text-red-600" >delete my account</Button> */}

             <Dialog >
                  {/* Trigger – the delete button */}
                <DialogTrigger asChild>
                  <Button
                    type="button"
                    className="w-full bg-red-50 text-red-600 font-medium text-xs hover:bg-red-50 hover:text-red-600"
                  >
                    Delete my account
                  </Button>
                </DialogTrigger>

                {/* Popup Content */}
                <DialogContent className=" p-9">
                  <DialogHeader>
                    {/* <DialogTitle className="text-red-600">Delete Account</DialogTitle> */}
                    <DialogDescription>
                      {/* dialog icon */}
                      <div className='flex justify-center items-center mb-7' > 
                        <div className="p-4 bg-red-100 w-28 h-28 rounded-full flex justify-center items-center" >
                          <div className="flex justify-center items-center  w-20  h-20 rounded-full bg-red-50">
                            <TriangleAlert size={50} className='text-red-600' />
                          </div>
                        </div>
                      </div>
                      {/* dialog content */}
                      <div className='text-center'>
                        <p className="font-medium text-sm text-red-600"> Are you sure you want to delete your account? </p>
                        
                        <span className='font-normal text-[.875rem] text-gray-500'> This action cannot be undone. </span>
                      </div>
                    </DialogDescription>
                  </DialogHeader>

                  <DialogFooter className="flex  gap-3 mt-4">
                    {/* Cancel Button */}
                    <Button variant="secondary" className="w-full" asChild>
                      <DialogTrigger>
                          Cancel
                      </DialogTrigger>
                    </Button>

                    {/* Confirm Delete Button */}
                    <Button
                    className="w-full"
                      variant="destructive"
                      onClick={deleteAcount}
                    >
                      Yes, Delete
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>

             {/* update button */}
            <Button type="submit"  variant='default' className="w-full font-medium text-xs" >save changes</Button>

             </div>


             
           </form>
         </Form>
       </div>
     </div>
   );
 }


