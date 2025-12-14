import z, { string } from 'zod'

 export const loginSchema  = z.object({
    email: z.string().nonempty('Your email is required').email('Invalid email format'),
    password: z.string().trim().nonempty('Your password is required')
    
  }) 



  export const registerSchema = z.object({
    username: string().trim().nonempty('User name is required'),
    firstName: string().trim().nonempty('First name is required'),
    lastName: string().trim().nonempty('Last name is required'),
    email: z.string().nonempty('Your email is required').email('Invalid email format'),
    password: z.string().min(8,'password should be at least 8 chars').regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter")
    .regex(/[0-9]/, "Password must contain at least one number")
    .regex(/[^A-Za-z0-9]/, "Password must contain at least one special character"),
    rePassword : z.string(),
  
  phone: z.preprocess(
  (value) => {
    if (typeof value !== "string") return value;

    // remove +20
    if (value.startsWith("+20")) {
      return "0" + value.slice(3);
    }

    return value;
  },
  z.string().trim()
    .refine(
      (v) => /^01[0125][0-9]{8}$/.test(v),
      { message: "Invalid Egyptian phone number" }
    )
),

  }).refine((values) => values.password === values.rePassword ,{

    message : 'password does not match',
    path : ['rePassword'] 
  });



  export const updateProfileSchema = z.object({
    username: string().trim().nonempty('User name is required'),
    firstName: string().trim().nonempty('First name is required'),
    lastName: string().trim().nonempty('Last name is required'),
    email: z.string().nonempty('Your email is required').email('Invalid email format'),
  phone: z.preprocess(
  (value) => {
    if (typeof value !== "string") return value;

    // remove +20
    if (value.startsWith("+20")) {
      return "0" + value.slice(3);
    }

    return value;
  },
  z.string().trim()
    .refine(
      (v) => /^01[0125][0-9]{8}$/.test(v),
      { message: "Invalid Egyptian phone number" }
    )
),

  });




export const changePassword = z.object({

  oldPassword: z.string().min(1, 'Current password is required').min(8,'password should be at least 8 chars').regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter")
    .regex(/[0-9]/, "Password must contain at least one number")
    .regex(/[^A-Za-z0-9]/, "Password must contain at least one special character"),

    password: z.string().min(8,'password should be at least 8 chars').regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter")
    .regex(/[0-9]/, "Password must contain at least one number")
    .regex(/[^A-Za-z0-9]/, "Password must contain at least one special character"),

    rePassword : z.string(),
  
  }).refine((values) => values.password === values.rePassword ,{

    message : 'password does not match',
    path : ['rePassword'] 
  });  