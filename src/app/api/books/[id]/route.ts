import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { Types } from "mongoose";

import { connectDB } from "@/lib/mongodb";
import Book from "@/models/Books";

const JWT_SECRET = process.env.JWT_SECRET!;

interface JwtPayload {
  id: string;
  email: string;
}

interface RouteContext {
  params: Promise<{
    id: string;
  }>;
}

function getUserId(request: NextRequest): string {
  const token = request.cookies.get("token")?.value;

  if (!token) {
    throw new Error("Unauthorized");
  }

  const decoded = jwt.verify(token, JWT_SECRET) as JwtPayload;

  return decoded.id;
}

function isValidObjectId(id: string): boolean {
  return Types.ObjectId.isValid(id);
}

/* -------------------------------------------------------------------------- */
/*                                  GET BOOK                                  */
/* -------------------------------------------------------------------------- */

export async function GET(
  request: NextRequest,
  { params }: RouteContext
) {
  try {
    await connectDB();

    const userId = getUserId(request);

    const { id } = await params;

    if (!isValidObjectId(id)) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid Book ID.",
        },
        { status: 400 }
      );
    }

    const book = await Book.findOne({
      _id: id,
      userId,
    });

    if (!book) {
      return NextResponse.json(
        {
          success: false,
          message: "Book not found.",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: book,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Unauthorized",
      },
      { status: 401 }
    );
  }
}

/* -------------------------------------------------------------------------- */
/*                                 UPDATE BOOK                                */
/* -------------------------------------------------------------------------- */

export async function PUT(
  request: NextRequest,
  { params }: RouteContext
) {
  try {
    await connectDB();

    const userId = getUserId(request);

    const { id } = await params;

    if (!isValidObjectId(id)) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid Book ID.",
        },
        { status: 400 }
      );
    }

    const body = await request.json();

    const { title, author, tags, status } = body;

    const updatedBook = await Book.findOneAndUpdate(
      {
        _id: id,
        userId,
      },
      {
        title,
        author,
        tags,
        status,
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedBook) {
      return NextResponse.json(
        {
          success: false,
          message: "Book not found.",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Book updated successfully.",
      data: updatedBook,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Unauthorized",
      },
      { status: 401 }
    );
  }
}

/* -------------------------------------------------------------------------- */
/*                                 DELETE BOOK                                */
/* -------------------------------------------------------------------------- */

export async function DELETE(
  request: NextRequest,
  { params }: RouteContext
) {
  try {
    await connectDB();

    const userId = getUserId(request);

    const { id } = await params;

    if (!isValidObjectId(id)) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid Book ID.",
        },
        { status: 400 }
      );
    }

    const deletedBook = await Book.findOneAndDelete({
      _id: id,
      userId,
    });

    if (!deletedBook) {
      return NextResponse.json(
        {
          success: false,
          message: "Book not found.",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Book deleted successfully.",
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Unauthorized",
      },
      { status: 401 }
    );
  }
}