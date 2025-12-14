import AccountHeader from "./_components/account-header/account-header"
import AccounteSidenave from "./_components/account-sidenav/accounte-sidenave"



export default function layout({children} : {children : React.ReactNode}) {

  

  return (
    <>
      {/* account header */}
      <AccountHeader/>
       

        <div className="grid grid-cols-[22.625rem_1fr] mx-6   h-5/6 ">

          <div > 
         <AccounteSidenave />
    
         </div>
          
          <div className="bg-white p-6">
            
            {children}
          </div>
    
          
        </div>

    </>
  )
}
