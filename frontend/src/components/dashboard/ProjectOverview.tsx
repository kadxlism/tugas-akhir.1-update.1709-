import { Briefcase, CheckCircle, AlertTriangle } from "lucide-react";
import Box from "@/components/Box";

export interface Project {
  id: number;
  name: string;
  status: string;
  created_at: string;
}

export default function ProjectOverview({ counts }: { counts: any }) {
  return (
    <div className="space-y-3">
      <h3 className="text-base font-semibold">Project Overview</h3>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Box
          label="ACTIVE"
          value={counts.active}
          icon={<Briefcase className="text-blue-500" />}
          className="bg-blue-50"
        />
        <Box
          label="COMPLETED"
          value={counts.completed}
          icon={<CheckCircle className="text-green-500" />}
          className="bg-green-50"
        />
        <Box
          label="OVERDUE"
          value={counts.overdue}
          icon={<AlertTriangle className="text-red-500" />}
          className="bg-red-50"
        />
      </div>
    </div>
  );
}
