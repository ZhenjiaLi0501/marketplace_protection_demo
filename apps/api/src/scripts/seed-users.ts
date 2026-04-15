import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import { pool } from "../config/db";

dotenv.config();

async function seedUsers() {
  const users = [
    {
      name: "Admin User",
      email: "admin@example.com",
      password: "Admin123!",
      role: "admin",
    },
    {
      name: "Manager User",
      email: "manager@example.com",
      password: "Manager123!",
      role: "manager",
    },
    {
      name: "Analyst User",
      email: "analyst@example.com",
      password: "Analyst123!",
      role: "analyst",
    },
    {
      name: "Emily Smith",
      email: "emily@example.com",
      password: "Emily123!",
      role: "analyst",
    },
    {
      name: "Robert Johnson",
      email: "robert@example.com",
      password: "Robert123!",
      role: "analyst",
    },
    {
      name: "Alice Brown",
      email: "alice@example.com",
      password: "Alice123!",
      role: "analyst",
    },
    {
      name: "John Doe",
      email: "john@example.com",
      password: "John123!",
      role: "analyst",
    },
  ];

  try {
    for (const user of users) {
      const passwordHash = await bcrypt.hash(user.password, 10);

      await pool.query(
        `
        INSERT INTO users (name, email, password_hash, role)
        VALUES ($1, $2, $3, $4)
        ON CONFLICT (email)
        DO UPDATE SET
          name = EXCLUDED.name,
          password_hash = EXCLUDED.password_hash,
          role = EXCLUDED.role
        `,
        [user.name, user.email, passwordHash, user.role],
      );
    }

    console.log("Users seeded successfully");
  } catch (error) {
    console.error("seedUsers error:", error);
  } finally {
    await pool.end();
  }
}

seedUsers();
