import prisma from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const patientId = searchParams.get("patientId");
  const doctorId = searchParams.get("doctorId");

  try {
    const whereClause: any = {};
    if (patientId) whereClause.patientId = patientId;
    if (doctorId) whereClause.doctorId = doctorId;

    const [onlineMeets, offlineMeets] = await Promise.all([
      prisma.onlineMeet.findMany({
        where: whereClause,
        orderBy: { createdAt: "desc" },
      }),
      prisma.offlineMeet.findMany({
        where: whereClause,
        orderBy: { createdAt: "desc" },
      }),
    ]);

    // Fetch related patient & doctor details
    const doctorIds = Array.from(
      new Set([...onlineMeets.map((m) => m.doctorId), ...offlineMeets.map((m) => m.doctorId)])
    );
    const patientIds = Array.from(
      new Set([...onlineMeets.map((m) => m.patientId), ...offlineMeets.map((m) => m.patientId)])
    );

    const [doctors, patients] = await Promise.all([
      prisma.doctor.findMany({
        where: { id: { in: doctorIds } },
        select: { id: true, name: true, email: true, contactno: true, imageUrl: true },
      }),
      prisma.patient.findMany({
        where: { id: { in: patientIds } },
        select: { id: true, name: true, email: true, contactno: true, gender: true, bloodgroup: true, dob: true },
      }),
    ]);

    const doctorMap = new Map(doctors.map((d) => [d.id, d]));
    const patientMap = new Map(patients.map((p) => [p.id, p]));

    const now = new Date();

    const formattedOnline = onlineMeets.map((m) => {
      const doc = doctorMap.get(m.doctorId);
      const pat = patientMap.get(m.patientId);
      const isPast = m.to ? new Date(m.to) < now : false;
      return {
        id: m.id,
        type: "Virtual",
        status: m.isCompleted || isPast ? "Completed" : "Upcoming",
        from: m.from,
        to: m.to,
        createdAt: m.createdAt,
        doctor: doc || { name: "Doctor" },
        patient: pat || { name: "Patient" },
        doctorName: doc?.name ? `Dr. ${doc.name}` : "Doctor",
        patientName: pat?.name || "Patient",
      };
    });

    const formattedOffline = offlineMeets.map((m) => {
      const doc = doctorMap.get(m.doctorId);
      const pat = patientMap.get(m.patientId);
      const isPast = m.to ? new Date(m.to) < now : false;
      return {
        id: m.id,
        type: "In-person",
        status: isPast ? "Completed" : "Upcoming",
        from: m.from,
        to: m.to,
        createdAt: m.createdAt,
        doctor: doc || { name: "Doctor" },
        patient: pat || { name: "Patient" },
        doctorName: doc?.name ? `Dr. ${doc.name}` : "Doctor",
        patientName: pat?.name || "Patient",
      };
    });

    const allAppointments = [...formattedOnline, ...formattedOffline].sort(
      (a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
    );

    return NextResponse.json({ success: true, appointments: allAppointments });
  } catch (error: any) {
    console.error("Error fetching appointments:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
