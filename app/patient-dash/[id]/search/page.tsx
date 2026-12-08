"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams, useParams } from "next/navigation";
import Link from "next/link";
import { triage } from "@/lib/gemini";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import {
  MapPin,
  Star,
  Stethoscope,
  Building,
  Users,
  IndianRupee,
  ChevronRight,
  Search,
  LandPlot,
  Phone,
  Mail,
  ArrowLeft,
} from "lucide-react";

export default function PatientDashboardSearchPage() {
  const searchParams = useSearchParams();
  const { id } = useParams();

  const searchQuery = searchParams.get("searchQuery") || "";
  const latitude = searchParams.get("latitude") || "26.9124";
  const longitude = searchParams.get("longitude") || "75.7873";

  const [loading, setLoading] = useState(true);
  const [hospitals, setHospitals] = useState<any[]>([]);
  const [doctors, setDoctors] = useState<any[]>([]);
  const [departments, setDepartments] = useState<string[]>([]);
  const [interpretation, setInterpretation] = useState("");
  const [activeTab, setActiveTab] = useState<"doctors" | "hospitals">("doctors");

  useEffect(() => {
    const fetchResults = async () => {
      if (!searchQuery.trim()) {
        setLoading(false);
        return;
      }
      setLoading(true);
      try {
        const triageRes = await triage(searchQuery);
        const possibleDepts = triageRes?.possible_departments || ["Physician"];
        setDepartments(possibleDepts);
        setInterpretation(triageRes?.interpretation || triageRes?.interpration || "");

        const searchRes = await fetch("/api/search", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            departments: possibleDepts,
            latitude,
            longitude,
          }),
        });

        const data = await searchRes.json();
        const hospitalList = data?.hospitals || [];
        setHospitals(hospitalList);

        const extractedDoctors = hospitalList.flatMap((h: any) =>
          (h.departments || []).flatMap((dept: any) =>
            (dept.doctors || []).map((doc: any) => ({
              ...doc,
              departmentName: dept.departmentName,
              hospitalName: h.hospitalInfo?.name,
              hospitalCity: h.hospitalInfo?.City,
              distance: h.hospitalInfo?.dist,
            }))
          )
        );
        setDoctors(extractedDoctors);
      } catch (err) {
        console.error("Patient search error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, [searchQuery, latitude, longitude]);

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Link
            href={`/patient-dash/${id}`}
            className="inline-flex items-center text-sm text-teal-600 hover:text-teal-700 dark:text-teal-400 mb-2"
          >
            <ArrowLeft className="w-4 h-4 mr-1" /> Back to Patient Dashboard
          </Link>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
            Search Results for &ldquo;{searchQuery}&rdquo;
          </h1>
          {interpretation && (
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              {interpretation}
            </p>
          )}
        </div>

        <div className="flex gap-2">
          <Button
            variant={activeTab === "doctors" ? "default" : "outline"}
            onClick={() => setActiveTab("doctors")}
            className={
              activeTab === "doctors" ? "bg-teal-600 hover:bg-teal-700" : ""
            }
          >
            <Users className="w-4 h-4 mr-2" />
            Doctors ({doctors.length})
          </Button>
          <Button
            variant={activeTab === "hospitals" ? "default" : "outline"}
            onClick={() => setActiveTab("hospitals")}
            className={
              activeTab === "hospitals" ? "bg-teal-600 hover:bg-teal-700" : ""
            }
          >
            <Building className="w-4 h-4 mr-2" />
            Hospitals ({hospitals.length})
          </Button>
        </div>
      </div>

      {departments.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-slate-500">
            Recommended Specialties:
          </span>
          {departments.map((dept, i) => (
            <Badge key={i} variant="secondary">
              {dept}
            </Badge>
          ))}
        </div>
      )}

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((n) => (
            <Card key={n}>
              <CardHeader>
                <Skeleton className="h-6 w-48" />
                <Skeleton className="h-4 w-32 mt-2" />
              </CardHeader>
              <CardContent className="space-y-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-2/3" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : activeTab === "doctors" ? (
        doctors.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {doctors.map((doctor, idx) => (
              <Link
                key={`${doctor.doctorId}-${idx}`}
                href={`/searched-doctors/${doctor.doctorId}`}
              >
                <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer border-slate-200 dark:border-slate-800">
                  <CardHeader className="flex flex-row items-center gap-4">
                    <Avatar className="h-14 w-14">
                      <AvatarImage src={doctor.imageUrl || undefined} />
                      <AvatarFallback className="bg-teal-100 text-teal-700 font-bold">
                        {doctor.name?.slice(0, 2).toUpperCase() || "DR"}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <CardTitle className="text-lg">
                        Dr. {doctor.name}
                      </CardTitle>
                      <p className="text-sm text-teal-600 dark:text-teal-400 font-medium">
                        {doctor.departmentName}
                      </p>
                      <p className="text-xs text-slate-500">
                        {doctor.hospitalName}
                      </p>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                        {doctor.ratings || 4.5}
                      </span>
                      <Badge variant={doctor.isAvailable ? "default" : "secondary"}>
                        {doctor.isAvailable ? "Available" : "Unavailable"}
                      </Badge>
                    </div>
                  </CardContent>
                  <CardFooter className="flex items-center justify-between bg-slate-50 dark:bg-slate-900/50 pt-4">
                    <span className="font-semibold text-teal-600 dark:text-teal-400 flex items-center">
                      <IndianRupee className="w-4 h-4" />
                      {doctor.consulatationFees || 500}
                    </span>
                    <span className="text-xs font-medium text-slate-500 flex items-center">
                      Book Consultation <ChevronRight className="w-4 h-4 ml-1" />
                    </span>
                  </CardFooter>
                </Card>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 border border-dashed rounded-xl">
            <Search className="w-10 h-10 mx-auto text-slate-300 mb-2" />
            <p className="text-slate-500 font-medium">
              No doctors found matching &ldquo;{searchQuery}&rdquo;.
            </p>
          </div>
        )
      ) : hospitals.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {hospitals.map((h: any) => (
            <Card
              key={h.hospitalInfo.id}
              className="border-slate-200 dark:border-slate-800"
            >
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>{h.hospitalInfo.name}</span>
                  {h.hospitalInfo.dist != null && (
                    <Badge variant="outline" className="text-teal-600">
                      <LandPlot className="w-3 h-3 mr-1" />
                      {Number(h.hospitalInfo.dist).toFixed(1)} km
                    </Badge>
                  )}
                </CardTitle>
                <p className="text-xs text-slate-500 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  {h.hospitalInfo.address}, {h.hospitalInfo.City},{" "}
                  {h.hospitalInfo.State}
                </p>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-slate-400" />
                  <span>{h.hospitalInfo.contactno}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-slate-400" />
                  <span>{h.hospitalInfo.email}</span>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {(h.departments || []).map((d: any, idx: number) => (
                    <Badge key={idx} variant="secondary">
                      <Stethoscope className="w-3 h-3 mr-1" />
                      {d.departmentName}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center py-12 border border-dashed rounded-xl">
          <Building className="w-10 h-10 mx-auto text-slate-300 mb-2" />
          <p className="text-slate-500 font-medium">
            No hospitals found matching &ldquo;{searchQuery}&rdquo;.
          </p>
        </div>
      )}
    </div>
  );
}
