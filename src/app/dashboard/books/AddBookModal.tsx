"use client";

import { useState } from "react";
import { X, Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { createBookAction } from "@/actions/BookActions";
import { Form } from "@/components/form/Form";
import { BookSchema, BookType } from "@/schema/BooksSchema";
import { useForm } from "react-hook-form";
import { useEncryptionState } from "@/hooks/useEncryptionState";
import FormField from "@/components/FormField";
import Button from "@/components/Button";
import { zodResolver } from "@hookform/resolvers/zod";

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

const defaultValues: BookType = {
  title: "",
  author: "",
  tags: [],
  status: "WANT_TO_READ",
};

export default function AddBookModal() {
  const router = useRouter();

  const methods = useForm<BookType>({
    resolver: zodResolver(BookSchema),
    defaultValues,
  });

  const { control } = methods;

  const [state, execute] = useEncryptionState(createBookAction, {
    initialState: {
      success: false,
      message: "",
      data: null,
    },
    onSuccess: () => {
      router.push("/dashboard/books");
    },
  });

  const [open, setOpen] = useState(false);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const closeModal = () => {
    if (loading) return;

    setOpen(false);
  };

  return (
    <>
      {/* Add Book Button */}
      <div className="mb-4 flex justify-end">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 rounded-full bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-indigo-700 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
        >
          <Plus size={18} />
          Add Book
        </button>
      </div>

      {/* Modal */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4 py-6 backdrop-blur-sm">
          <div className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl">
            {/* Header */}
            <div className="flex items-start justify-between border-b border-gray-100 px-6 py-5">
              <div>
                <h2 className="text-xl font-semibold text-gray-900">
                  Add New Book
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Add a book to your personal library.
                </p>
              </div>

              <button
                type="button"
                onClick={closeModal}
                disabled={loading}
                className="rounded-full p-2 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-200 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <X size={20} />
              </button>
            </div>

            {/* Form */}
            <Form methods={methods} onSubmit={execute}>
              <div className="space-y-5 px-6 py-6">
                {/* Title */}
                <FormField
                  control={control}
                  name="title"
                  label="Title"
                  placeholder="Enter book title"
                />

                {/* Author */}
                <FormField
                  control={control}
                  name="author"
                  label="Author"
                  placeholder="Enter author name"
                />

                {/* Status */}
                <FormField
                  select
                  control={control}
                  name="status"
                  label="Status"
                  options={statuses}
                />

                {/* Tags */}
                <div className="space-y-3">
                  <label className="block text-sm font-medium text-gray-700">
                    Tags
                  </label>

                  <select
                    value=""
                    onChange={(e) => {
                      const tag = e.target.value;

                      if (!tag) return;

                      if (!selectedTags.includes(tag)) {
                        const newTags = [...selectedTags, tag];

                        setSelectedTags(newTags);

                        methods.setValue("tags", newTags, {
                          shouldValidate: true,
                        });
                      }
                    }}
                    className="w-full cursor-pointer appearance-none rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-700 outline-none transition-all duration-200 hover:border-gray-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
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

                  {/* Selected Tags */}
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
                              });
                            }}
                            className="inline-flex items-center gap-1.5 rounded-full bg-indigo-100 px-3 py-1.5 text-sm font-medium text-indigo-700 transition-colors hover:bg-indigo-200 focus:outline-none focus:ring-2 focus:ring-indigo-300"
                          >
                            {tag}

                            <X size={14} />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Validation Error */}
                  {methods.formState.errors.tags && (
                    <p className="text-sm text-red-500">
                      {methods.formState.errors.tags.message}
                    </p>
                  )}
                </div>

                {/* Submit */}
                <div className="pt-2">
                  <Button type="submit" fullWidth>
                    Add Book
                  </Button>
                </div>
              </div>
            </Form>
          </div>
        </div>
      )}
    </>
  );
}
