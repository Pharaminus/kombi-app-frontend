import { Router } from "express";
import type { IStorage } from "./storage";
import { insertUserSchema } from "@shared/schema";

export function registerRoutes(app: Router, storage: IStorage) {
  app.get("/api/users", async (req, res) => {
    const users = await storage.getUsers();
    res.json(users);
  });

  app.post("/api/users", async (req, res) => {
    try {
      const validatedData = insertUserSchema.parse(req.body);
      const user = await storage.createUser(validatedData);
      res.json(user);
    } catch (error) {
      res.status(400).json({ error: "Invalid user data" });
    }
  });
}
