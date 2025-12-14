import * as React from "react"

import { cn } from "@/lib/utils"

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(         
                      
          "flex h-9 w-full  border border-gray-200 gap-2 text-sm text-gray-400 p-2 font-normal  file:font-medium file:text-gray-400 placeholder:font-geistMono focus-visible:outline-none focus-visible:ring-1 focus-visible:border-blue-600 disabled:cursor-not-allowed  ",
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Input.displayName = "Input"

export { Input }
