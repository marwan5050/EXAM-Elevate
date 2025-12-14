import Image from "next/image"

import logo from '@/assets/images/folder-code.png';
import tail from '@/assets/images/tail.png';

import focused from '@/assets/images/focused.png';
import smart from '@/assets/images/smart.png';

export default function AuthSidebar() {
  return (
    <>
    <main>

    <div className="min-h-screen bg-gradients flex justify-center">
      
        <div className='content mt-[116px] mb-[116px] w-[458px] '>
          <header>
            <div className='logo flex items-center mb-[136px]'>
              <div className="logo-icon gap-[6px]">
                 <Image src={logo} alt="logo img" /> 
                 </div>
              <div className="logo-content">
                  <h4 className="font-semibold text-xl text-blue-600 capitalize"> exam app</h4>
              </div>
            </div>
          </header>

          <section className="full-content">


          <p className="mb-[60px] font-inter font-bold text-3xl text-gray-800 ">Empower your learning jouney <br/>
            with our smart exam platform.
          </p>

  

          <div className="tail flex mb-[36px]">
            <div className=" tail-icon mr-[16px]  ">
              <Image src={tail}  alt="tail logo"  />
            </div>

            <div className="tail-content">
              <h4 className="capitalize text-xl font-semibold leading-none mb-[10px] text-blue-600">Tailored Diplomas</h4>
              <p className="text-base font-normal leading-none text-gray-700">
                Choose from specialized tracks like<br/> Frontend, Backend, and Mobile<br/> Development.
              </p>
            </div>
          </div>


        <div className="focused flex mb-[36px]">
            <div className=" focus-icon mr-[16px]  ">
              <Image src={focused}  alt="focus logo"  />
            </div>

            <div className="focused-content">
              <h4 className="capitalize text-xl font-semibold leading-none mb-[10px] text-blue-600">Focused Exams</h4>
              <p className="text-base font-normal leading-none text-gray-700">
                Access topic-specific tests including <br/> HTML, CSS, JavaScript, and more.
              </p>
            </div>
          </div>


        <div className="smart flex mb-[36px]">
            <div className=" smart-icon mr-[16px]  ">
              <Image src={smart}  alt="smart logo"  />
            </div>

            <div className="smart-content">
              <h4 className="capitalize text-xl font-semibold leading-none mb-[10px] text-blue-600">Smart Multi-Step Forms</h4>
              <p className="text-base font-normal leading-none text-gray-700">
                Choose from specialized tracks like <br/> Frontend, Backend, and Mobile <br/> Development.
              </p>
            </div>
          </div>


          </section>
          
        </div>
    </div>
    </main>
    </>
  )
}
