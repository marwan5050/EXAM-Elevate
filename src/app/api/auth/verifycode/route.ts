import { NextResponse } from "next/server";

export async function POST(request: Request) {
    
  try {
    const body = await request.json();

    const response = await fetch(`${process.env.API}/auth/verifyResetCode`, {
      method: "POST",

      body: JSON.stringify(body),

      headers: {
        "Content-Type": "application/json",
      },
      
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
