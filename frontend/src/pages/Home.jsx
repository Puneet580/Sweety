import { Link } from 'react-router'

const features = [
    {
        icon: '📋',
        title: 'Daily Glucose Tracking',
        description:
            'Record, view, edit and delete up to four blood glucose readings every day.',
    },
    {
        icon: '📊',
        title: 'Meaningful Reports',
        description:
            'Understand your glucose history with highest, lowest and average readings.',
    },
    {
        icon: '🔒',
        title: 'Personal Records',
        description:
            'Access your own glucose readings through your personal account.',
    },
]

const slots = [
    { icon: '🌅', title: 'Morning', description: 'Fasting' },
    { icon: '☕', title: 'Breakfast', description: 'After breakfast' },
    { icon: '☀️', title: 'Lunch', description: 'After lunch' },
    { icon: '🌙', title: 'Dinner', description: 'After dinner' },
]

const reports = [
    {
        title: 'Daily Report',
        description:
            'View all glucose readings and statistics for your selected date.',
    },
    {
        title: 'Month-to-Date Report',
        description:
            'Review your readings from the first day of the month to your selected date.',
    },
    {
        title: 'Monthly Report',
        description:
            'Review your glucose statistics for the entire previous calendar month.',
    },
]

const sampleReadings = [
    { slot: 'Morning (fasting)', value: 98 },
    { slot: 'After breakfast', value: 142 },
    { slot: 'After lunch', value: 126 },
    { slot: 'After dinner', value: 132 },
]

const copyrightYear = new Date().getFullYear()

