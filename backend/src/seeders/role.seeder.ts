import "dotenv/config";
import mongoose from "mongoose";
import connectDatabase from "../config/database.config";
import RoleModel from "../models/roles-permission.model";
import { RolePermissions } from "../utils/role-permission";

const seedRoles = async (): Promise<void> => {
  await connectDatabase();

  const session = await mongoose.startSession();

  try {
    await session.withTransaction(async () => {
      for (const roleName of Object.keys(RolePermissions) as Array<
        keyof typeof RolePermissions
      >) {
        await RoleModel.updateOne(
          { name: roleName },
          { $set: { permissions: RolePermissions[roleName] } },
          { upsert: true, runValidators: true, session }
        );
      }
    });

    console.log("Workspace roles are ready.");
  } finally {
    await session.endSession();
    await mongoose.disconnect();
  }
};

void seedRoles().catch((error: unknown) => {
  console.error("Failed to seed workspace roles:", error);
  process.exitCode = 1;
});
