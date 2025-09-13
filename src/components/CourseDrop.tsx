import React from "react";
import { useCourseStore } from "../store/CourseStore";

export default function CourseDrop() {
  const dropped = useCourseStore((s) => s.dropped);

  return (
    <div className="bg-gray-800 p-4 rounded-lg">
      <h2 className="text-xl mb-3 font-semibold">รายวิชาที่ถอน</h2>
      {dropped.length === 0 ? (
        <p className="text-gray-400">ยังไม่มีรายวิชาที่ถอน</p>
      ) : (
        <ul className="space-y-2">
          {dropped.map((c) => (
            <li key={c.id} className="bg-gray-700 px-3 py-2 rounded">
              {c.code} - {c.nameTH} ({c.nameEN}) • {c.credit} หน่วยกิต • เกรด: {c.grade}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
