import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";

import { connectDB } from "@/lib/mongodb";
import Book from "@/models/Books";

const JWT_SECRET = process.env.JWT_SECRET!;

interface JwtPayload {
  id: string;
  email: string;
}

interface BookQuery {
  userId: string;
  status?: unknown;
  tags?: string;
}

function getUserId(request: NextRequest) {
  const token = request.cookies.get("token")?.value;

  if (!token) {
    throw new Error("Unauthorized");
  }

  const decoded = jwt.verify(token, JWT_SECRET) as JwtPayload;

  return decoded.id;
}

/*
|--------------------------------------------------------------------------
| GET BOOKS
|--------------------------------------------------------------------------
*/

export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const userId = getUserId(request);

    const { searchParams } = new URL(request.url);

    const status = searchParams.get("status");

    const tag = searchParams.get("tag");

const query: BookQuery = {
      userId,
    };

    if (status) {
      query.status = status;
    }

    if (tag) {
      query.tags = tag;
    }

    const books = await Book.find(query).sort({
      createdAt: -1,
    });

    return NextResponse.json({
      success: true,
      count: books.length,
      data: books,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: `Unauthorized : ${error}`,
      },
      {
        status: 401,
      }
    );
  }
}

/*
|--------------------------------------------------------------------------
| CREATE BOOK
|--------------------------------------------------------------------------
*/

export async function POST(request: NextRequest) {
  try {
    await connectDB();

    const userId = getUserId(request);

    const body = await request.json();

    const {
      title,
      author,
      tags,
      status,
    } = body;

    if (!title || !author) {
      return NextResponse.json(
        {
          success: false,
          message: "Title and Author are required.",
        },
        {
          status: 400,
        }
      );
    }

    const book = await Book.create({
      title,
      author,
      tags,
      status,
      userId,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Book created successfully.",
        data: book,
      },
      {
        status: 201,
      }
    );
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