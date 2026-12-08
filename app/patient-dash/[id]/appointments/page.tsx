"use client";

import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import {
  Calendar,
  Clock,
  MapPin,
  Video,
  ChevronRight,
  CheckCircle,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { format } from "date-fns";

const AppointmentList = () => {
  const { id } = useParams();
  const [appointments, setAppointments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all"); // all, upcoming, completed

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const res = await fetch(`/api/appointments?patientId=${id}`);
        const data = await res.json();
        if (data.success && data.appointments) {
          setAppointments(data.appointments);
        }
      } catch (err) {
        console.error("Failed to fetch appointments:", err);
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchAppointments();
  }, [id]);

  const getFilteredAppointments = () => {
    if (filter === "upcoming") {
      return appointments.filter((app) => app.status === "Upcoming");
    } else if (filter === "completed") {
      return appointments.filter((app) => app.status === "Completed");
    }
    return appointments;
  };

  const getAppointmentTypeIcon = (type: any) => {
    if (type === "Virtual") {
      return <Video size={18} className="text-indigo-500" />;
    } else {
      return <MapPin size={18} className="text-emerald-500" />;
    }
  };

  const getStatusBadge = (status: any) => {
    if (status === "Upcoming") {
      return (
        <span className="flex items-center text-xs font-medium px-2.5 py-1 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-300">
          <Calendar className="w-3 h-3 mr-1" />
          Upcoming
        </span>
      );
    } else if (status === "Completed") {
      return (
        <span className="flex items-center text-xs font-medium px-2.5 py-1 rounded-full bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-300">
          <CheckCircle className="w-3 h-3 mr-1" />
          Completed
        </span>
      );
    } else {
      return (
        <span className="flex items-center text-xs font-medium px-2.5 py-1 rounded-full bg-amber-100 dark:bg-amber-900 text-amber-800 dark:text-amber-300">
          <AlertCircle className="w-3 h-3 mr-1" />
          {status}
        </span>
      );
    }
  };

  const formatDateTime = (dateStr: string) => {
    try {
      const d = new Date(dateStr);
      return format(d, "MMM d, yyyy");
    } catch {
      return dateStr;
    }
  };

  const formatTimeSlot = (fromStr: string, toStr: string) => {
    try {
      const from = new Date(fromStr);
      const to = new Date(toStr);
      return `${format(from, "hh:mm a")} - ${format(to, "hh:mm a")}`;
    } catch {
      return "Scheduled Time";
    }
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg shadow-md p-6 min-h-[calc(100vh-200px)]">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-semibold text-slate-800 dark:text-white">
            Appointments
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Real-time appointments confirmed on HealthSync
          </p>
        </div>

        <div className="inline-flex rounded-md shadow-sm mt-4 md:mt-0">
          <button
            type="button"
            className={`px-4 py-2 text-sm font-medium rounded-l-lg border ${
              filter === "all"
                ? "bg-blue-500 text-white border-blue-500"
                : "bg-white dark:bg-slate-700 text-gray-700 dark:text-white border-gray-300 dark:border-slate-600 hover:bg-gray-50 dark:hover:bg-slate-600"
            }`}
            onClick={() => setFilter("all")}
          >
            All ({appointments.length})
          </button>
          <button
            type="button"
            className={`px-4 py-2 text-sm font-medium border-t border-b ${
              filter === "upcoming"
                ? "bg-blue-500 text-white border-blue-500"
                : "bg-white dark:bg-slate-700 text-gray-700 dark:text-white border-gray-300 dark:border-slate-600 hover:bg-gray-50 dark:hover:bg-slate-600"
            }`}
            onClick={() => setFilter("upcoming")}
          >
            Upcoming
          </button>
          <button
            type="button"
            className={`px-4 py-2 text-sm font-medium rounded-r-lg border ${
              filter === "completed"
                ? "bg-blue-500 text-white border-blue-500"
                : "bg-white dark:bg-slate-700 text-gray-700 dark:text-white border-gray-300 dark:border-slate-600 hover:bg-gray-50 dark:hover:bg-slate-600"
            }`}
            onClick={() => setFilter("completed")}
          >
            Completed
          </button>
        </div>
      </div>

      <div className="mt-6 space-y-4">
        {loading ? (
          <div className="flex items-center justify-center py-12 text-slate-400">
            <Loader2 className="w-6 h-6 animate-spin mr-2" />
            <span>Loading your appointments...</span>
          </div>
        ) : getFilteredAppointments().length > 0 ? (
          getFilteredAppointments().map((apt) => (
            <div
              key={apt.id}
              className="flex flex-col md:flex-row md:items-center bg-slate-50 dark:bg-slate-700/60 rounded-xl p-5 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors duration-150 border border-slate-200/80 dark:border-slate-600 shadow-sm"
            >
              <div className="flex-grow mb-4 md:mb-0 md:mr-6">
                <div className="flex items-start md:items-center justify-between mb-2">
                  <div>
                    <h3 className="font-semibold text-lg text-slate-900 dark:text-white">
                      {apt.doctorName}
                    </h3>
                    <p className="text-sm text-blue-600 dark:text-blue-400 font-medium">
                      {apt.doctor?.email || "General Healthcare Specialist"}
                    </p>
                  </div>

                  <div className="hidden md:block">
                    {getStatusBadge(apt.status)}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-y-2 md:gap-x-4 mt-3">
                  <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                    <Calendar className="mr-2 w-4 h-4 text-indigo-500 dark:text-indigo-400" />
                    {formatDateTime(apt.from || apt.createdAt)}
                  </div>

                  <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                    <Clock className="mr-2 w-4 h-4 text-indigo-500 dark:text-indigo-400" />
                    {formatTimeSlot(apt.from, apt.to)}
                  </div>

                  <div className="flex items-center text-sm text-gray-600 dark:text-gray-300 col-span-1 md:col-span-2">
                    {getAppointmentTypeIcon(apt.type)}
                    <span className="ml-2 font-medium">
                      {apt.type === "Virtual"
                        ? "Virtual Video Consultation (LiveKit)"
                        : "In-Person OPD Consultation"}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between md:justify-end md:space-x-3">
                <div className="md:hidden">{getStatusBadge(apt.status)}</div>

                <div className="flex space-x-2">
                  {apt.type === "Virtual" && apt.status === "Upcoming" && (
                    <a
                      href={`/rooms/${apt.id}`}
                      className="px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition-colors shadow-sm flex items-center gap-1.5"
                    >
                      <Video className="w-4 h-4" /> Join Call
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-12 border border-dashed rounded-xl">
            <Calendar className="w-10 h-10 mx-auto text-slate-300 mb-2" />
            <p className="text-gray-500 dark:text-gray-400 font-medium">
              No {filter !== "all" ? filter : ""} appointments found.
            </p>
            <p className="text-xs text-slate-400 mt-1">
              Book an appointment with a doctor from the search page to see it here.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AppointmentList;
