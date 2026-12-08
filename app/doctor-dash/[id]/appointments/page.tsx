"use client";

import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import {
  Calendar,
  Clock,
  User,
  Video,
  MapPin,
  CheckCircle,
  AlertCircle,
  Search,
  Loader2,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { format } from "date-fns";

export default function DoctorAppointmentsPage() {
  const { id } = useParams();
  const [appointments, setAppointments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("All");

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const res = await fetch(`/api/appointments?doctorId=${id}`);
        const data = await res.json();
        if (data.success && data.appointments) {
          setAppointments(data.appointments);
        }
      } catch (err) {
        console.error("Failed to fetch doctor appointments:", err);
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchAppointments();
  }, [id]);

  const filteredAppointments = appointments.filter((apt) => {
    const matchesSearch =
      apt.patientName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      apt.patient?.email?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === "All" || apt.status === filterType;
    return matchesSearch && matchesFilter;
  });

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
      return "Scheduled Slot";
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          Doctor Appointments
        </h1>
        <p className="text-slate-500 dark:text-slate-400">
          Live patient consultations booked directly via HealthSync.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <Input
            placeholder="Search patient name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="flex gap-2">
          {["All", "Upcoming", "Completed"].map((status) => (
            <Button
              key={status}
              variant={filterType === status ? "default" : "outline"}
              size="sm"
              onClick={() => setFilterType(status)}
            >
              {status}
            </Button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-12 text-slate-400">
          <Loader2 className="w-6 h-6 animate-spin mr-2" />
          <span>Loading patient appointments...</span>
        </div>
      ) : filteredAppointments.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAppointments.map((apt) => (
            <Card key={apt.id} className="shadow-sm hover:shadow-md transition-shadow">
              <CardHeader className="flex flex-row items-start justify-between pb-2">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-full bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400">
                    <User className="w-5 h-5" />
                  </div>
                  <div>
                    <CardTitle className="text-base font-semibold text-slate-800 dark:text-slate-200">
                      {apt.patientName}
                    </CardTitle>
                    <p className="text-xs text-slate-400">
                      {apt.patient?.gender || "Patient"} • {apt.patient?.contactno || "No phone"}
                    </p>
                  </div>
                </div>
                <Badge variant={apt.status === "Upcoming" ? "default" : "secondary"}>
                  {apt.status}
                </Badge>
              </CardHeader>
              <CardContent className="space-y-4 pt-2">
                <div className="text-xs text-slate-500">
                  Email: {apt.patient?.email || "No email"}
                </div>
                <div className="space-y-1.5 text-xs text-slate-500 dark:text-slate-400">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5 text-indigo-500" />
                    <span>{formatDateTime(apt.from || apt.createdAt)}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-indigo-500" />
                    <span>{formatTimeSlot(apt.from, apt.to)}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {apt.type === "Virtual" ? (
                      <Video className="w-3.5 h-3.5 text-indigo-500" />
                    ) : (
                      <MapPin className="w-3.5 h-3.5 text-emerald-500" />
                    )}
                    <span>{apt.type} Consultation</span>
                  </div>
                </div>

                {apt.status === "Upcoming" && apt.type === "Virtual" && (
                  <Button asChild className="w-full text-xs font-semibold flex items-center justify-center gap-2" size="sm">
                    <a href={`/rooms/${apt.id}`}>
                      <Video className="w-3.5 h-3.5" /> Start Consultation Call
                    </a>
                  </Button>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center py-12 border border-dashed rounded-xl">
          <Calendar className="w-10 h-10 mx-auto text-slate-300 mb-2" />
          <p className="text-gray-500 dark:text-gray-400 font-medium">
            No {filterType !== "All" ? filterType : ""} appointments found.
          </p>
          <p className="text-xs text-slate-400 mt-1">
            When patients book consultations with you, they will appear here.
          </p>
        </div>
      )}
    </div>
  );
}
