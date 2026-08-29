"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { BookType } from "@/schema/BooksSchema";
import { deleteBookAction } from "@/actions/BookActions";
import BookCard from "../components/bookCard";
import UpdateBookModal from "./UpdateBookModal";

export type BookWithId = BookType & {
  _id: string;
};

interface BookListProps {
  books: BookWithId[];
}

export default function BookList({ books }: Readonly<BookListProps>) {
  const router = useRouter();

  const [editingBook, setEditingBook] = useState<BookWithId | null>(null);

  const handleDelete = async (id: string) => {
    const result = await deleteBookAction(id);

    if (!result.success) {
      console.error(result.message);
      return;
    }

    router.refresh();
  };

  return (
    <>
      <div className="grid grid-cols-1 gap-6 pt-4 md:grid-cols-2 xl:grid-cols-4">
        {books.map((book) => (
          <BookCard
            key={book._id}
            book={book}
            onEdit={setEditingBook}
            onDelete={handleDelete}
          />
        ))}
      </div>

      {editingBook && (
        <UpdateBookModal
          book={editingBook}
          open={true}
          onClose={() => setEditingBook(null)}
        />
      )}
    </>
  );
}
