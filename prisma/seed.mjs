import { PrismaClient } from "@prisma/client";
import { Argon2id } from "oslo/password";

const prisma = new PrismaClient();

async function main() {
  const passwordPlain = "Pass@123";
  const hashedPassword = await new Argon2id().hash(passwordPlain);

  console.log("Seeding India-region test data for HealthSync...");

  // 1. Seed Hospitals
  const hospitalsData = [
    {
      name: "Apollo Spectra Hospital",
      idToLogin: "apollo_jaipur",
      licenceno: "RJ-HOSP-2018-0412",
      estyear: 2018,
      Website: "https://www.apollospectra.com",
      contactno: "+91 141-2720000",
      alternatecontactno: "+91 141-2720001",
      email: "care@apollojaipur.in",
      address: "Plot No. 1, Tonk Road, Near Gopalpura Flyover",
      City: "Jaipur",
      State: "Rajasthan",
      Zipcode: "302018",
      latitude: 26.8689,
      longitude: 75.7927,
      anyotherdetails: "24x7 Multi-speciality surgical & OPD centre in Jaipur.",
      isVerified: true,
      bedsAvailable: 2,
      sharedAvailable: 1,
      icuAvailable: 1,
      opdsAvailable: 2,
      generalWardAvailable: 1,
      labsAvailable: 4,
      doctorsAvailable: 4,
    },
    {
      name: "Max Super Speciality Hospital",
      idToLogin: "max_delhi",
      licenceno: "DL-HOSP-2012-0891",
      estyear: 2012,
      Website: "https://www.maxhealthcare.in",
      contactno: "+91 11-26515050",
      alternatecontactno: "+91 11-26515051",
      email: "support@maxdelhi.in",
      address: "1, 2, Press Enclave Marg, Saket Institutional Area",
      City: "New Delhi",
      State: "Delhi",
      Zipcode: "110017",
      latitude: 28.5275,
      longitude: 77.2116,
      anyotherdetails: "NABH accredited tertiary care hospital in South Delhi.",
      isVerified: true,
      bedsAvailable: 1,
      sharedAvailable: 1,
      icuAvailable: 1,
      opdsAvailable: 1,
      generalWardAvailable: 1,
      labsAvailable: 6,
      doctorsAvailable: 2,
    },
    {
      name: "Manipal Hospital Bengaluru",
      idToLogin: "manipal_blr",
      licenceno: "KA-HOSP-2010-1123",
      estyear: 2010,
      Website: "https://www.manipalhospitals.com",
      contactno: "+91 80-25024444",
      alternatecontactno: "+91 80-25024445",
      email: "info@manipalblr.in",
      address: "98, HAL Old Airport Road, Kodihalli",
      City: "Bengaluru",
      State: "Karnataka",
      Zipcode: "560017",
      latitude: 12.9592,
      longitude: 77.648,
      anyotherdetails: "Leading quaternary care hospital in Bengaluru.",
      isVerified: true,
      bedsAvailable: 1,
      sharedAvailable: 1,
      icuAvailable: 1,
      opdsAvailable: 1,
      generalWardAvailable: 1,
      labsAvailable: 5,
      doctorsAvailable: 2,
    },
  ];

  const hospitals = {};
  for (const h of hospitalsData) {
    hospitals[h.idToLogin] = await prisma.hospital.upsert({
      where: { idToLogin: h.idToLogin },
      update: {
        hashedPassword,
        isVerified: true,
        latitude: h.latitude,
        longitude: h.longitude,
      },
      create: {
        ...h,
        hashedPassword,
      },
    });
  }

  // 2. Seed Departments inside Hospitals
  const departmentSpecs = [
    { key: "apollo_physician", hospitalKey: "apollo_jaipur", name: "Physician", hod: "Dr. Rajeshwar Sharma" },
    { key: "apollo_cardio", hospitalKey: "apollo_jaipur", name: "Cardiology", hod: "Dr. Meera Kulkarni" },
    { key: "apollo_ortho", hospitalKey: "apollo_jaipur", name: "Orthopedics", hod: "Dr. Vikramaditya Rathore" },
    { key: "apollo_derma", hospitalKey: "apollo_jaipur", name: "Dermatology", hod: "Dr. Ananya Verma" },

    { key: "max_neuro", hospitalKey: "max_delhi", name: "Neurology", hod: "Dr. Siddharth Deshmukh" },
    { key: "max_gastro", hospitalKey: "max_delhi", name: "Gastroenterology", hod: "Dr. Priya Nair" },
    { key: "max_pulmo", hospitalKey: "max_delhi", name: "Pulmonology", hod: "Dr. Kabir Malhotra" },
    { key: "max_physician", hospitalKey: "max_delhi", name: "Physician", hod: "Dr. Priya Nair" },

    { key: "manipal_peds", hospitalKey: "manipal_blr", name: "Pediatrics", hod: "Dr. Kavita Rao" },
    { key: "manipal_ent", hospitalKey: "manipal_blr", name: "Otolaryngology (ENT)", hod: "Dr. Arjun Menon" },
    { key: "manipal_cardio", hospitalKey: "manipal_blr", name: "Cardiology", hod: "Dr. Rohan Deshpande" },
    { key: "manipal_physician", hospitalKey: "manipal_blr", name: "Physician", hod: "Dr. Arjun Menon" },
  ];

  const departments = {};
  for (const d of departmentSpecs) {
    const hospitalId = hospitals[d.hospitalKey].id;
    let dept = await prisma.department.findFirst({
      where: { userId: hospitalId, name: d.name },
    });
    if (!dept) {
      dept = await prisma.department.create({
        data: {
          userId: hospitalId,
          name: d.name,
          hod: d.hod,
        },
      });
    }
    departments[d.key] = dept;
  }

  // 3. Seed Rooms for Hospitals
  const roomsData = [
    // Apollo Jaipur
    { hospitalKey: "apollo_jaipur", roomno: "APJ-101", typeof: "Single Room", isAvailabel: true, bookedby: "Unbooked" },
    { hospitalKey: "apollo_jaipur", roomno: "APJ-102", typeof: "Single Room", isAvailabel: true, bookedby: "Unbooked" },
    { hospitalKey: "apollo_jaipur", roomno: "APJ-201", typeof: "Shared Room", isAvailabel: true, bookedby: "Unbooked" },
    { hospitalKey: "apollo_jaipur", roomno: "APJ-ICU-1", typeof: "ICU", isAvailabel: true, bookedby: "Unbooked" },
    { hospitalKey: "apollo_jaipur", roomno: "APJ-OPD-1", typeof: "OPD", isAvailabel: true, bookedby: "Unbooked" },
    { hospitalKey: "apollo_jaipur", roomno: "APJ-GW-1", typeof: "General Ward", isAvailabel: true, bookedby: "Unbooked" },
    // Max Delhi
    { hospitalKey: "max_delhi", roomno: "MAX-101", typeof: "Single Room", isAvailabel: true, bookedby: "Unbooked" },
    { hospitalKey: "max_delhi", roomno: "MAX-201", typeof: "Shared Room", isAvailabel: true, bookedby: "Unbooked" },
    { hospitalKey: "max_delhi", roomno: "MAX-ICU-1", typeof: "ICU", isAvailabel: true, bookedby: "Unbooked" },
    { hospitalKey: "max_delhi", roomno: "MAX-OPD-1", typeof: "OPD", isAvailabel: true, bookedby: "Unbooked" },
    { hospitalKey: "max_delhi", roomno: "MAX-GW-1", typeof: "General Ward", isAvailabel: true, bookedby: "Unbooked" },
    // Manipal Bengaluru
    { hospitalKey: "manipal_blr", roomno: "MNP-101", typeof: "Single Room", isAvailabel: true, bookedby: "Unbooked" },
    { hospitalKey: "manipal_blr", roomno: "MNP-201", typeof: "Shared Room", isAvailabel: true, bookedby: "Unbooked" },
    { hospitalKey: "manipal_blr", roomno: "MNP-ICU-1", typeof: "ICU", isAvailabel: true, bookedby: "Unbooked" },
    { hospitalKey: "manipal_blr", roomno: "MNP-OPD-1", typeof: "OPD", isAvailabel: true, bookedby: "Unbooked" },
    { hospitalKey: "manipal_blr", roomno: "MNP-GW-1", typeof: "General Ward", isAvailabel: true, bookedby: "Unbooked" },
  ];

  for (const r of roomsData) {
    const hospitalId = hospitals[r.hospitalKey].id;
    const existing = await prisma.room.findFirst({
      where: { userId: hospitalId, roomno: r.roomno },
    });
    if (!existing) {
      await prisma.room.create({
        data: {
          userId: hospitalId,
          roomno: r.roomno,
          typeof: r.typeof,
          isAvailabel: r.isAvailabel,
          bookedby: r.bookedby,
        },
      });
    }
  }

  // 4. Seed Doctors and link them to Departments
  const doctorsSpecs = [
    {
      userId: "doc_rajeshwar",
      name: "Rajeshwar Sharma",
      dob: new Date("1978-03-15"),
      aadharNo: "712345678901",
      licenceNo: "MCI-RJ-44101",
      contactno: "+91 9829011223",
      email: "rajeshwar.sharma@healthsync.in",
      ratings: 4.8,
      deptAssignments: [{ deptKey: "apollo_physician", fee: 600 }],
    },
    {
      userId: "doc_meera",
      name: "Meera Kulkarni",
      dob: new Date("1981-07-22"),
      aadharNo: "712345678902",
      licenceNo: "MCI-RJ-44102",
      contactno: "+91 9829022334",
      email: "meera.kulkarni@healthsync.in",
      ratings: 4.9,
      deptAssignments: [{ deptKey: "apollo_cardio", fee: 1200 }],
    },
    {
      userId: "doc_vikram",
      name: "Vikramaditya Rathore",
      dob: new Date("1975-11-04"),
      aadharNo: "712345678903",
      licenceNo: "MCI-RJ-44103",
      contactno: "+91 9829033445",
      email: "vikram.rathore@healthsync.in",
      ratings: 4.7,
      deptAssignments: [{ deptKey: "apollo_ortho", fee: 900 }],
    },
    {
      userId: "doc_ananya",
      name: "Ananya Verma",
      dob: new Date("1986-01-19"),
      aadharNo: "712345678904",
      licenceNo: "MCI-RJ-44104",
      contactno: "+91 9829044556",
      email: "ananya.verma@healthsync.in",
      ratings: 4.6,
      deptAssignments: [{ deptKey: "apollo_derma", fee: 700 }],
    },
    {
      userId: "doc_siddharth",
      name: "Siddharth Deshmukh",
      dob: new Date("1976-09-10"),
      aadharNo: "712345678905",
      licenceNo: "MCI-DL-55201",
      contactno: "+91 9811055667",
      email: "siddharth.deshmukh@healthsync.in",
      ratings: 4.9,
      deptAssignments: [{ deptKey: "max_neuro", fee: 1500 }],
    },
    {
      userId: "doc_priya",
      name: "Priya Nair",
      dob: new Date("1982-04-28"),
      aadharNo: "712345678906",
      licenceNo: "MCI-DL-55202",
      contactno: "+91 9811066778",
      email: "priya.nair@healthsync.in",
      ratings: 4.8,
      deptAssignments: [
        { deptKey: "max_gastro", fee: 1000 },
        { deptKey: "max_physician", fee: 700 },
      ],
    },
    {
      userId: "doc_kavita",
      name: "Kavita Rao",
      dob: new Date("1984-12-03"),
      aadharNo: "712345678907",
      licenceNo: "MCI-KA-66301",
      contactno: "+91 9845077889",
      email: "kavita.rao@healthsync.in",
      ratings: 4.9,
      deptAssignments: [{ deptKey: "manipal_peds", fee: 800 }],
    },
    {
      userId: "doc_arjun",
      name: "Arjun Menon",
      dob: new Date("1980-06-17"),
      aadharNo: "712345678908",
      licenceNo: "MCI-KA-66302",
      contactno: "+91 9845088990",
      email: "arjun.menon@healthsync.in",
      ratings: 4.7,
      deptAssignments: [
        { deptKey: "manipal_ent", fee: 750 },
        { deptKey: "manipal_physician", fee: 650 },
      ],
    },
  ];

  const doctors = {};
  for (const docSpec of doctorsSpecs) {
    const { deptAssignments, ...docFields } = docSpec;
    const doctor = await prisma.doctor.upsert({
      where: { userId: docFields.userId },
      update: { hashedPassword },
      create: {
        ...docFields,
        hashedPassword,
      },
    });
    doctors[docFields.userId] = doctor;

    for (const assign of deptAssignments) {
      const deptId = departments[assign.deptKey].id;
      await prisma.doctorinDept.upsert({
        where: {
          deptId_doctorId: {
            deptId,
            doctorId: doctor.id,
          },
        },
        update: {
          isAvailable: true,
          consulatationFees: assign.fee,
        },
        create: {
          deptId,
          doctorId: doctor.id,
          isAvailable: true,
          consulatationFees: assign.fee,
        },
      });
    }
  }

  // 5. Seed Patients
  const patientsData = [
    {
      aadharno: "412345678901",
      name: "Aarav Sharma",
      email: "aarav.sharma@gmail.com",
      gender: "Male",
      dob: "1996-05-14",
      bloodgroup: "B+",
      contactno: "9829100101",
      alternatecontactno: "9829100109",
      address: "42, Malviya Nagar, Sector 4, Jaipur, Rajasthan - 302017",
      emergencycontact: "9829100102",
      prevHis: "Mild Seasonal Asthma",
      isVerified: true,
    },
    {
      aadharno: "412345678902",
      name: "Priyanka Nair",
      email: "priyanka.nair@gmail.com",
      gender: "Female",
      dob: "1992-11-22",
      bloodgroup: "O+",
      contactno: "9811200201",
      alternatecontactno: "9811200209",
      address: "B-18, Saket, New Delhi - 110017",
      emergencycontact: "9811200202",
      prevHis: "Vitamin D Deficiency",
      isVerified: true,
    },
    {
      aadharno: "412345678903",
      name: "Karthik Reddy",
      email: "karthik.reddy@gmail.com",
      gender: "Male",
      dob: "1988-08-09",
      bloodgroup: "AB+",
      contactno: "9845300301",
      alternatecontactno: "9845300309",
      address: "14, Indiranagar 100 Feet Road, Bengaluru, Karnataka - 560038",
      emergencycontact: "9845300302",
      prevHis: "Borderline Hypertension",
      isVerified: true,
    },
  ];

  const patients = {};
  for (const p of patientsData) {
    patients[p.aadharno] = await prisma.patient.upsert({
      where: { aadharno: p.aadharno },
      update: { hashedPassword, isVerified: true },
      create: {
        ...p,
        hashedPassword,
      },
    });
  }

  // 6. Seed Sample Medical History & Appointments for Aarav Sharma
  const aarav = patients["412345678901"];
  const docRajeshwar = doctors["doc_rajeshwar"];
  const docMeera = doctors["doc_meera"];

  await prisma.medicalHistory.upsert({
    where: { id: "medhis_aarav_1" },
    update: {},
    create: {
      id: "medhis_aarav_1",
      userId: aarav.id,
      condition: "Seasonal Allergic Rhinitis",
      treatmentdetails: "Cetirizine 10mg SOS and steam inhalation",
    },
  });

  const existingOnline = await prisma.onlineMeet.findFirst({
    where: { patientId: aarav.id, doctorId: docRajeshwar.id },
  });
  if (!existingOnline) {
    await prisma.onlineMeet.create({
      data: {
        deptId: departments["apollo_physician"].id,
        doctorId: docRajeshwar.id,
        patientId: aarav.id,
        from: new Date("2026-12-10T10:00:00.000Z"),
        to: new Date("2026-12-10T11:00:00.000Z"),
        isCompleted: false,
      },
    });
  }

  const existingOffline = await prisma.offlineMeet.findFirst({
    where: { patientId: aarav.id, doctorId: docMeera.id },
  });
  if (!existingOffline) {
    await prisma.offlineMeet.create({
      data: {
        deptId: departments["apollo_cardio"].id,
        doctorId: docMeera.id,
        patientId: aarav.id,
        from: new Date("2026-12-12T11:30:00.000Z"),
        to: new Date("2026-12-12T12:30:00.000Z"),
      },
    });
  }

  console.log("Seeding completed successfully!");
}

main()
  .catch((e) => {
    console.error("Error seeding data:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
