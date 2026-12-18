import { Link, NavLink } from 'react-router'

function Navbar() {
    const navStyle = ({ isActive }) =>
        `text-sm font-medium transition-colors ${isActive
            ? 'text-teal-600'
            : 'text-slate-600 hover:text-teal-600'
        }`

    return (
        <nav className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm">

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="flex items-center justify-between h-16">

                    {/* Brand */}
                    <Link to="/" className="flex items-center gap-2">

                        <div className="bg-teal-600 text-white p-2 rounded-lg">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="w-6 h-6"
                            >
                                <path d="M2 12h4l3-9 6 18 3-9h4" />
                            </svg>
                        </div>

                        <span className="text-lg sm:text-xl font-bold text-slate-900">
                            Sweety
                        </span>

                    </Link>

                    {/* Navigation Links */}
                    <div className="flex items-center gap-3 sm:gap-6">

                        <NavLink to="/" end className={navStyle}>
                            Home
                        </NavLink>

                        <NavLink to="/login" className={navStyle}>
                            Login
                        </NavLink>

                        <Link
                            to="/signup"
                            className="bg-teal-600 hover:bg-teal-700 text-white px-4 sm:px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors"
                        >
                            Sign Up
                        </Link>

                    </div>

                </div>

            </div>

        </nav>
    )
}

export default Navbar