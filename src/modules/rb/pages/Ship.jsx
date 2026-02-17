import { db } from '@/config/db'
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/ui/card'
import { Lock, Rocket, CheckCircle2 } from 'lucide-react'

const TOTAL_TESTS = 10

export default function Ship() {
    const [isLocked, setIsLocked] = useState(true)
    const [passedCount, setPassedCount] = useState(0)

    useEffect(() => {
        try {
            const checklist = db.get('prp-test-checklist') || {}
            const count = Object.values(checklist).filter(Boolean).length
            setPassedCount(count)
            setIsLocked(count < TOTAL_TESTS)
        } catch {
            setIsLocked(true)
            setPassedCount(0)
        }
    }, [])

    if (isLocked) {
        return (
            <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
                <Card className="max-w-md w-full border-amber-200 bg-amber-50">
                    <CardHeader className="text-center pb-2">
                        <div className="mx-auto w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mb-4">
                            <Lock className="w-6 h-6 text-amber-600" />
                        </div>
                        <CardTitle className="text-2xl text-amber-800">Ship Locked</CardTitle>
                    </CardHeader>
                    <CardContent className="text-center space-y-6">
                        <p className="text-amber-700">
                            You cannot ship until all tests pass.
                            <br />
                            <span className="font-semibold">{passedCount} / {TOTAL_TESTS} tests passed.</span>
                        </p>

                        <Link
                            to="/prp/07-test"
                            className="inline-flex items-center justify-center px-6 py-3 rounded-lg font-medium text-white bg-amber-600 hover:bg-amber-700 transition-colors w-full"
                        >
                            Go to Test Checklist
                        </Link>
                    </CardContent>
                </Card>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
            <Card className="max-w-md w-full border-green-200 bg-green-50">
                <CardHeader className="text-center pb-2">
                    <div className="mx-auto w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
                        <Rocket className="w-6 h-6 text-green-600" />
                    </div>
                    <CardTitle className="text-2xl text-green-800">Ready to Ship!</CardTitle>
                </CardHeader>
                <CardContent className="text-center space-y-6">
                    <p className="text-green-700">
                        All tests passed. The platform is hardened and ready for release.
                    </p>

                    <div className="flex flex-col gap-3">
                        <div className="p-4 bg-white/50 rounded-lg border border-green-100 text-left">
                            <div className="flex items-center gap-2 mb-2 font-medium text-green-900">
                                <CheckCircle2 className="w-4 h-4" />
                                Version 1.0 Candidate
                            </div>
                            <ul className="text-sm text-green-800 space-y-1 list-disc list-inside opacity-80">
                                <li>Strict Data Validation</li>
                                <li>Persistent History</li>
                                <li>Stable Scoring Logic</li>
                                <li>Premium UI/UX</li>
                            </ul>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
