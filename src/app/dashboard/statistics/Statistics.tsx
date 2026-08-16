import { getStatisticsAction } from "@/actions/BookActions";
import { BookOpen, Bookmark, Clock3, CircleCheck } from "lucide-react";
import StatsCard from "../components/StatCard";

export default async function Statistics() {
  const res = await getStatisticsAction();

  console.log(res);

  return (
    <div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
        <StatsCard
          title="Total Books"
          value={res.data.statistics.totalBooks}
          subtitle=""
          icon={<BookOpen size={28} />}
        />

        <StatsCard
          title="Want to Read"
          value={res.data.statistics.wantToRead}
          subtitle="In your queue"
          icon={<Bookmark size={28} />}
          iconBg="bg-gray-100"
          iconColor="text-gray-500"
        />

        <StatsCard
          title="Reading"
          value={res.data.statistics.reading}
          subtitle="In progress"
          icon={<Clock3 size={28} />}
          iconBg="bg-blue-100"
          iconColor="text-blue-500"
        />

        <StatsCard
          title="Completed"
          value={res.data.statistics.completed}
          subtitle="Books finished"
          icon={<CircleCheck size={28} />}
          iconBg="bg-green-100"
          iconColor="text-green-500"
        />
      </div>
    </div>
  );
}
