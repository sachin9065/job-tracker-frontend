"use client";
import { useEffect, useState } from "react";
import JobForm from "../components/JobForm";
import JobList from "../components/JobList";
import DashboardCards from "../components/DashboardCards";

export type Job = {
  company: string;
  role: string;
  status: string;
};

export default function Home() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [darkMode, setDarkMode] = useState(false);

  // Load jobs from localStorage
  useEffect(() => {
    const savedJobs = localStorage.getItem("jobs");
    if (savedJobs) {
      setJobs(JSON.parse(savedJobs));
    }
  }, []);

  // Save jobs to localStorage
  useEffect(() => {
    localStorage.setItem("jobs", JSON.stringify(jobs));
  }, [jobs]);

  // Load theme from localStorage
  useEffect(() => {
    const theme = localStorage.getItem("theme");
    if (theme === "dark") {
      setDarkMode(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  // ✅ FIXED Dark Mode Toggle (IMPORTANT)
  const toggleDarkMode = () => {
    setDarkMode((prev) => {
      const nextTheme = !prev;

      if (nextTheme) {
        document.documentElement.classList.add("dark");
        localStorage.setItem("theme", "dark");
      } else {
        document.documentElement.classList.remove("dark");
        localStorage.setItem("theme", "light");
      }

      return nextTheme;
    });
  };

  // Add job
  const addJob = (job: Job) => {
    setJobs((prev) => [...prev, job]);
  };

  // Delete job
  const deleteJob = (index: number) => {
    setJobs((prev) => prev.filter((_, i) => i !== index));
  };

  // Update job status
  const updateJobStatus = (index: number, status: string) => {
    setJobs((prev) =>
      prev.map((job, i) =>
        i === index ? { ...job, status } : job
      )
    );
  };

  // Filter jobs
  const filteredJobs =
    selectedStatus === "All"
      ? jobs
      : jobs.filter((job) => job.status === selectedStatus);

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-900 dark:to-slate-800 py-10">
      <div className="max-w-5xl mx-auto px-4 flex flex-col gap-10">

        {/* Top Bar */}
        <div className="flex justify-end">
          <button
            onClick={toggleDarkMode}
            className="px-4 py-2 rounded-lg border text-sm font-medium
                       bg-white dark:bg-slate-700
                       text-slate-800 dark:text-white
                       hover:bg-slate-100 dark:hover:bg-slate-600 transition"
          >
            {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
          </button>
        </div>

        {/* Header */}
        <div className="text-center">
          <h1 className="text-4xl font-bold text-slate-800 dark:text-white">
            Job Application Tracker
          </h1>
          <p className="text-slate-600 dark:text-slate-300 mt-2">
            Track your job applications and hiring progress
          </p>
        </div>

        {/* Dashboard */}
        <DashboardCards jobs={jobs} />

        {/* Filter */}
        <div className="flex justify-center">
          <select
            className="w-full max-w-md rounded-lg border border-slate-300
                       px-3 py-2 shadow-sm
                       bg-white dark:bg-slate-700
                       text-slate-700 dark:text-white
                       focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
          >
            <option value="All">All Applications</option>
            <option value="Applied">Applied</option>
            <option value="Interview">Interview</option>
            <option value="Offer">Offer</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>

        {/* Form + List */}
        <div className="grid md:grid-cols-2 gap-8 items-start">
          <JobForm onAddJob={addJob} />
          <JobList
            jobs={filteredJobs}
            onDelete={deleteJob}
            onUpdateStatus={updateJobStatus}
          />
        </div>

      </div>
    </main>
  );
}
