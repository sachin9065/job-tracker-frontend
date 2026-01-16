"use client";
import { useState } from "react";
import { Job } from "../app/page";
import { Briefcase, Trash2, Tag } from "lucide-react";

type Props = {
  jobs: Job[];
  onDelete: (index: number) => void;
  onUpdateStatus: (index: number, status: string) => void;
};

const statusStyles: Record<string, string> = {
  Applied: "bg-blue-100 text-blue-700",
  Interview: "bg-yellow-100 text-yellow-700",
  Offer: "bg-green-100 text-green-700",
  Rejected: "bg-red-100 text-red-700",
};

export default function JobList({
  jobs,
  onDelete,
  onUpdateStatus,
}: Props) {
  const [showModal, setShowModal] = useState(false);
  const [deleteIndex, setDeleteIndex] = useState<number | null>(null);

  const confirmDelete = (index: number) => {
    setDeleteIndex(index);
    setShowModal(true);
  };

  const handleDelete = () => {
    if (deleteIndex !== null) {
      onDelete(deleteIndex);
      setDeleteIndex(null);
      setShowModal(false);
    }
  };

  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border w-full">
      <h2 className="text-xl font-semibold mb-4 flex items-center gap-2 text-slate-800 dark:text-white">
        <Briefcase size={20} />
        Your Jobs
      </h2>

      {jobs.length === 0 ? (
        <p className="text-gray-500">No jobs found</p>
      ) : (
        <ul className="space-y-3">
          {jobs.map((job, index) => (
            <li
              key={index}
              className="border rounded-lg p-4 flex justify-between items-center hover:bg-slate-50 dark:hover:bg-slate-700 transition"
            >
              <div>
                <p className="font-medium flex items-center gap-2 text-slate-800 dark:text-white">
                  <Briefcase size={16} />
                  {job.company}
                </p>
                <p className="text-sm text-slate-600 dark:text-slate-300 ml-6">
                  {job.role}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 ${statusStyles[job.status]}`}
                >
                  <Tag size={12} />
                  {job.status}
                </span>

                <select
                  className="border rounded-md px-2 py-1 text-sm dark:bg-slate-700 dark:text-white"
                  value={job.status}
                  onChange={(e) =>
                    onUpdateStatus(index, e.target.value)
                  }
                >
                  <option>Applied</option>
                  <option>Interview</option>
                  <option>Offer</option>
                  <option>Rejected</option>
                </select>

                <button
                  onClick={() => confirmDelete(index)}
                  className="text-red-600 hover:text-red-800"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {/* 🔴 Confirmation Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-lg w-80">
            <h3 className="text-lg font-semibold text-slate-800 dark:text-white">
              Delete Job?
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-2">
              Are you sure you want to delete this job?
            </p>

            <div className="flex justify-end gap-3 mt-4">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 rounded border"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="px-4 py-2 rounded bg-red-600 text-white hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
