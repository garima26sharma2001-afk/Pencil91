"use client";

import React from "react";
import { useParams } from "next/navigation";
import { ClassWorkspace } from "@/components/ClassWorkspace";

export default function ChapterDetailPage() {
  const params = useParams<{ chapterId: string }>();
  return <ClassWorkspace initialChapterId={params?.chapterId ?? ""} />;
}
