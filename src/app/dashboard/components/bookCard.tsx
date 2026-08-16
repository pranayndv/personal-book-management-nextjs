"use client";

import { BookType } from "@/schema/BooksSchema";
import { Pencil, Trash2 } from "lucide-react";

interface BookCardProps {
  book: BookType & {
    _id: string;
  };

  onEdit?: (
    book: BookType & {
      _id: string;
    },
  ) => void;

  onDelete?: (id: string) => void;
}

const statusConfig = {
  COMPLETED: {
    label: "Completed",
    className: "bg-green-50 text-green-600 border border-green-200",
  },

  READING: {
    label: "Reading",
    className: "bg-blue-50 text-blue-600 border border-blue-200",
  },

  WANT_TO_READ: {
    label: "Want to Read",
    className: "bg-gray-100 text-gray-700 border border-gray-200",
  },
};

export default function BookCard({
  book,
  onEdit,
  onDelete,
}: Readonly<BookCardProps>) {
  const { _id, title, author, tags, status } = book;

  /* =========================================================
     GRADIENT
  ========================================================= */

  const gradients = [
    "from-green-500 to-emerald-300",
    "from-blue-500 to-cyan-300",
    "from-purple-500 to-pink-300",
    "from-red-500 to-rose-300",
    "from-yellow-500 to-orange-300",
    "from-indigo-500 to-violet-300",
    "from-teal-500 to-cyan-300",
  ];

  const gradient = gradients[title.charCodeAt(0) % gradients.length];

  const currentStatus = statusConfig[status];

  /* =========================================================
     EDIT
  ========================================================= */

  const handleEdit = () => {
    onEdit?.(book);
  };

  /* =========================================================
     DELETE
  ========================================================= */

  const handleDelete = () => {
    onDelete?.(_id);
  };

  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm transition-all hover:shadow-lg">
      <div className="flex gap-5">
        {/* ===================================================
            COVER
        ==================================================== */}

        <div
          className={`flex h-28 w-20 shrink-0 items-center justify-center rounded-3xl bg-linear-to-br ${gradient} shadow-md`}
        >
          <span className="text-4xl font-bold text-white">
            {title.charAt(0).toUpperCase()}
          </span>
        </div>

        {/* ===================================================
            DETAILS
        ==================================================== */}

        <div className="flex min-w-0 flex-1 flex-col">
          {/* TITLE + ACTIONS */}

          <div className="flex items-start justify-between gap-2">
            <h2 className="line-clamp-2 text-xl font-bold text-gray-900">
              {title}
            </h2>

            <div className="flex shrink-0 items-center gap-1">
              {/* EDIT */}

              <button
                type="button"
                onClick={handleEdit}
                className="rounded-full p-2 text-gray-400 transition hover:bg-indigo-50 hover:text-indigo-600"
                aria-label={`Edit ${title}`}
                title="Edit book"
              >
                <Pencil size={18} />
              </button>

              {/* DELETE */}

              <button
                type="button"
                onClick={handleDelete}
                className="rounded-full p-2 text-gray-400 transition hover:bg-red-50 hover:text-red-600"
                aria-label={`Delete ${title}`}
                title="Delete book"
              >
                <Trash2 size={18} />
              </button>
            </div>
          </div>

          {/* AUTHOR */}

          <p className="mt-1 text-gray-500">{author}</p>

          {/* STATUS */}

          <span
            className={`
              mt-4
              w-fit
              rounded-full
              px-4
              py-1
              text-sm
              font-medium
              ${currentStatus.className}
            `}
          >
            {currentStatus.label}
          </span>
        </div>
      </div>

      {/* =====================================================
          TAGS
      ====================================================== */}

      {tags && tags.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full p-2 text-gray-400 transition hover:bg-red-50 hover:text-red-600"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
