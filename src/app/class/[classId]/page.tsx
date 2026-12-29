"use client";

import React from "react";
import { useParams } from "next/navigation";
import { ClassWorkspace } from "@/components/ClassWorkspace";

export default function ClassExplorerPage() {
  const params = useParams<{ classId: string }>();
  return <ClassWorkspace initialClassId={params?.classId ?? "class-10"} />;
}
