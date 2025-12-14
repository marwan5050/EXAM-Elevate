import DiplomasHeader from "./_components/diplomas-header/diplomas-header"


export default function layout({children} : {children : React.ReactNode}) {
  return (
    <>
    
        <DiplomasHeader />

        {children}
    </>
  )
}
