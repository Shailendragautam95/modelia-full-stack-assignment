import { Request, Response } from "express";
import prisma from "../config/prisma";  // If prisma client is exported here
import path from "path";
import fs from "fs";

export const createGeneration = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;
    const { prompt, style } = req.body;

    if (!req.file) {
      return res.status(400).json({ message: "Image is required" });
    }

    // 20% chance for model overload error
    if (Math.random() < 0.2) {
      return res.status(503).json({ message: "Model overloaded, try again" });
    }

    // Simulate 1–2 seconds delay
    await new Promise((resolve) => setTimeout(resolve, 1000 + Math.random() * 1000));

    // Save uploaded file locally
    const imageUrl = `/uploads/${req.file.filename}`;

    const generation = await prisma.generation.create({
      data: {
        prompt,
        style,
        imageUrl,
        userId,
      },
    });

    res.status(201).json(generation);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const getGenerations = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;
    const limit = parseInt((req.query.limit as string) || "5");

    const generations = await prisma.generation.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      take: limit,
    });

    res.json(generations);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
