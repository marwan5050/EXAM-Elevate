import DashboardBreadcrumb from "./_components/dashboard-breadcrumb/dashboard-breadcrumb";
import Sidebare from "./_components/Sidebare/Sidebare";



export default function layout({children} : {children : React.ReactNode} ) {
  return (
    <>
    
  
    <div className="grid grid-cols-[22.625rem_1fr] gap-4  bg-gray-50">


      <div > 
     <Sidebare />

     </div>
      
      <div >
        <div className="w-full bg-slate-100 mb-6">
          <DashboardBreadcrumb />
        </div>
        {children}
      </div>

      
    </div>

    </>
  )
}
