"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { updateBookAction } from "@/actions/BookActions";
import { Form } from "@/components/form/Form";
import FormField from "@/components/FormField";
import Button from "@/components/Button";

import { BookSchema, BookType } from "@/schema/BooksSchema";
import { useEncryptionState } from "@/hooks/useEncryptionState";
import TagSelect from "./SelectTag";
import { statuses } from "./types";
import FormMessage from "./FormMessage";

interface EditBookModalProps {
  book: BookType & {
    _id: string;
  };
  open: boolean;
  onClose: () => void;
}

export default function EditBookModal({
  book,
  open,
  onClose,
}: Readonly<EditBookModalProps>) {
  const router = useRouter();

  const methods = useForm<BookType>({
    resolver: zodResolver(BookSchema),
    defaultValues: {
      title: book.title,
      author: book.author,
      tags: book.tags ?? [],
      status: book.status,
    },
  });

  const { control } = methods;

  const [selectedTags, setSelectedTags] = useState<string[]>(book.tags ?? []);

  const [loading, setLoading] = useState(false);

  const [state, execute] = useEncryptionState(updateBookAction, {
    initialState: {
      success: false,
      message: "",
      data: null,
    },
    onSuccess: () => {
      onClose();
      router.refresh();
    },
  });

  useEffect(() => {
    methods.reset({
      title: book.title ?? "",
      author: book.author ?? "",
      tags: book.tags ?? [],
      status: book.status ?? "WANT_TO_READ",
    });

    setSelectedTags(book.tags ?? []);
  }, [book, methods]);

  const closeModal = () => {
    if (loading) return;

    onClose();
  };

  const handleSubmit = async (data: BookType) => {
    try {
      setLoading(true);

      await execute({
        id: book._id,
        ...data,
      });
    } finally {
      setLoading(false);
    }
  };

  if (!open) {
    return null;
  }

  return (
    <div
      className="
        fixed
        inset-0
        z-50
        flex
        items-center
        justify-center
        bg-black/50
        px-4
        py-6
        backdrop-blur-sm
      "
    >
      <div
        className="
          w-full
          max-w-lg
          overflow-hidden
          rounded-2xl
          bg-white
          shadow-2xl
        "
      >
        <div className="flex items-start justify-between border-b border-gray-100 px-6 py-5">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Edit Book</h2>

            <p className="mt-1 text-sm text-gray-500">
              Update your book details.
            </p>
          </div>

          <button
            type="button"
            onClick={closeModal}
            disabled={loading}
            className="
              rounded-full
              p-2
              text-gray-400
              transition-colors
              hover:bg-gray-100
              hover:text-gray-700
              focus:outline-none
              focus:ring-2
              focus:ring-gray-200
              disabled:cursor-not-allowed
              disabled:opacity-50
            "
          >
            <X size={20} />
          </button>
        </div>

        <Form methods={methods} onSubmit={handleSubmit}>
          <div className="space-y-5 px-6 py-6">
            <FormField
              control={control}
              name="title"
              label="Title"
              placeholder="Enter book title"
            />

            <FormField
              control={control}
              name="author"
              label="Author"
              placeholder="Enter author name"
            />

            <FormField
              select
              control={control}
              name="status"
              label="Status"
              options={statuses}
            />

            <TagSelect
              selectedTags={selectedTags}
              setSelectedTags={setSelectedTags}
              methods={methods}
            />

            <FormMessage message={state?.message} success={state?.success} />

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={closeModal}
                disabled={loading}
                className="
                  w-full
                  rounded-lg
                  border
                  border-gray-300
                  px-4
                  py-3
                  text-sm
                  font-semibold
                  text-gray-700
                  transition-colors
                  hover:bg-gray-50
                  disabled:cursor-not-allowed
                  disabled:opacity-50
                "
              >
                Cancel
              </button>

              <Button type="submit" fullWidth>
                {loading ? "Updating..." : "Update Book"}
              </Button>
            </div>
          </div>
        </Form>
      </div>
    </div>
  );
}
