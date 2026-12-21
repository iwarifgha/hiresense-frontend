import { Check } from 'lucide-react'
import { Link, useLocation, useParams } from 'react-router-dom'
import type { JobMatchResponse } from '../../models/job_models'

function formatAnalysis(value: unknown): string {
  if (typeof value === 'string') return value
  return JSON.stringify(value, null, 2) ?? String(value)
}

export default function JobApplicationSuccessPage() {
  const location = useLocation()
  const { publicLinkToken = '' } = useParams()
  const match = (location.state as { match?: JobMatchResponse } | null)?.match

  return (
    <main className="mx-auto max-w-3xl space-y-6 p-6 sm:p-10">
      <section className="rounded-2xl border border-green-200 bg-white p-8 shadow-sm">
        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-green-700">
          <Check size={26} />
        </div>
        <h1 className="text-2xl font-bold text-slate-900">
          {match ? 'Application submitted' : 'Application result unavailable'}
        </h1>
        <p className="mt-2 text-slate-600">
          {match
            ? 'Your application has been received. Here is the analysis of your application.'
            : 'Your application may have been submitted, but its analysis is not available on this page.'}
        </p>
      </section>

      {match && (
        <>
          <section className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">Application analysis</h2>
            <div className="mt-5">
              <p className="text-sm text-slate-500">Match score</p>
              <p className="mt-1 text-4xl font-bold text-violet-700">{match.match_score}%</p>
            </div>

            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <div>
                <h3 className="font-medium text-slate-800">Matching skills</h3>
                {match.matching_skills.length ? (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {match.matching_skills.map((skill) => (
                      <span key={skill} className="rounded-full bg-green-50 px-3 py-1 text-sm text-green-800">
                        {skill}
                      </span>
                    ))}
                  </div>
                ) : <p className="mt-2 text-sm text-slate-500">No matching skills listed.</p>}
              </div>
              <div>
                <h3 className="font-medium text-slate-800">Missing requirements</h3>
                {match.missing_requirements.length ? (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {match.missing_requirements.map((requirement) => (
                      <span key={requirement} className="rounded-full bg-amber-50 px-3 py-1 text-sm text-amber-800">
                        {requirement}
                      </span>
                    ))}
                  </div>
                ) : <p className="mt-2 text-sm text-slate-500">No missing requirements identified.</p>}
              </div>
            </div>

            <div className="mt-7 border-t border-slate-100 pt-6">
              <h3 className="font-medium text-slate-800">AI analysis</h3>
              {Object.entries(match.ai_analysis).length ? (
                <dl className="mt-3 space-y-4">
                  {Object.entries(match.ai_analysis).map(([key, value]) => (
                    <div key={key}>
                      <dt className="text-sm font-medium capitalize text-slate-700">
                        {key.replaceAll('_', ' ')}
                      </dt>
                      <dd className="mt-1 whitespace-pre-wrap break-words text-sm text-slate-600">
                        {formatAnalysis(value)}
                      </dd>
                    </div>
                  ))}
                </dl>
              ) : <p className="mt-2 text-sm text-slate-500">No additional analysis provided.</p>}
            </div>
            <p className="mt-6 text-xs text-slate-500">
              This automated analysis is informational and does not determine the hiring decision.
            </p>
          </section>
        </>
      )}

      <Link
        to={`/jobs/public/${encodeURIComponent(publicLinkToken)}`}
        className="inline-flex rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
      >
        Return to job
      </Link>
    </main>
  )
}