function Home() {
    return (
        <main className="bg-white text-slate-900">

            {/* Hero Section */}
            <section className="bg-teal-50 py-20 px-6">

                <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

                    <div>
                        <p className="text-teal-600 font-semibold mb-4 uppercase tracking-wider text-sm">
                            Your personal glucose tracker
                        </p>

                        <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                            Track your glucose.
                            <span className="block text-teal-600">
                                Understand your health.
                            </span>
                        </h1>

                        <p className="text-slate-600 text-lg mt-6 leading-relaxed">
                            Sweety helps you record your daily blood glucose
                            readings, monitor your history and understand
                            your glucose patterns through simple reports.
                        </p>

                        <div className="flex flex-wrap gap-4 mt-8">

                            <Link
                                to="/signup"
                                className="bg-teal-600 hover:bg-teal-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
                            >
                                Get Started
                            </Link>

                            <Link
                                to="/login"
                                className="border border-teal-600 text-teal-600 hover:bg-teal-100 px-6 py-3 rounded-lg font-semibold transition-colors"
                            >
                                Sign In
                            </Link>

                        </div>
                    </div>

                    {/* Sample Dashboard */}
                    <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8">

                        <div className="flex justify-between items-center">
                            <h2 className="text-xl font-semibold">
                                Daily Overview
                            </h2>

                            <span className="text-xs bg-slate-100 text-slate-500 px-3 py-1 rounded-full">
                                Sample Data
                            </span>
                        </div>

                        <div className="bg-teal-50 rounded-xl p-5 mt-6">

                            <p className="text-slate-500 text-sm">
                                Average Glucose
                            </p>

                            <p className="text-4xl font-bold text-teal-600 mt-2">
                                124.5
                                <span className="text-sm font-normal text-slate-500 ml-2">
                                    mg/dl
                                </span>
                            </p>

                        </div>

                        <div className="grid grid-cols-2 gap-4 mt-4">

                            <div className="bg-slate-50 rounded-lg p-4">
                                <p className="text-sm text-slate-500">Highest</p>
                                <p className="text-xl font-bold">142 mg/dl</p>
                            </div>

                            <div className="bg-slate-50 rounded-lg p-4">
                                <p className="text-sm text-slate-500">Lowest</p>
                                <p className="text-xl font-bold">98 mg/dl</p>
                            </div>

                        </div>

                        <div className="mt-6 divide-y divide-slate-100">

                            {sampleReadings.map((reading) => (
                                <div
                                    key={reading.slot}
                                    className="flex justify-between py-3"
                                >
                                    <span className="text-slate-600 text-sm">
                                        {reading.slot}
                                    </span>

                                    <span className="font-semibold text-sm">
                                        {reading.value} mg/dl
                                    </span>
                                </div>
                            ))}

                        </div>

                        <p className="text-sm text-slate-500 mt-4">
                            Total readings: 4
                        </p>

                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-20 px-6">

                <div className="max-w-7xl mx-auto">

                    <h2 className="text-3xl font-bold text-center">
                        Everything you need to track your glucose
                    </h2>

                    <p className="text-slate-500 text-center mt-3">
                        Simple tools for consistent glucose monitoring.
                    </p>

                    <div className="grid md:grid-cols-3 gap-6 mt-12">

                        {features.map((feature) => (
                            <article
                                key={feature.title}
                                className="border border-slate-200 rounded-xl p-8 hover:shadow-lg transition-shadow"
                            >
                                <span className="text-4xl">{feature.icon}</span>

                                <h3 className="text-xl font-semibold mt-5">
                                    {feature.title}
                                </h3>

                                <p className="text-slate-500 mt-3 leading-relaxed">
                                    {feature.description}
                                </p>
                            </article>
                        ))}

                    </div>
                </div>
            </section>

            {/* Reading Slots Section */}
            <section className="bg-teal-50 py-20 px-6">

                <div className="max-w-7xl mx-auto">

                    <h2 className="text-3xl font-bold text-center">
                        Four readings. One daily routine.
                    </h2>

                    <p className="text-slate-500 text-center mt-3">
                        Organize your glucose readings into four daily time slots.
                    </p>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">

                        {slots.map((slot) => (
                            <div
                                key={slot.title}
                                className="bg-white rounded-xl p-6 text-center shadow-sm"
                            >
                                <span className="text-4xl">{slot.icon}</span>

                                <h3 className="font-semibold text-lg mt-4">
                                    {slot.title}
                                </h3>

                                <p className="text-slate-500 text-sm mt-2">
                                    {slot.description}
                                </p>
                            </div>
                        ))}

                    </div>
                </div>
            </section>

            {/* Reports Section */}
            <section className="py-20 px-6">

                <div className="max-w-7xl mx-auto">

                    <h2 className="text-3xl font-bold text-center">
                        Understand your glucose history
                    </h2>

                    <p className="text-slate-500 text-center mt-3">
                        View your highest, lowest, average and total readings.
                    </p>

                    <div className="grid md:grid-cols-3 gap-6 mt-12">

                        {reports.map((report) => (
                            <article
                                key={report.title}
                                className="bg-slate-50 rounded-xl p-8 border border-slate-200"
                            >
                                <h3 className="text-xl font-semibold text-teal-700">
                                    {report.title}
                                </h3>

                                <p className="text-slate-600 mt-3 leading-relaxed">
                                    {report.description}
                                </p>
                            </article>
                        ))}

                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section className="bg-slate-50 py-20 px-6">

                <div className="max-w-5xl mx-auto">

                    <h2 className="text-3xl font-bold text-center">
                        How Sweety Works
                    </h2>

                    <div className="grid md:grid-cols-3 gap-8 mt-12">

                        {[
                            {
                                title: 'Create an Account',
                                description: 'Register with your name and email.',
                            },
                            {
                                title: 'Record Your Readings',
                                description: 'Select a date, time slot and glucose value.',
                            },
                            {
                                title: 'View Your Reports',
                                description: 'Review your daily and monthly statistics.',
                            },
                        ].map((step, index) => (
                            <div key={step.title} className="text-center">

                                <div className="w-14 h-14 bg-teal-600 text-white rounded-full flex items-center justify-center mx-auto text-xl font-bold">
                                    {index + 1}
                                </div>

                                <h3 className="text-lg font-semibold mt-5">
                                    {step.title}
                                </h3>

                                <p className="text-slate-500 mt-2">
                                    {step.description}
                                </p>

                            </div>
                        ))}

                    </div>
                </div>
            </section>

            {/* Call To Action */}
            <section className="bg-teal-700 text-white py-16 px-6 text-center">

                <h2 className="text-3xl font-bold">
                    Start your glucose tracking journey
                </h2>

                <p className="text-teal-100 mt-4">
                    Build a consistent routine, one reading at a time.
                </p>

                <Link
                    to="/signup"
                    className="inline-block mt-8 bg-white text-teal-700 px-8 py-3 rounded-lg font-semibold hover:bg-teal-50 transition-colors"
                >
                    Create Account
                </Link>

            </section>

            {/* Footer */}
            <footer className="bg-slate-900 text-slate-400 py-8 px-6 text-center">

                <p className="text-white font-semibold">
                    Sweety — Blood Glucose Tracker
                </p>

                <p className="text-sm mt-3">
                    Designed for personal glucose tracking and awareness.
                </p>

                <p className="text-xs mt-2">
                    This application is not a substitute for professional
                    medical advice or diagnosis.
                </p>

                <p className="text-xs mt-5">
                    © {copyrightYear} Sweety.
                    All rights reserved.
                </p>

            </footer>

        </main>
    )
}

export default Home