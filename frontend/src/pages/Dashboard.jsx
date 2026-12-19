import { useAuth } from '../hooks/useAuth'
import { useNavigate } from 'react-router'

function Dashboard() {
    const { user, logout } = useAuth()
    const navigate = useNavigate()

    function handleLogout() {
        logout()
        navigate('/login', { replace: true })
    }

    return (
        <main className="min-h-[calc(100dvh-4rem)] bg-teal-50 p-6">

            <div className="max-w-6xl mx-auto">

                <div className="flex flex-wrap items-center justify-between gap-4">

                    <div>
                        <h1 className="text-3xl font-bold text-slate-900">
                            Welcome, {user?.name}!
                        </h1>

                        <p className="text-slate-500 mt-2">
                            Manage and track your blood glucose readings.
                        </p>
                    </div>

                    <button
                        onClick={handleLogout}
                        className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg cursor-pointer"
                    >
                        Logout
                    </button>

                </div>

                <div className="mt-8 bg-white rounded-xl shadow-sm p-8">
                    <h2 className="text-xl font-semibold">
                        Your Glucose Readings
                    </h2>

                    <p className="text-slate-500 mt-3">
                        Your readings will appear here.
                    </p>
                </div>

            </div>
        </main>
    )
}

export default Dashboard