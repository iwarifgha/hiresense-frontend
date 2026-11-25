import { FileText } from "lucide-react"
import type { RecentApplication } from "../../models/dashboard_stats_model"
import { formatDate } from "../../util/functions"
import { StatusBadge } from "../common/StatusBar"

export function RecentApplications({
  applications,
}: {
  applications: RecentApplication[]
}) {
  if (applications.length === 0) {
    return (
      <div className="flex min-h-48 flex-col items-center justify-center text-center">
        <FileText size={32} className="text-slate-300" />

        <p className="mt-3 text-sm font-medium text-slate-600">
          No applications yet
        </p>

        <p className="mt-1 text-xs text-slate-400">
          Your recent applications will appear here.
        </p>
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left">
        <thead>
          <tr className="border-b border-slate-100 text-xs text-slate-500">
            <th className="px-4 py-4 font-medium">Candidate</th>
            <th className="px-4 py-4 font-medium">Job</th>
            <th className="px-4 py-4 font-medium">Match Score</th>
            <th className="px-4 py-4 font-medium">Status</th>
            <th className="px-4 py-4 font-medium">Date</th>
          </tr>
        </thead>

        <tbody>
          {applications.map((application) => (
            <tr
              key={application.id}
              className="border-b border-slate-50 text-sm last:border-0 hover:bg-slate-50"
            >
              <td className="px-4 py-4">
                <p className="font-medium text-slate-800">
                  {application.candidate_name}
                </p>

                <p className="mt-1 text-xs text-slate-400">
                  {application.candidate_email}
                </p>
              </td>

              <td className="px-4 py-4 text-slate-600">
                {application.job_title}
              </td>

              <td className="px-4 py-4 font-semibold text-slate-700">
                {application.match_score.toFixed(1)}%
              </td>

              <td className="px-4 py-4">
                <StatusBadge status={application.review_status} />
              </td>

              <td className="whitespace-nowrap px-4 py-4 text-slate-500">
                {formatDate(application.created_at)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}