import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, UserRound, BrainCircuit, FileText } from 'lucide-react'
import type { Application, ReviewStatus } from '../../models/application_models'
import { applicationService } from '../../services/application_service'
import { getResumeAccessUrl } from '../../services/resume_service'



export default function ApplicationDetailsPage() {
    const { applicationId } = useParams()
    const navigate = useNavigate()
    const [updatingStatus, setUpdatingStatus] = useState(false)
    const [statusMessage, setStatusMessage] = useState('')

    const [application, setApplication] = useState<Application | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        async function loadApplication() {
            if (!applicationId) return

            try {
                setLoading(true)

                const data = await applicationService.getApplication(applicationId)
                setApplication(data)
            } catch (err: any) {
                setError(
                    err.response?.data?.detail || 'Unable to load application details.'
                )
            } finally {
                setLoading(false)
            }
        }

        loadApplication()
    }, [applicationId])

    if (loading) {
        return <div className="p-8 text-slate-500">Loading application...</div>
    }

    if (error || !application) {
        return (
            <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-red-700">
                {error || 'Application not found.'}
                <button
                    onClick={() => navigate('/applications')}
                    className="mt-4 block text-sm font-semibold underline"
                >
                    Back to applications
                </button>
            </div>
        )
    }

    async function handleStatusUpdate(status: ReviewStatus) {
        if (!application) return

        try {
            setUpdatingStatus(true)
            setStatusMessage('')
            setError('')

            const updated = await applicationService.updateReviewStatus(
                application.id,
                { review_status: status }
            )

            setApplication((current) =>
                current ? { ...current, ...updated } : current
            )

            setStatusMessage('Application status updated successfully.')
        } catch (err: any) {
            setError(
                err.response?.data?.detail ||
                'Unable to update application status.'
            )
        } finally {
            setUpdatingStatus(false)
        }
    }

    const handleViewCV = async () => {
        try {
            if (!candidate?.resume?.id) {
                alert("No CV is available for this candidate.");
                return;
            }

            const { url } = await getResumeAccessUrl(candidate.resume.id);

            window.open(url, "_blank", "noopener,noreferrer");
        } catch (error) {
            console.error("Unable to open CV:", error);
            alert("Unable to open this candidate's CV.");
        }
    };

    const candidate = application.candidate
    const analysis = application.ai_analysis as Record<string, any> | null

    return (
        <div className="space-y-6">
            <button
                onClick={() => navigate('/applications')}
                className="flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900"
            >
                <ArrowLeft size={18} />
                Back to applications
            </button>

            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-start gap-4">
                    <div className="rounded-full bg-purple-100 p-3 text-purple-700">
                        <UserRound size={26} />
                    </div>

                    <div>
                    <div className="flex flex-wrap items-center justify-between gap-3">                            <h1 className="text-2xl font-bold text-slate-900">
                                {candidate?.full_name || 'Candidate'}
                            </h1>
                            <button
                                onClick={handleViewCV}
                                className="inline-flex items-center gap-2 rounded-lg bg-purple-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-purple-700"
                            >
                                <FileText size={16} />
                                View CV
                            </button>
                        </div>


                        <p className="mt-1 text-sm text-slate-500">
                            {candidate?.email || 'Email unavailable'}
                        </p>

                        <p className="mt-1 text-sm text-slate-500">
                            {candidate?.years_of_experience ?? 'Not specified'} years of experience
                        </p>
                    </div>
                </div>
                <div className="mt-6 grid gap-5 border-t border-slate-100 pt-6 sm:grid-cols-3">
                    <div>
                        <p className="text-sm text-slate-500">AI match score</p>
                        <p className="mt-1 text-3xl font-bold text-purple-700">
                            {application.match_score}%
                        </p>
                    </div>

                    <div>
                        <p className="text-sm text-slate-500">Review status</p>

                        <select
                            value={application.review_status}
                            disabled={updatingStatus}
                            onChange={(e) =>
                                handleStatusUpdate(e.target.value as ReviewStatus)
                            }
                            className="mt-2 w-full rounded-lg border border-slate-300 p-2 text-sm capitalize"
                        >
                            <option value="pending">Pending</option>
                            <option value="reviewing">Reviewing</option>
                            <option value="shortlisted">Shortlisted</option>
                            <option value="rejected">Rejected</option>
                            <option value="hired">Hired</option>
                        </select>

                        {updatingStatus && (
                            <p className="mt-1 text-xs text-slate-500">Updating status...</p>
                        )}

                        {statusMessage && (
                            <p className="mt-1 text-xs text-green-700">{statusMessage}</p>
                        )}
                    </div>

                    <div>
                        <p className="text-sm text-slate-500">Application date</p>
                        <p className="mt-2 font-semibold text-slate-900">
                            {new Date(application.created_at).toLocaleDateString()}
                        </p>
                    </div>
                </div>
            </div>
            <div className="grid gap-6 lg:grid-cols-2">
                <section className="rounded-xl border border-slate-200 bg-white p-6">
                    <h2 className="mb-4 flex items-center gap-2 font-semibold text-slate-900">
                        <BrainCircuit size={20} />
                        Matching skills
                    </h2>

                    <div className="flex flex-wrap gap-2">
                        {(application.matching_skills ?? []).length > 0 ? (
                            application.matching_skills.map((skill) => (
                                <span
                                    key={skill}
                                    className="rounded-full bg-green-100 px-3 py-1 text-sm text-green-800"
                                >
                                    {skill}
                                </span>
                            ))
                        ) : (
                            <p className="text-sm text-slate-500">No matching skills recorded.</p>
                        )}
                    </div>
                </section>

                <section className="rounded-xl border border-slate-200 bg-white p-6">
                    <h2 className="mb-4 font-semibold text-slate-900">
                        Missing requirements
                    </h2>

                    <div className="flex flex-wrap gap-2">
                        {(application.missing_requirements ?? []).length > 0 ? (
                            application.missing_requirements.map((item) => (
                                <span
                                    key={item}
                                    className="rounded-full bg-amber-100 px-3 py-1 text-sm text-amber-800"
                                >
                                    {item}
                                </span>
                            ))
                        ) : (
                            <p className="text-sm text-slate-500">
                                No missing requirements recorded.
                            </p>
                        )}
                    </div>
                </section>
            </div>

            <section className="rounded-xl border border-slate-200 bg-white p-6">
                <h2 className="mb-5 font-semibold text-slate-900">
                    AI Assessment
                </h2>

                <div className="space-y-5 text-sm text-slate-700">
                    <div>
                        <h3 className="mb-2 font-medium text-slate-900">
                            Experience analysis
                        </h3>
                        <p>
                            {analysis?.experience_analysis || 'No experience analysis available.'}
                        </p>
                    </div>

                    <div>
                        <h3 className="mb-2 font-medium text-slate-900">
                            Education analysis
                        </h3>
                        <p>
                            {analysis?.education_analysis || 'No education analysis available.'}
                        </p>
                    </div>

                    <div>
                        <h3 className="mb-2 font-medium text-slate-900">
                            Strengths
                        </h3>
                        <ul className="list-inside list-disc space-y-1">
                            {(analysis?.strengths ?? []).map((item: string, index: number) => (
                                <li key={index}>{item}</li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="mb-2 font-medium text-slate-900">
                            Concerns
                        </h3>
                        <ul className="list-inside list-disc space-y-1">
                            {(analysis?.concerns ?? []).map((item: string, index: number) => (
                                <li key={index}>{item}</li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            <p className="text-xs text-slate-500">
                AI-generated assessments are decision-support tools. Recruiters should
                independently review candidate qualifications and evidence before
                making employment decisions.
            </p>
        </div>
    )
}