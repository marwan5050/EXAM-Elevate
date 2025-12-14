import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOption } from "@/auth";
import { Session } from "next-auth";

// Extend Session type for this file only
type SessionWithAccessToken = Session & {
  user?: {
    accessToken?: string;
    password?: string
  };
};

export async function GET() {
  
  try {
    const session = (await getServerSession(authOption)) as SessionWithAccessToken;

    const token = session?.user?.accessToken;

    if (!token) {
      return NextResponse.json(
        { error: "token not provided" },
        { status: 401 }
      );
    }

    
    const response = await fetch(`${process.env.API}/subjects`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        token: token,
      },
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: "Failed to fetch subjects from backend" },
        { status: response.status }
      );
    }

    const data = await response.json();

    return NextResponse.json({ success: true, data: data });

  } catch (err) {
    console.error("Get diplomas error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

