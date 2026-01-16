"use client";
import { useState } from "react";
import { Job } from "../app/page";

type Props = {
  onAddJob: (job: Job) => void;
};

export default function JobForm({ onAddJob }: Props) {
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("Applied");

  const handleSubmit = () => {
    if (company.trim() === "" || role.trim() === "") {
      alert("Please fill all fields");
      return;
    }

    onAddJob({ company, role, status });

    setCompany("");
    setRole("");
    setStatus("Applied");
  };

  return (
    <div className="bg-white p-4 rounded shadow w-full max-w-md">
      <h2 className="text-xl font-semibold mb-3">Add Job</h2>

      <input
        className="w-full border p-2 mb-2"
        placeholder="Company Name"
        value={company}
        onChange={(e) => setCompany(e.target.value)}
      />

      <input
        className="w-full border p-2 mb-2"
        placeholder="Role"
        value={role}
        onChange={(e) => setRole(e.target.value)}
      />

      <select
        className="w-full border p-2 mb-3"
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      >
        <option>Applied</option>
        <option>Interview</option>
        <option>Offer</option>
        <option>Rejected</option>
      </select>

      <button
        type="button"
        onClick={handleSubmit}
        className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
      >
        Add Job
      </button>
    </div>
  );
}
