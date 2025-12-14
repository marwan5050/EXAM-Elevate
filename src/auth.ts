import { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { LoginResponse } from "./lib/types/auth";

// Define custom types
type CustomUser = {
  id: string;
  accessToken: string;
  user: any;
};

type CustomToken = {
  accessToken?: string;
  user?: any;
};

export const authOption: NextAuthOptions = {
  pages: {
    signIn: "/login",
    signOut: "/login",
    error: "/login",
  },
  providers: [
    Credentials({
      name: "Credentials",
      credentials: {
        email: {},
        password: {},
      },
      authorize: async (credentials) => {
        const response = await fetch(`${process.env.API}/auth/signin`, {
          method: "POST",
          body: JSON.stringify({
            email: credentials?.email,
            password: credentials?.password,
          }),
          headers: {
            "Content-Type": "application/json",
          },
        });

        const payload: ApiResponse<LoginResponse> = await response.json();

        if ("code" in payload) {
            console.log(payload.message)
          throw new Error(payload.message);
          
        }

        return {
          id: payload.user._id,
          accessToken: payload.token,
          user: payload.user,
        } as CustomUser;
      },
    }),
    
  ],
  callbacks: {
    jwt: ({ token, user }) => {
      const customToken = token as CustomToken;
      const customUser = user as CustomUser | undefined;
      
      if (customUser) {
        customToken.accessToken = customUser.accessToken;
        customToken.user = customUser.user;
      }

      return customToken;
    },

    session: ({ session, token }) => {
      const customToken = token as CustomToken;
      if (session.user) {
        session.user = customToken.user;
        (session.user as any).accessToken = customToken.accessToken;
      }
      return session;
    },

  },

  jwt: {
    maxAge: 7 * 24 * 60 * 60, // 7 days
  },

};
