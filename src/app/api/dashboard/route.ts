import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";

import { connectDB } from "@/lib/mongodb";
import Book from "@/models/Books";

const JWT_SECRET = process.env.JWT_SECRET!;

interface JwtPayload {
  id: string;
  email: string;
}

function getUserId(request: NextRequest): string {
  const token = request.cookies.get("token")?.value;

  if (!token) {
    throw new Error("Unauthorized");
  }

  const decoded = jwt.verify(token, JWT_SECRET) as JwtPayload;

  return decoded.id;
}

export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const userId = getUserId(request);

    const [
      totalBooks,
      wantToRead,
      reading,
      completed,
      recentBooks,
    ] = await Promise.all([
      Book.countDocuments({ userId }),

      Book.countDocuments({
        userId,
        status: "WANT_TO_READ",
      }),

      Book.countDocuments({
        userId,
        status: "READING",
      }),

      Book.countDocuments({
        userId,
        status: "COMPLETED",
      }),

      Book.find({ userId })
        .sort({ createdAt: -1 })
        .limit(5),
    ]);

    const readingProgress =
      totalBooks === 0
        ? 0
        : Number(((completed / totalBooks) * 100).toFixed(2));

    return NextResponse.json({
      success: true,
      data: {
        statistics: {
          totalBooks,
          wantToRead,
          reading,
          completed,
          readingProgress,
        },
        recentBooks,
      },
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Unauthorized",
      },
      {
        status: 401,
      }
    );
  }
}