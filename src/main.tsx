import React from "react";
import { createRoot } from "react-dom/client";
import ProfessorCourseHome from "./ProfessorCourseHome";

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ProfessorCourseHome />
  </React.StrictMode>,
);
