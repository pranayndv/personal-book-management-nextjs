"use client";

import { X } from "lucide-react";
import type { UseFormReturn } from "react-hook-form";
import type { BookType } from "@/schema/BooksSchema";
import { availableTags } from "./types";

interface Props {
  selectedTags: string[];
  setSelectedTags: React.Dispatch<React.SetStateAction<string[]>>;
  methods: UseFormReturn<BookType>;
}

export default function TagSelect({
  selectedTags,
  setSelectedTags,
  methods,
}: Readonly<Props>) {
  const handleAddTag = (tag: string) => {
    if (!tag || selectedTags.includes(tag)) {
      return;
    }

    const newTags = [...selectedTags, tag];

    setSelectedTags(newTags);

    methods.setValue("tags", newTags, {
      shouldValidate: true,
      shouldDirty: true,
    });
  };

  const handleRemoveTag = (tag: string) => {
    const newTags = selectedTags.filter((selectedTag) => selectedTag !== tag);

    setSelectedTags(newTags);

    methods.setValue("tags", newTags, {
      shouldValidate: true,
      shouldDirty: true,
    });
  };

  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium text-gray-700">Tags</label>

      <select
        value=""
        onChange={(e) => handleAddTag(e.target.value)}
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
                onClick={() => handleRemoveTag(tag)}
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

      {methods.formState.errors.tags && (
        <p className="text-sm text-red-500">
          {methods.formState.errors.tags.message}
        </p>
      )}
    </div>
  );
}
