import React from "react";
import CourseForm from "./components/CourseForm";
import CourseList from "./components/CourseList";
import CourseDrop from "./components/CourseDrop";
import { useCourseStore } from "./store/CourseStore";

function calculateGPA(courses: ReturnType<typeof useCourseStore.getState>["courses"]) {
  let totalCredits = 0;
  let totalPoints = 0;

  const gradePoints: Record<string, number> = {
    A: 4.0,
    "B+": 3.5,
    B: 3.0,
    "C+": 2.5,
    C: 2.0,
    D: 1.0,
    F: 0,
  };

  courses.forEach((c) => {
    if (gradePoints[c.grade] !== undefined) {
      totalCredits += c.credit;
      totalPoints += gradePoints[c.grade] * c.credit;
    }
  });

  return totalCredits > 0 ? (totalPoints / totalCredits).toFixed(2) : "N/A";
}

export default function App() {
  const courses = useCourseStore((s) => s.courses);

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6 space-y-6">
      <h1 className="text-3xl font-bold">ระบบการถอนรายวิชา</h1>
      <CourseForm />
      <CourseList />
      <CourseDrop />
      <div className="bg-gray-800 p-4 rounded-lg">
        <h2 className="text-xl font-semibold">GPA รวม</h2>
        <p className="text-2xl">{calculateGPA(courses)}</p>
      </div>
    </div>
  );
}
