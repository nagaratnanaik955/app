import { db } from '@/config/db'
import { Link } from 'react-router-dom'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/components/ui/card'
import { getHistory } from '@/shared/lib/history'
import { History as HistoryIcon } from 'lucide-react'

export default function History() {
  const entries = getHistory()

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">History</h2>
        <p className="mt-1 text-slate-600">Past JD analyses. Click an entry to view full results.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <HistoryIcon className="w-5 h-5" />
            Saved analyses
          </CardTitle>
          <CardDescription>Stored in this browser only (localStorage). No data is sent online.</CardDescription>
        </CardHeader>
        <CardContent>
          {entries.length === 0 ? (
            <p className="text-slate-600 py-4">
              No analyses yet. <Link to="/dashboard/analyze" className="text-primary font-medium underline hover:no-underline">Analyze a JD</Link> to see entries here.
            </p>
          ) : (
            <ul className="divide-y divide-slate-200">
              {entries.map((e) => (
                <li key={e.id}>
                  <Link
                    to={`/dashboard/results?id=${e.id}`}
                    className="flex flex-wrap items-center justify-between gap-2 py-4 first:pt-0 hover:bg-slate-50 -mx-2 px-2 rounded-lg transition-colors"
                  >
                    <div>
                      <span className="font-medium text-slate-900">
                        {e.company || 'No company'} · {e.role || 'No role'}
                      </span>
                      <span className="text-slate-500 text-sm ml-2">
                        {new Date(e.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <span className="inline-flex items-center px-2.5 py-1 rounded-md text-sm font-medium bg-primary/10 text-primary">
                      Score: {e.finalScore ?? e.baseScore ?? e.readinessScore ?? 0}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
