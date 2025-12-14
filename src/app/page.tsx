import { redirect } from "next/navigation";
import { cookies } from "next/headers";

export default function Home() {

  //  check if there's cookie
  const token = cookies().get("token")?.value;
  
  // check if user logged in redirect to home
  if (token) {
    
    redirect("/dashboard/account");
  }

  // if not redirect to login page
  redirect("/login");

  return null;

  
}
