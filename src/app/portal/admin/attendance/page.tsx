import type { Metadata } from "next";
import AttendanceAdminClient from "./AttendanceAdminClient";

export const metadata: Metadata = {
  title: "Admin Attendance",
  robots: { index: false, follow: false },
};

export default function AdminAttendancePage() {
  return <AttendanceAdminClient />;
}
