// import { NextResponse } from "next/server";

// export async function DELETE(request: Request) {
    
//   try {
//     const body = await request.json();

//     const response = await fetch(`${process.env.API}/auth/deleteMe`, {
//       method: "DELETE",

//       body: JSON.stringify(body),

//       headers: {
//         "Content-Type": "application/json",
//       },
      
//     });

//     const data = await response.json();

//     if (!response.ok) {
//       return NextResponse.json({ error: data.message }, { status: 400 });
//     }

//     return NextResponse.json({ success: true, user: data.user });
//   } catch (err) {
//     return NextResponse.json({ error: "Server error" }, { status: 500 });
//   }
// }


import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOption } from "@/auth";
import { Session } from "next-auth";

// Extend Session type for this file only
type SessionWithToken = Session & {
  user?: {
    email?: string;
    name?: string;
    username?: string;
    accessToken?: string;
  };
};

export async function DELETE() {
  try {
    const session = (await getServerSession(authOption)) as SessionWithToken;

    if (!session?.user?.accessToken) {
      return NextResponse.json(
        { error: "token not provided" },
        { status: 401 }
      );
    }

    const token = session.user.accessToken;

    const response = await fetch(`${process.env.API}/auth/deleteMe`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        token: token, 
      },
    });

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json({ error: data.message }, { status: 400 });
    }

    return NextResponse.json({ success: true });

  } catch (err) {
    console.log(err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
