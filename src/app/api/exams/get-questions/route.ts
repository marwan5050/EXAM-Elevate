import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOption } from "@/auth";
import { Session } from "next-auth";

// Extend Session type for this file only
type SessionWithAccessToken = Session & {
  user?: {
    accessToken?: string;
  };
};

export async function GET(req: Request) {
  try {
    const session = (await getServerSession(authOption)) as SessionWithAccessToken;

    const token = session?.user?.accessToken;

    if (!token) {
      return NextResponse.json(
        { error: "token not provided" },
        { status: 401 }
      );
    }

    // Extract id from URL query parameter
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { error: "id parameter is required" },
        { status: 400 }
      );
    }

    const response = await fetch(`${process.env.API}/questions?exam=${id}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        token: token,
      },
      cache: "no-store",
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: "Failed to fetch questions from backend" },
        { status: response.status }
      );
    }

    const data = await response.json();

    return NextResponse.json({ success: true, data: data });

  } catch (err) {
    console.error("Get questions error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

