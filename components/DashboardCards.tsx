import { Job } from "../app/page";

type Props = {
  jobs: Job[];
};

export default function DashboardCards({ jobs }: Props) {
  const applied = jobs.filter(job => job.status === "Applied").length;
  const interview = jobs.filter(job => job.status === "Interview").length;
  const offer = jobs.filter(job => job.status === "Offer").length;
  const rejected = jobs.filter(job => job.status === "Rejected").length;

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-3xl">
      <Card title="Applied" count={applied} color="bg-blue-100 text-blue-700" />
      <Card title="Interview" count={interview} color="bg-yellow-100 text-yellow-700" />
      <Card title="Offer" count={offer} color="bg-green-100 text-green-700" />
      <Card title="Rejected" count={rejected} color="bg-red-100 text-red-700" />
    </div>
  );
}

function Card({
  title,
  count,
  color,
}: {
  title: string;
  count: number;
  color: string;
}) {
  return (
    <div className={`p-4 rounded shadow text-center ${color}`}>
      <p className="text-sm font-medium">{title}</p>
      <p className="text-2xl font-bold">{count}</p>
    </div>
  );
}
