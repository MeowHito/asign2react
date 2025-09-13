import { create } from "zustand";

export interface Course {
  id: number;
  code: string;
  nameTH: string;
  nameEN: string;
  credit: number;
  teacher: string;
  grade: string; // A, B+, C, F, W etc.
}

interface CourseState {
  courses: Course[];
  dropped: Course[];
  addCourse: (course: Omit<Course, "id">) => void;
  dropCourse: (id: number) => void;
}

export const useCourseStore = create<CourseState>((set) => ({
  courses: [],
  dropped: [],
  addCourse: (course) =>
    set((state) => ({
      courses: [...state.courses, { ...course, id: Date.now() }],
    })),
  dropCourse: (id) =>
    set((state) => {
      const course = state.courses.find((c) => c.id === id);
      if (!course) return state;
      return {
        courses: state.courses.filter((c) => c.id !== id),
        dropped: [...state.dropped, { ...course, grade: "W" }], // ใส่ W = Withdraw
      };
    }),
}));
