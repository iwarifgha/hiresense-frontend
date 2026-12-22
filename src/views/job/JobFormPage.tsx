import { type SubmitEvent } from 'react'

import type {
    JobResponse,
    JobCreateRequest,
} from '../../models/job_models'
import { useLocation, useNavigate } from 'react-router-dom';
import { useJobStore } from '../../view_model/job/job_vm';
import { useShallow } from 'zustand/shallow';
import { useJobForm } from '../../util/hooks/job_form';
 

export default function JobFormPage() {
    const location = useLocation();
    const navigate = useNavigate();
    const job = (location.state as { job?: JobResponse } | null)?.job;
    // actions
    const {createJob, updateJob } = useJobStore()
    // state
    const state = useJobStore(useShallow((state)=>(
        {
            viewState: state.viewState,
            viewMessage: state.viewMessage
        }
    )))

    const {form, setField} = useJobForm(job)
  


    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault()
        //    setState((current) => ({...current, viewState: 'busy'}))
        const data: JobCreateRequest = {
            title: form.title.trim(),
            description: form.description.trim(),
            status: job?.status ?? 'open',
            requirements: {
                skills: form.skills
                    .split(',')
                    .map((skill) => skill.trim())
                    .filter(Boolean),

            minimum_experience: Number(form.experience),
            education: form.education.trim(),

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
                    value={form.title}
                    onChange={(event) => setField('title', event.target.value)}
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
                    value={form.description}
                    onChange={(event) => setField('description', event.target.value)}
                    placeholder="Describe the role and responsibilities..."
                    className={inputClass}
                />
            </div>

            <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                    Required skills
                </label>

                <input
                    value={form.skills}
                    onChange={(event) => setField('skills',event.target.value)}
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
                    value={form.experience}
                    onChange={(event) => setField('experience', event.target.value)}
                    className={inputClass}
                />
            </div>

            <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                    Education requirements
                </label>

                <input
                    value={form.education}
                    onChange={(event) => setField('education', 
                        event.target.value)}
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