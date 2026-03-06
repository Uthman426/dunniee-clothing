// import NextAuth from "next-auth";
// import CredentialsProvider from "next-auth/providers/credentials";
// import bcrypt from "bcryptjs";
// import { connectDB } from "@/lib/db";
// import Admin from "@/models/Admin";

// const handler = NextAuth({
//   providers: [
//     CredentialsProvider({
//       name: "Credentials",
//       credentials: {
//         email: {},
//         password: {},
//       },
//       async authorize(credentials) {
//         await connectDB();

//         const admin = await Admin.findOne({
//           email: credentials.email,
//         });

//         if (!admin) throw new Error("No admin found");

//         const isValid = await bcrypt.compare(
//           credentials.password,
//           admin.password
//         );

//         if (!isValid) throw new Error("Wrong password");

//         return { id: admin._id, email: admin.email };
//       },
//     }),
//   ],
//   session: {
//     strategy: "jwt",
//   },
//   secret: process.env.NEXTAUTH_SECRET,
// });

// export { handler as GET, handler as POST };
import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/mongodb";
import Admin from "@/models/admin";

/* =========================
   AUTH OPTIONS (IMPORTANT)
   ========================= */
export const authOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },

      async authorize(credentials) {
        await connectDB();

        // 1️⃣ Check if admin exists
        const admin = await Admin.findOne({
          email: credentials.email,
        });

        if (!admin) {
          // throw new Error("No admin found");
          return null;
        }

        // 2️⃣ Compare hashed password
        const isValid = await bcrypt.compare(
          credentials.password,
          admin.password
        );

        if (!isValid) {
          // throw new Error("Wrong password");
          return null;
        }

        // 3️⃣ Return safe admin data (NEVER return password)
        return {
          id: admin._id.toString(),
          email: admin.email,
        };
      },
    }),
  ],

  session: {
    strategy: "jwt",
  },

  secret: process.env.NEXTAUTH_SECRET,
};

/* =========================
   NEXTAUTH HANDLER
   ========================= */
const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };