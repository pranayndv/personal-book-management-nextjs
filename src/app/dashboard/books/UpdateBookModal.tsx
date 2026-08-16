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

/* =========================================================
   OPTIONS
========================================================= */

const statuses = [
  {
    label: "Want to Read",
    value: "WANT_TO_READ",
  },
  {
    label: "Reading",
    value: "READING",
  },
  {
    label: "Completed",
    value: "COMPLETED",
  },
];

const availableTags = [
  {
    label: "Programming",
    value: "Programming",
  },
  {
    label: "Self Help",
    value: "Self Help",
  },
  {
    label: "Productivity",
    value: "Productivity",
  },
  {
    label: "Career",
    value: "Career",
  },
];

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

  /* =========================================================
     RESET FORM WHEN BOOK CHANGES
  ========================================================= */

  useEffect(() => {
    methods.reset({
      title: book.title ?? "",
      author: book.author ?? "",
      tags: book.tags ?? [],
      status: book.status ?? "WANT_TO_READ",
    });

    setSelectedTags(book.tags ?? []);
  }, [book, methods]);

  /* =========================================================
     CLOSE MODAL
  ========================================================= */

  const closeModal = () => {
    if (loading) return;

    onClose();
  };

  /* =========================================================
     SUBMIT
  ========================================================= */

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
        {/* =====================================================
            HEADER
        ====================================================== */}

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

        {/* =====================================================
            FORM
        ====================================================== */}

        <Form methods={methods} onSubmit={handleSubmit}>
          <div className="space-y-5 px-6 py-6">
            {/* =================================================
                TITLE
            ================================================== */}

            <FormField
              control={control}
              name="title"
              label="Title"
              placeholder="Enter book title"
            />

            {/* =================================================
                AUTHOR
            ================================================== */}

            <FormField
              control={control}
              name="author"
              label="Author"
              placeholder="Enter author name"
            />

            {/* =================================================
                STATUS
            ================================================== */}

            <FormField
              select
              control={control}
              name="status"
              label="Status"
              options={statuses}
            />

            {/* =================================================
                TAGS
            ================================================== */}

            <div className="space-y-3">
              <label className="block text-sm font-medium text-gray-700">
                Tags
              </label>

              {/* TAG SELECT */}

              <select
                value=""
                onChange={(e) => {
                  const tag = e.target.value;

                  if (!tag) return;

                  if (selectedTags.includes(tag)) {
                    return;
                  }

                  const newTags = [...selectedTags, tag];

                  setSelectedTags(newTags);

                  methods.setValue("tags", newTags, {
                    shouldValidate: true,
                    shouldDirty: true,
                  });
                }}
                className="
                  w-full
                  cursor-pointer
                  appearance-none
                  rounded-lg
                  border
                  border-gray-300
                  bg-white
                  px-4
                  py-3
                  text-sm
                  text-gray-700
                  outline-none
                  transition-all
                  duration-200
                  hover:border-gray-400
                  focus:border-indigo-500
                  focus:ring-2
                  focus:ring-indigo-100
                "
              >
                <option value="">Select a tag...</option>

                {availableTags.map((tag) => (
                  <option
                    key={tag.value}
                    value={tag.value}
                    disabled={selectedTags.includes(tag.value)}
                  >
                    {tag.label}
                  </option>
                ))}
              </select>

              {/* =================================================
                  SELECTED TAGS
              ================================================== */}

              {selectedTags.length > 0 && (
                <div className="rounded-lg border border-gray-100 bg-gray-50 p-3">
                  <p className="mb-2 text-xs font-medium uppercase tracking-wide text-gray-500">
                    Selected tags
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {selectedTags.map((tag) => (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => {
                          const newTags = selectedTags.filter(
                            (selectedTag) => selectedTag !== tag,
                          );

                          setSelectedTags(newTags);

                          methods.setValue("tags", newTags, {
                            shouldValidate: true,

                            shouldDirty: true,
                          });
                        }}
                        className="
                            inline-flex
                            items-center
                            gap-1.5
                            rounded-full
                            bg-indigo-100
                            px-3
                            py-1.5
                            text-sm
                            font-medium
                            text-indigo-700
                            transition-colors
                            hover:bg-indigo-200
                            focus:outline-none
                            focus:ring-2
                            focus:ring-indigo-300
                          "
                      >
                        {tag}

                        <X size={14} />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* =================================================
                  ZOD VALIDATION ERROR
              ================================================== */}

              {methods.formState.errors.tags && (
                <p className="text-sm text-red-500">
                  {methods.formState.errors.tags.message}
                </p>
              )}
            </div>

            {/* =================================================
                SERVER ERROR
            ================================================== */}

            {state?.message && !state.success && (
              <div className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
                {state.message}
              </div>
            )}

            {/* =================================================
                BUTTONS
            ================================================== */}

            <div className="flex gap-3 pt-2">
              {/* CANCEL */}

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

              {/* UPDATE */}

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
