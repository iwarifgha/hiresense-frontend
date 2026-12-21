import { type SubmitEvent } from 'react'

import type {
    JobResponse,
    JobCreateRequest,
} from '../../models/job_models'
import { useLocation, useNavigate } from 'react-router-dom';
import { useJobViewModel } from '../../view_model/job/job_vm';

// interface JobFormProps {
//   job?: JobResponse | null
//   onSubmit: (data: JobCreateRequest) => Promise<void>
//   onCancel: () => void
// }

export default function JobForm() {
    const location = useLocation();
    const navigate = useNavigate();
    const job = (location.state as { job?: JobResponse } | null)?.job;

    const { state, 
        setDescription,
        setSkills,
        setTitle,
        setEducation,
        setExperience,
        createJob,
        updateJob,
    } = useJobViewModel(job)


    // undefined when navigated without state (create mode)
  


    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault()
        //    setState((current) => ({...current, viewState: 'busy'}))
        const data: JobCreateRequest = {
            title: state.title.trim(),
            description: state.description.trim(),
            status: job?.status ?? 'open',
            requirements: {
                skills: state.skills
                    .split(',')
                    .map((skill) => skill.trim())
                    .filter(Boolean),

                minimum_experience: Number(state.experience),
                education: state.education.trim(),

            },
        }
        if (job) {
            if (await updateJob(job.id, data)) navigate(-1)
            return
        }

        const createdJob = await createJob(data)
        if (createdJob) {
            navigate(`/jobs/${createdJob.id}`, { state: { job: createdJob } })
        }

    }
    const loading = state.viewState === 'busy'
    const error = state.viewState === 'error'

    const inputClass =
        'w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100'

    return (
        <form
            onSubmit={handleSubmit}
            className="space-y-5">
            <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                    Job title
                </label>

                <input
                    required
                    minLength={3}
                    maxLength={255}
                    value={state.title}
                    onChange={(event) => setTitle(event.target.value)}
                    placeholder="e.g. Senior Flutter Developer"
                    className={inputClass}
                />
            </div>

            <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                    Job description
                </label>

                <textarea
                    required
                    minLength={20}
                    rows={5}
                    value={state.description}
                    onChange={(event) => setDescription(event.target.value)}
                    placeholder="Describe the role and responsibilities..."
                    className={inputClass}
                />
            </div>

            <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                    Required skills
                </label>

                <input
                    value={state.skills}
                    onChange={(event) => setSkills(event.target.value)}
                    placeholder="Flutter, Dart, Firebase, REST APIs"
                    className={inputClass}
                />

                <p className="mt-1 text-xs text-slate-400">
                    Separate skills with commas.
                </p>
            </div>

            <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                    Minimum years of experience
                </label>

                <input
                    type="number"
                    min="0"
                    required
                    value={state.experience}
                    onChange={(event) => setExperience(event.target.value)}
                    className={inputClass}
                />
            </div>

            <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                    Education requirements
                </label>

                <input
                    value={state.education}
                    onChange={(event) => setEducation(event.target.value)}
                    placeholder="e.g. Computer Science or related field"
                    className={inputClass}
                />
            </div>

            {error && (
                <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                    {state.viewMessage}

                </p>
            )}

            <div className="flex justify-end gap-3 border-t border-slate-100 pt-5">
                <button
                    type="button"
                    onClick={() => navigate(-1)}
                    className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
                >
                    Cancel
                </button>

                <button
                    type="submit"
                    disabled={loading}
                    className="rounded-lg bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-violet-700 disabled:opacity-60"
                >
                    {loading
                        ? 'Saving...'
                        : job
                            ? 'Save changes'
                            : 'Create job'}
                </button>
            </div>
        </form>
    )
}