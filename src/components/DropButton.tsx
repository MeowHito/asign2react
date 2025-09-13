import React from "react";
import { useCourseStore } from "../store/CourseStore";

export default function DropButton({ id }: { id: number }) {
  const dropCourse = useCourseStore((s) => s.dropCourse);

  return (
    <button
      onClick={() => dropCourse(id)}
      className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded text-sm"
    >
      ถอน
    </button>
  );
}
