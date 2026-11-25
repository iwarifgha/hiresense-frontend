export function StatusBadge({ status }: { status: string }) {
    const styles: Record<string, string> = {
      pending: 'bg-amber-50 text-amber-700',
      reviewing: 'bg-blue-50 text-blue-700',
      shortlisted: 'bg-green-50 text-green-700',
      rejected: 'bg-red-50 text-red-700',
      hired: 'bg-violet-50 text-violet-700',
    }
  
    return (
      <span
        className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
          styles[status] ?? 'bg-slate-100 text-slate-600'
        }`}
      >
        {status}
      </span>
    )
  }