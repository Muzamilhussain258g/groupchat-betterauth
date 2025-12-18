import { configs } from "@/configs/config";
import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { MongoClient } from "mongodb";

const client = new MongoClient(configs.mongodbUri as string);
const db = client.db();

export const auth = betterAuth({
  // ✅ auth methods
  emailAndPassword: {
    enabled: true,
  },

  // ✅ custom user fields YAHAN aate hain
  user: {
    additionalFields: {
      bio: {
        type: "string",
        required: false,
      },
      role:{
        type:"string",
        required:true,
        default:"user"
      }
    },
  },

  // ✅ database adapter (sirf db related cheezein)
  database: mongodbAdapter(db, {
    client,
  }),
});
