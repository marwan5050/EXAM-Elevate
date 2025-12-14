'use client'

type ErorrProps = {

    error : Error & { digest ? : string },

    reset : ()=> void;
}

export default function error({error , reset} : ErorrProps) {

  return (
    <>
    <html>
        <body>
            <div>
                    <h2> Error </h2>
                    <p> {error.message} </p>

                    <button onClick={ reset} > Try Again </button>
                </div>
        </body>
    </html>
</>
  )
}
