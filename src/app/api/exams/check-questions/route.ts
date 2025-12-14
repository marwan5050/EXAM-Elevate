
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOption } from "@/auth";
import { Session } from "next-auth";

type SessionWithAccessToken = Session & {
  user?: {
    accessToken?: string;
  };
};

export async function POST(request: Request) {
  try {
    const session = (await getServerSession(authOption)) as SessionWithAccessToken;
    const token = session?.user?.accessToken;

    if (!token) {
      return NextResponse.json({ error: "token not provided" }, { status: 401 });
    }

    const body = await request.json();

    const response = await fetch(`${process.env.API}/questions/check`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "token": token, 
      },
      body: JSON.stringify(body),
    });

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json({ error: data.message || "API error" }, { status: response.status });
    }

    return NextResponse.json(data);
  } catch (err) {
    console.error("Exam check error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}