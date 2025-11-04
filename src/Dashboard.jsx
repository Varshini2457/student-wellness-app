import { Activity, Brain, CalendarDays, HeartPulse } from 'lucide-react'
import React from 'react'
const Dashboard = () => {
    const stats = [
    { icon: <Activity size={36} />, label: "Steps Walked", value: "5,432" },
    { icon: <HeartPulse size={36} />, label: "Heart Rate", value: "78 bpm" },
    { icon: <CalendarDays size={36} />, label: "Appointments", value: "2 upcoming" },
    { icon: <Brain size={36} />, label: "Mood Score", value: "8/10" },
  ];

  const wellnessTips = [
    "Take a 5-minute walk every hour.",
    "Drink at least 2 liters of water.",
    "Practice deep breathing for 3 minutes daily.",
    "Try sleeping at the same time every night."
  ];
  return (
    <div className="space-y-8">
      {/* Greeting */}
      <div className="bg-white shadow-md rounded-2xl p-6 flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Welcome Back, Student!</h2>
          <p className="text-gray-600 mt-1">Here’s a summary of your health today.</p>
        </div>
        <img
          src="https://cdn-icons-png.flaticon.com/512/2966/2966489.png"
          alt="Wellness Icon"
          className="w-20"
        />
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((item, index) => (
          <div key={index} className="bg-green-50 p-5 rounded-2xl shadow hover:shadow-lg transition">
            <div className="text-green-700 mb-3">{item.icon}</div>
            <h3 className="text-gray-700 text-lg font-semibold">{item.label}</h3>
            <p className="text-2xl font-bold text-gray-800 mt-1">{item.value}</p>
          </div>
        ))}
      </div>

      {/* Wellness Tips */}
      <div className="bg-white shadow-md rounded-2xl p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Daily Wellness Tips</h3>
        <ul className="list-disc pl-6 space-y-2 text-gray-700">
          {wellnessTips.map((tip, index) => (
            <li key={index}>{tip}</li>
          ))}
        </ul>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <button className="bg-green-600 text-white py-4 rounded-xl font-semibold hover:bg-green-700 transition">
          Book Appointment
        </button>
        <button className="bg-blue-600 text-white py-4 rounded-xl font-semibold hover:bg-blue-700 transition">
          Track Mood
        </button>
        <button className="bg-purple-600 text-white py-4 rounded-xl font-semibold hover:bg-purple-700 transition">
          View Progress
        </button>
      </div>
    </div>
  );
}

export default Dashboard
