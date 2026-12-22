export function JobStatusBadge({ status }: { status: string }) {
    const styles: Record<string, string> = {
        open: 'bg-green-50 text-green-700',
        closed: 'bg-slate-100 text-slate-600',
    }

    return (
        <span
            className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${styles[status] ?? 'bg-slate-100 text-slate-600'
                }`}
        >
            {status}
        </span>
    )
}