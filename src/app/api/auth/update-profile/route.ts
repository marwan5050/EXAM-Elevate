import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOption } from "@/auth";
import { Session } from "next-auth";

// Extend Session type for this file only
type SessionWithAccessToken = Session & {
  user?: {
    email?: string;
    name?: string;
    image?: string;
    accessToken?: string;
  };
};

export async function PUT(request: Request) {
  
  try {
    const session = (await getServerSession(authOption)) as SessionWithAccessToken;

    const token = session?.user?.accessToken;

    if (!token) {
      return NextResponse.json(
        { error: "token not provided" },
        { status: 401 }
      );
    }

    const body = await request.json();

    const response = await fetch(`${process.env.API}/auth/editProfile`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        token: token,
      },
      body: JSON.stringify(body),
    });

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json({ error: data.message }, { status: 400 });
    }

    return NextResponse.json({ success: true, user: data.user });

  } catch (err) {
    
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
