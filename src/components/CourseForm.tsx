import React, { useState } from "react";
import { useCourseStore } from "../store/CourseStore";

export default function CourseForm() {
  const addCourse = useCourseStore((s) => s.addCourse);

  const [form, setForm] = useState({
    code: "",
    nameTH: "",
    nameEN: "",
    credit: 0,
    teacher: "",
    grade: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.code || !form.nameTH) return;
    addCourse({
      code: form.code,
      nameTH: form.nameTH,
      nameEN: form.nameEN,
      credit: Number(form.credit),
      teacher: form.teacher,
      grade: form.grade || "N/A",
    });
    setForm({ code: "", nameTH: "", nameEN: "", credit: 0, teacher: "", grade: "" });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-gray-800 p-4 rounded-lg space-y-3">
      <input name="code" value={form.code} onChange={handleChange} placeholder="รหัสวิชา" className="w-full p-2 rounded bg-gray-700" />
      <input name="nameTH" value={form.nameTH} onChange={handleChange} placeholder="ชื่อวิชา (ไทย)" className="w-full p-2 rounded bg-gray-700" />
      <input name="nameEN" value={form.nameEN} onChange={handleChange} placeholder="ชื่อวิชา (อังกฤษ)" className="w-full p-2 rounded bg-gray-700" />
      <input name="credit" type="number" value={form.credit} onChange={handleChange} placeholder="หน่วยกิต" className="w-full p-2 rounded bg-gray-700" />
      <input name="teacher" value={form.teacher} onChange={handleChange} placeholder="อาจารย์ผู้สอน" className="w-full p-2 rounded bg-gray-700" />
      <input name="grade" value={form.grade} onChange={handleChange} placeholder="เกรด (A,B+,C)" className="w-full p-2 rounded bg-gray-700" />
      <button type="submit" className="bg-cyan-600 hover:bg-cyan-700 px-4 py-2 rounded">เพิ่มรายวิชา</button>
    </form>
  );
}
