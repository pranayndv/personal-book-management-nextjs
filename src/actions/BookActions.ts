"use server";

import { getSession } from "@/lib/session";
import { BookSchema, BookType } from "@/schema/BooksSchema";
import { revalidatePath } from "next/cache";

export async function getStatisticsAction() {
  try {
    const session = await getSession();

    if (!session.isLoggedIn || !session.token) {
      return {
        success: false,
        message: "Unauthorized",
        data: null,
      };
    }

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_APP_URL}/api/dashboard`,
      {
        method: "GET",
        headers: {
          token: session.token,
        },
        cache: "no-store",
      }
    );

    const result = await response.json();

    return result;
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Something went wrong.",
      data: null,
    };
  }
}



interface GetBooksParams {
  status?: string;
  tag?: string;
}

export async function getBookAction(params: GetBooksParams = {}) {
  try {
    const session = await getSession();

    if (!session.isLoggedIn || !session.token) {
      return {
        success: false,
        message: "Unauthorized",
        data: null,
      };
    }

    const searchParams = new URLSearchParams();

    if (params.status) {
      searchParams.append("status", params.status);
    }

    if (params.tag) {
      searchParams.append("tag", params.tag);
    }

    const url = `${process.env.NEXT_PUBLIC_APP_URL}/api/books${
      searchParams.toString() ? `?${searchParams.toString()}` : ""
    }`;

    const response = await fetch(url, {
      method: "GET",
      headers: {
        token: session.token,
      },
      cache: "no-store",
    });

    const result = await response.json();

    return result;
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Something went wrong.",
      data: null,
    };
  }
}

export interface CreateBookParams {
  title: string;
  author: string;
  tags?: string[];
  status?: "WANT_TO_READ" | "READING" | "COMPLETED";
}

export async function createBookAction(params: CreateBookParams) {
  try {
    const session = await getSession();

    if (!session.isLoggedIn || !session.token) {
      return {
        success: false,
        message: "Unauthorized",
        data: null,
      };
    }

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_APP_URL}/api/books`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          token: session.token,
        },
        body: JSON.stringify({
          title: params.title,
          author: params.author,
          tags: params.tags ?? [],
          status: params.status ?? "WANT_TO_READ",
        }),
        cache: "no-store",
      }
    );

    const result = await response.json();

    if (!response.ok) {
      return {
        success: false,
        message: result.message || "Failed to create book.",
        data: null,
      };
    }

    return result;
  } catch (error) {
    console.error("CREATE BOOK ACTION ERROR:", error);

    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Something went wrong.",
      data: null,
    };
  }
}
/* =========================================================UPDATE BOOK ACTION========================================================= */

export interface UpdateBookType extends BookType {
  id: string;
}

export async function updateBookAction(
  data: UpdateBookType,
) {
  try {
        const session = await getSession();
    console.log("========== UPDATE BOOK ==========");
    console.log("ACTION DATA:", data);
    console.log("BOOK ID:", data.id);
 if (!session.isLoggedIn || !session.token) {
      return {
        success: false,
        message: "Unauthorized",
        data: null,
      };
    }
    const {
      id,
      title,
      author,
      tags,
      status,
    } = data;

    if (!id) {
      console.error("BOOK ID IS MISSING");

      return {
        success: false,
        message: "Book ID is required",
        data: null,
      };
    }

    const validation =
      BookSchema.safeParse({
        title,
        author,
        tags,
        status,
      });

    if (!validation.success) {
      console.error(
        "VALIDATION ERROR:",
        validation.error.flatten(),
      );

      return {
        success: false,
        message:
          validation.error.issues[0]?.message ??
          "Invalid book data",
        data: null,
      };
    }

    const apiUrl = process.env.NEXT_PUBLIC_APP_URL;

    console.log("API URL:", apiUrl);

    if (!apiUrl) {
      throw new Error(
        "NEXT_PUBLIC_API_URL is not defined",
      );
    }

    const updateUrl =
      `${apiUrl}/api/books/${id}`;

    console.log(
      "PATCH URL:",
      updateUrl,
    );

    console.log(
      "PATCH BODY:",
      validation.data,
    );

    const response = await fetch(
      updateUrl,
      {
        method: "PATCH",

        headers: {
          "Content-Type": "application/json",
          token: session.token,
        },
        body: JSON.stringify(
          validation.data,
        ),

        cache: "no-store",
      },
    );

    const responseText =
      await response.text();

    console.log(
      "BACKEND STATUS:",
      response.status,
    );

    console.log(
      "BACKEND RESPONSE:",
      responseText,
    );

    let result;

    try {
      result = responseText
        ? JSON.parse(responseText)
        : null;
    } catch {
      return {
        success: false,
        message:
          "Backend returned invalid JSON",
        data: null,
      };
    }

    if (!response.ok) {
      return {
        success: false,
        message:
          result?.message ??
          "Failed to update book",
        data: null,
      };
    }

    revalidatePath(
      "/dashboard/books",
    );

    return {
      success: true,
      message:
        result?.message ??
        "Book updated successfully",
      data:
        result?.data ??
        result?.book ??
        null,
    };
  } catch (error) {
    console.error(
      "Update book action error:",
      error,
    );

    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Something went wrong while updating the book",
      data: null,
    };
  }
}


// ----------------------------------------------------------delete-----------------------------------



export async function deleteBookAction(id: string) {

          const session = await getSession();
if (!session.isLoggedIn || !session.token) {
      return {
        success: false,
        message: "Unauthorized",
        data: null,
      };
    }
  try {
    if (!id) {
      return {
        success: false,
        message: "Book ID is required.",
        data: null,
      };
    }

    const apiUrl =
      process.env.NEXT_PUBLIC_APP_URL;

    if (!apiUrl) {
      throw new Error(
        "NEXT_PUBLIC_APP_URL is not configured.",
      );
    }

    const deleteUrl =
      `${apiUrl}/api/books/${id}`;

    console.log(
      "DELETE URL:",
      deleteUrl,
    );




   
    const response = await fetch(
      deleteUrl,
      {
        method: "DELETE",

        headers: {
          token: session.token,
        },

        cache: "no-store",
      },
    );

    const responseText =
      await response.text();

    console.log(
      "DELETE STATUS:",
      response.status,
    );

    console.log(
      "DELETE RESPONSE:",
      responseText,
    );

    let result = null;

    try {
      result = responseText
        ? JSON.parse(responseText)
        : null;
    } catch {
      return {
        success: false,
        message:
          "Invalid server response.",
        data: null,
      };
    }

    if (!response.ok) {
      return {
        success: false,
        message:
          result?.message ??
          "Failed to delete book.",
        data: null,
      };
    }

    revalidatePath(
      "/dashboard/books",
    );

    return {
      success: true,
      message:
        result?.message ??
        "Book deleted successfully.",
      data:
        result?.data ?? null,
    };
  } catch (error) {
    console.error(
      "Delete book action error:",
      error,
    );

    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Something went wrong while deleting the book.",
      data: null,
    };
  }
}