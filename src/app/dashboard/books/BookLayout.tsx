import { getBookAction } from "@/actions/BookActions";
import BookFilters from "./BookFilter";
import AddBookModal from "./AddBookModal";
import BookList from "./BookList";

interface Props {
  searchParams: {
    status?: string;
    tag?: string;
  };
}

export default async function BookLayout({ searchParams }: Readonly<Props>) {
  const res = await getBookAction({
    status: searchParams.status,
    tag: searchParams.tag,
  });

  return (
    <div>
      {/* Filters */}
      <BookFilters />

      {/* Add Book */}
      <AddBookModal />

      {/* Books */}
      <BookList books={res?.data ?? []} />
    </div>
  );
}
