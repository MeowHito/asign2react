import React from "react";
import { useCourseStore } from "../store/CourseStore";
import DropButton from "./DropButton";

export default function CourseList() {
  const courses = useCourseStore((s) => s.courses);

  return (
    <div className="bg-gray-800 p-4 rounded-lg">
      <h2 className="text-xl mb-3 font-semibold">รายวิชาที่ลงทะเบียน</h2>
      {courses.length === 0 ? (
        <p className="text-gray-400">ยังไม่มีรายวิชา</p>
      ) : (
        <ul className="space-y-2">
          {courses.map((c) => (
            <li key={c.id} className="flex justify-between items-center bg-gray-700 px-3 py-2 rounded">
              <div>
                <div className="font-medium">{c.code} - {c.nameTH} ({c.nameEN})</div>
                <div className="text-sm text-gray-400">อ. {c.teacher} • {c.credit} หน่วยกิต • เกรด: {c.grade}</div>
              </div>
              <DropButton id={c.id} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
