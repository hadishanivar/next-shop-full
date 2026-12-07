import NextAuth from "next-auth/next";

import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs"

import db from "@/utils/db";
import User from "@/models/user";
import sampleUsers from "@/data/users";

export default NextAuth({
  session: {
    strategy: "jwt",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user?._id) token._id = user._id;

      if (user?.isAdmin) token.isAdmin = user.isAdmin;

      return token;
    },
    async session({ session, token }) {
      if (token?._id) session.user._id = token._id;

      if (token?.isAdmin) session.user.isAdmin = token.isAdmin;

      return session ;
    },
  },

  //blue 

  providers : [
    CredentialsProvider({
        async authorize(credentials){
            await db.connect()
            const user = await User?.findOne({
                email : credentials?.email,
            })
            if(user && bcrypt.compareSync(credentials?.password , user.password)){
                const sampleUser = sampleUsers.find((item) => item.email === user.email);
                return {
                    _id : user._id ,
                    name : sampleUser?.name || user.name ,
                    email : user.email ,
                    image : 'f',
                    isAdmin : user.isAdmin
                }
            }

        }
    })
  ]
});
