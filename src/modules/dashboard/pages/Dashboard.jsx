import { Link } from 'react-router-dom'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/shared/components/ui/card'
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from 'recharts'
import { Calendar, Play } from 'lucide-react'

const READINESS_SCORE = 72
const READINESS_MAX = 100
const CIRCLE_R = 72
const CIRCLE_C = 2 * Math.PI * CIRCLE_R
const DASH_OFFSET = CIRCLE_C * (1 - READINESS_SCORE / READINESS_MAX)

const skillData = [
  { subject: 'DSA', value: 75, fullMark: 100 },
  { subject: 'System Design', value: 60, fullMark: 100 },
  { subject: 'Communication', value: 80, fullMark: 100 },
  { subject: 'Resume', value: 85, fullMark: 100 },
  { subject: 'Aptitude', value: 70, fullMark: 100 },
]

const WEEK_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const ACTIVE_DAYS = [0, 1, 2, 3, 4]

const upcomingAssessments = [
  { title: 'DSA Mock Test', when: 'Tomorrow, 10:00 AM' },
  { title: 'System Design Review', when: 'Wed, 2:00 PM' },
  { title: 'HR Interview Prep', when: 'Friday, 11:00 AM' },
]

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Dashboard</h2>
        <p className="mt-1 text-slate-600">Your placement readiness at a glance.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* 1. Overall Readiness */}
        <Card>
          <CardHeader>
            <CardTitle>Overall Readiness</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center">
            <div className="relative w-48 h-48">
              <svg className="w-full h-full -rotate-90" viewBox={`0 0 ${CIRCLE_R * 2 + 24} ${CIRCLE_R * 2 + 24}`}>
                <circle
                  cx={CIRCLE_R + 12}
                  cy={CIRCLE_R + 12}
                  r={CIRCLE_R}
                  fill="none"
                  stroke="rgb(226 232 240)"
                  strokeWidth="12"
                />
                <circle
                  cx={CIRCLE_R + 12}
                  cy={CIRCLE_R + 12}
                  r={CIRCLE_R}
                  fill="none"
                  stroke="hsl(245, 58%, 51%)"
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeDasharray={CIRCLE_C}
                  strokeDashoffset={DASH_OFFSET}
                  style={{ transition: 'stroke-dashoffset 0.5s ease-out' }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold text-slate-900">{READINESS_SCORE}</span>
                <span className="text-slate-500 text-sm mt-0.5">Readiness Score</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 2. Skill Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle>Skill Breakdown</CardTitle>
            <CardDescription>Scores by area (out of 100)</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={skillData} margin={{ top: 8, right: 8, bottom: 8, left: 8 }}>
                  <PolarGrid stroke="rgb(226 232 240)" />
                  <PolarAngleAxis
                    dataKey="subject"
                    tick={{ fill: 'rgb(71 85 105)', fontSize: 11 }}
                  />
                  <PolarRadiusAxis
                    angle={90}
                    domain={[0, 100]}
                    tick={{ fill: 'rgb(148 163 184)', fontSize: 10 }}
                  />
                  <Radar
                    name="Score"
                    dataKey="value"
                    stroke="hsl(245, 58%, 51%)"
                    fill="hsl(245, 58%, 51%)"
                    fillOpacity={0.3}
                    strokeWidth={2}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* 3. Continue Practice */}
        <Card>
          <CardHeader>
            <CardTitle>Continue Practice</CardTitle>
            <CardDescription>Pick up where you left off</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="font-medium text-slate-900">Dynamic Programming</p>
            <div className="mt-3 flex items-center gap-3">
              <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full bg-primary transition-all"
                  style={{ width: '30%' }}
                />
              </div>
              <span className="text-sm text-slate-500 whitespace-nowrap">3/10 completed</span>
            </div>
          </CardContent>
          <CardFooter>
            <Link
              to="/dashboard/practice"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-white bg-primary hover:bg-primary-hover transition-colors"
            >
              <Play className="w-4 h-4" />
              Continue
            </Link>
          </CardFooter>
        </Card>

        {/* 4. Weekly Goals */}
        <Card>
          <CardHeader>
            <CardTitle>Weekly Goals</CardTitle>
            <CardDescription>This week&apos;s progress</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm font-medium text-slate-700">Problems Solved: 12/20 this week</p>
              <div className="mt-2 h-2 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full bg-primary transition-all"
                  style={{ width: '60%' }}
                />
              </div>
            </div>
            <div className="flex items-center justify-between gap-2">
              {WEEK_DAYS.map((day, i) => (
                <div key={day} className="flex flex-col items-center gap-1">
                  <div
                    className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-xs font-medium ${
                      ACTIVE_DAYS.includes(i)
                        ? 'bg-primary border-primary text-white'
                        : 'border-slate-200 text-slate-400 bg-slate-50'
                    }`}
                  >
                    {day.slice(0, 1)}
                  </div>
                  <span className="text-xs text-slate-500">{day}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 5. Upcoming Assessments */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            Upcoming Assessments
          </CardTitle>
          <CardDescription>Next scheduled sessions</CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="divide-y divide-slate-200">
            {upcomingAssessments.map((item) => (
              <li key={item.title} className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                <span className="font-medium text-slate-900">{item.title}</span>
                <span className="text-sm text-slate-500">{item.when}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  )
}
