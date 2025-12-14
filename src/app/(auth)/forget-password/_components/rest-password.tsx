

'use client'

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff } from 'lucide-react';

type SetStepFunction = (step: number) => void;

export default function RestPassword({ setStep }: { setStep: SetStepFunction }) {

  const [formData, setFormData] = useState({
    email: '',
   password: '',
    rePassword: '',
    
  });
  

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [show, setShow] = useState(false);
  const [showRePassword, setShowRePassword] = useState(false);
  const [error , setError] = useState('');
  
  const router = useRouter();

 // regex from backend
  const passwordRegex = /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/;
  const shortPasswordMsg = 'Must include uppercase, lowercase, number & special char';


  // 🔥 1) جلب الإيميل من Local Storage
  useEffect(() => {
    const savedEmail = localStorage.getItem("forget-email");
    if (savedEmail) {
      setFormData((prev) => ({ ...prev, email: savedEmail }));
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    if (!formData.rePassword) {
      newErrors.rePassword = 'Please confirm your password';
    } else if (formData.password !== formData.rePassword) {
      newErrors.rePassword = 'Passwords do not match';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    

    try {

      const payload = {
      email: formData.email,
      newPassword: formData.password,
    };

      const response = await fetch('/api/auth/rest-password', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

        const result = await response.json();

               console.log('Submitting:', result); 

         if (response.ok) {

          // 🧹 حذف بيانات forget password
        localStorage.removeItem("forget-email");
        localStorage.removeItem("forget-step");

      // 🔥 بعد نجاح الريجستر
      router.push("/login");
      return;
    }

    // لو في error من الـ API
    console.log(result.error);
    setError(result.error ||  'Registration failed, please try again.' );


    } catch (error) {
      console.error('Registration error:', error);
      setError('An unexpected error occurred. Please try again later.' );
    }
  };

  const passwordsMatch = formData.password && formData.rePassword && formData.password === formData.rePassword;
  const passwordsMisMatch = formData.password && formData.rePassword && formData.password !== formData.rePassword;

  return (

         <div className="flex justify-center items-center  h-screen">

      <div>
        <h2 className="font-inter font-bold text-[30px] leading-[100%] mb-[10px]" >Create a New Password </h2>
      <p className=" text-gray-500 text-base font-normal  "> Create a new strong password for your account  </p>

        <form onSubmit={handleSubmit} className="flex flex-col w-full  gap-4 mx-auto my-10 ">
            {errors ? (
                <div className="text-red-600 px-4 py-2  text-sm">{error}</div>
                
              ) : null}

              {/* password */}

              <div className="relative ">
                  <label htmlFor="password" className="block   font-medium text-[16px] leading-[1] capitalize"> new Password</label>
                  <input type={show ? "text" : "password"} id="password"  
                  className={`
                     border-[1px]  
                     ${passwordsMisMatch ? 'border-red-500' : 'border-gray-200'}
                      text-sm text-gray-400
                      w-[542px] p-[10px] 
                      focus:outline-none
                      font-normal
                      leading-[100%]
                    `}
                    
                    name="password" placeholder="********"
                    value={formData.password } onChange={handleChange} />
                                  
                    <button
                      type="button"
                      onClick={() => setShow(!show)}
                      className="absolute bottom-3 right-2  text-gray-500 hover:text-gray-800"
                      >
                      {show ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
              </div>

              {/* confirm password */}

              <div className="relative ">
                  <label htmlFor="rePassword" className="block   font-medium text-[16px] leading-[1] capitalize">confirm new Password</label>
                  <input type={showRePassword ? "text" : "password"} id="rePassword"  
                  className={`
                     border-[1px] 
                     ${passwordsMisMatch ? 'border-red-500' : 'border-gray-200'}
                      text-sm text-gray-400
                      w-[542px] p-[10px] 
                      focus:outline-none
                      
                      font-normal
                      leading-[100%]
                      
                    
                    `}
                    name="rePassword" placeholder="********" 
                    value={formData.rePassword} onChange={handleChange} />
                                  
                    <button
                      type="button"
                      onClick={() => setShowRePassword(!showRePassword)}
                      className="absolute bottom-3 right-2  text-gray-500 hover:text-gray-800"
                      >
                      {showRePassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>

                    
              </div>
                      {/* error message */}
                      {passwordsMisMatch && (
                        <p className="text-red-500 text-sm mt-1">
                          Passwords didn't match
                        </p>
                      )}
              
        
            <button disabled={!passwordsMatch}
             className={`
                bg-blue-600 hover:bg-blue-500 mt-4 mb-[36px] text-[14px]
                 gap-[10px] h-[46px] text-white capitalize  
                  font-medium
                      leading-[100%]
                      ${!passwordsMatch ? "opacity-50 hover:bg-blue-600" : ""}
              `} type="submit"> rest password </button>
  
              <p className=" text-gray-500 text-sm font-medium text-center"> Don't have an account? <span  className="text-blue-600 "> <Link href={`/register`}> create yours</Link>  </span></p>
        </form>
        
      </div>
   </div>


  );
}
