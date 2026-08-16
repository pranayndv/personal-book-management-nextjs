import BookLayout from "./BookLayout";
interface Props {
  searchParams: Promise<{
    status?: string;
    tag?: string;
  }>;
}
export default async function page({ searchParams }: Props) {
  const params = await searchParams;
  return (
    <div>
      <BookLayout searchParams={params} />
    </div>
  );
}
