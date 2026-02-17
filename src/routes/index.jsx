import { Navigate } from 'react-router-dom'
import Home from '@/modules/resume/pages/Home'
import Builder from '@/modules/resume/pages/Builder'
import Preview from '@/modules/resume/pages/Preview'
import Proof from '@/modules/resume/pages/Proof'
import ResumeLayout from '@/modules/resume/layouts/ResumeLayout'

import TestChecklist from '@/modules/rb/pages/TestChecklist'
import Ship from '@/modules/rb/pages/Ship'
import PRPProof from '@/modules/rb/pages/Proof'
import RBLayout from '@/modules/rb/layouts/RBLayout'
import RBStep from '@/modules/rb/pages/RBStep'
import RBProof from '@/modules/rb/pages/RBProof'

import DashboardLayout from '@/modules/dashboard/layouts/DashboardLayout'
import LandingPage from '@/pages/LandingPage'
import Dashboard from '@/modules/dashboard/pages/Dashboard'
import Practice from '@/modules/dashboard/pages/Practice'
import Assessments from '@/modules/dashboard/pages/Assessments'
import Resources from '@/modules/dashboard/pages/Resources'
import Profile from '@/modules/dashboard/pages/Profile'
import Analyze from '@/modules/dashboard/pages/Analyze'
import Results from '@/modules/dashboard/pages/Results'
import History from '@/modules/dashboard/pages/History'

export const routes = [
    {
        path: "/",
        element: <LandingPage />,
    },
    {
        path: "/resume",
        element: <ResumeLayout />,
        children: [
            { index: true, element: <Home /> },
            { path: "builder", element: <Builder /> },
            { path: "preview", element: <Preview /> },
            { path: "proof", element: <Proof /> },
        ],
    },
    { path: "/prp/07-test", element: <TestChecklist /> },
    { path: "/prp/08-ship", element: <Ship /> },
    { path: "/prp/proof", element: <PRPProof /> },
    {
        path: "/rb",
        element: <RBLayout />,
        children: [
            { index: true, element: <Navigate to="01-problem" replace /> },
            { path: "01-problem", element: <RBStep /> },
            { path: "02-market", element: <RBStep /> },
            { path: "03-architecture", element: <RBStep /> },
            { path: "04-hld", element: <RBStep /> },
            { path: "05-lld", element: <RBStep /> },
            { path: "06-build", element: <RBStep /> },
            { path: "07-test", element: <RBStep /> },
            { path: "08-ship", element: <RBStep /> },
            { path: "proof", element: <RBProof /> },
        ],
    },
    {
        path: "/dashboard",
        element: <DashboardLayout />,
        children: [
            { index: true, element: <Dashboard /> },
            { path: "practice", element: <Practice /> },
            { path: "assessments", element: <Assessments /> },
            { path: "resources", element: <Resources /> },
            { path: "profile", element: <Profile /> },
            { path: "analyze", element: <Analyze /> },
            { path: "results", element: <Results /> },
            { path: "history", element: <History /> },
        ],
    },
    { path: "*", element: <Navigate to="/" replace /> },
]
