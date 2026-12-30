"use client";

import { useEffect, useState } from "react";
import StudyAI from "@/components/StudyAI"; 

export default function AIPage() {
  const [userName, setUserName] = useState("Friend");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("studyhub_user_name")?.trim();
      if (saved) setUserName(saved);
    } catch {}
  }, []);

  return (
    <div className="p-4 max-w-md mx-auto">
      <StudyAI userName={userName} />
    </div>
  );
}