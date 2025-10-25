// src/App.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import { getCareerRecommendations } from "./services/api";
import { t } from "./services/i18n";
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function App() {
  const [lang, setLang] = useState("en");
  const [page, setPage] = useState("welcome");
  const [answers, setAnswers] = useState({
    Realistic: 0,
    Investigative: 0,
    Artistic: 0,
    Social: 0,
    Enterprising: 0,
    Conventional: 0,
  });
  const [loading, setLoading] = useState(false);
  const [recommendations, setRecommendations] = useState([]);
  const [quoteIndex, setQuoteIndex] = useState(0);

  const traits = [
    { key: "Realistic", label: "Realistic" },
    { key: "Investigative", label: "Investigative" },
    { key: "Artistic", label: "Artistic" },
    { key: "Social", label: "Social" },
    { key: "Enterprising", label: "Enterprising" },
    { key: "Conventional", label: "Conventional" },
  ];

  const mockLearningPaths = {
    "Software Engineer": [
      "Learn React & Node.js",
      "Build portfolio projects",
      "Study data structures & algorithms",
    ],
    "UX Designer": [
      "Learn Figma & Adobe XD",
      "Study Human-Computer Interaction",
      "Work on case studies",
    ],
    "Data Scientist": [
      "Learn Python & Pandas",
      "Practice data analysis projects",
      "Study machine learning basics",
    ],
    "AI Engineer": [
      "Master Machine Learning & Deep Learning",
      "Work on AI APIs and NLP",
      "Build real-world AI apps",
    ],
    "Cybersecurity Analyst": [
      "Learn ethical hacking",
      "Study network security",
      "Practice with real-world simulations",
    ],
    "Digital Marketer": [
      "Learn SEO, SEM, and Analytics",
      "Build marketing campaigns",
      "Understand social media trends",
    ],
  };

  const mockCareerDetails = {
    "Software Engineer": {
      skills: ["Programming", "Problem Solving", "Algorithms"],
      salary: "$70k-$120k",
      outlook: "High demand",
    },
    "UX Designer": {
      skills: ["Design", "User Research", "Prototyping"],
      salary: "$50k-$90k",
      outlook: "Growing",
    },
    "Data Scientist": {
      skills: ["Statistics", "Python", "ML models"],
      salary: "$80k-$130k",
      outlook: "Very High",
    },
    "AI Engineer": {
      skills: ["ML", "Python", "Neural Networks"],
      salary: "$100k-$150k",
      outlook: "Excellent",
    },
    "Cybersecurity Analyst": {
      skills: ["Networking", "Ethical Hacking", "Incident Response"],
      salary: "$75k-$110k",
      outlook: "Strong Growth",
    },
    "Digital Marketer": {
      skills: ["SEO", "Analytics", "Brand Strategy"],
      salary: "$60k-$100k",
      outlook: "High Demand",
    },
  };

  const careerQuotes = [
    "Choose a job you love, and you will never have to work a day in your life.",
    "Success is not the key to happiness. Happiness is the key to success.",
    "Don’t watch the clock; do what it does. Keep going.",
    "Your career is your business. It’s time for you to manage it as a CEO.",
    "Opportunities don't happen. You create them.",
  ];

  const handleAnswerChange = (e) => {
    const { name, value } = e.target;
    setAnswers({ ...answers, [name]: Number(value) });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const recs = await getCareerRecommendations(answers);
    setRecommendations(recs);
    setLoading(false);
  };

  // 🌟 WELCOME PAGE
  if (page === "welcome") {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-purple-500 via-indigo-500 to-blue-400 text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center"
        >
          <h1 className="text-6xl font-extrabold mb-4 drop-shadow-lg">
            Welcome to{" "}
            <span className="text-yellow-300">AI Career Counsellor</span>
          </h1>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Discover your ideal career path through personality insights and
            smart AI recommendations tailored just for you.
          </p>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setPage("quiz")}
            className="bg-yellow-400 text-purple-800 font-semibold px-8 py-3 rounded-full shadow-lg hover:bg-yellow-300 transition"
          >
            Get Started →
          </motion.button>
        </motion.div>
      </div>
    );
  }

  // 🎯 QUIZ + RESULTS PAGE
  if (page === "quiz") {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-br from-purple-50 via-blue-50 to-green-50">
        <motion.div
          className="bg-white p-8 rounded-3xl shadow-2xl w-full max-w-3xl"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl font-bold text-center text-purple-700 mb-6">
            {t(lang, "title")}
          </h1>

          <select
            value={lang}
            onChange={(e) => setLang(e.target.value)}
            className="border rounded-lg p-2 mb-6 focus:outline-none focus:ring-2 focus:ring-purple-400"
          >
            <option value="en">English</option>
            <option value="hi">हिन्दी</option>
          </select>

          {/* Form */}
          {!recommendations.length && !loading && (
            <form onSubmit={handleSubmit} className="space-y-4">
              {traits.map((t) => (
                <div key={t.key} className="flex flex-col">
                  <label className="font-semibold mb-1 text-gray-700">
                    {t.label} (1–5)
                  </label>
                  <input
                    type="number"
                    name={t.key}
                    min="1"
                    max="5"
                    value={answers[t.key]}
                    onChange={handleAnswerChange}
                    className="border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-purple-300"
                  />
                </div>
              ))}
              <button
                type="submit"
                className="w-full bg-purple-600 text-white p-3 rounded-lg mt-4 hover:bg-purple-700 transition font-semibold"
              >
                {t(lang, "submit")}
              </button>
            </form>
          )}

          {/* Loading */}
          {loading && (
            <p className="text-center text-gray-600 mt-6">
              {t(lang, "loading")}
            </p>
          )}

          {/* Results + Radar */}
          {!!recommendations.length && !loading && (
            <div className="mt-6 space-y-6">
              {/* Profile Summary */}
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                Your Profile Summary
              </h2>
              <pre className="bg-gray-100 p-4 rounded-2xl text-sm text-gray-700 overflow-x-auto shadow-sm">
{`{
  Realistic (R): ${answers.Realistic},
  Investigative (I): ${answers.Investigative},
  Artistic (A): ${answers.Artistic},
  Social (S): ${answers.Social},
  Enterprising (E): ${answers.Enterprising},
  Conventional (C): ${answers.Conventional}
}`}
              </pre>

              {/* Radar Chart */}
              <div className="bg-white p-4 rounded-2xl shadow-md">
                <h3 className="text-xl font-semibold mb-3 text-gray-700">
                  Trait Radar Chart
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                  <RadarChart
                    cx="50%"
                    cy="50%"
                    outerRadius="80%"
                    data={traits.map((t) => ({
                      trait: t.label,
                      score: answers[t.key],
                    }))}
                  >
                    <PolarGrid />
                    <PolarAngleAxis
                      dataKey="trait"
                      tick={{ fontSize: 12, fill: "#4b5563", fontWeight: 500 }}
                    />
                    <PolarRadiusAxis
                      angle={30}
                      domain={[0, 5]}
                      tick={{ fill: "#6b7280", fontSize: 11 }}
                    />
                    <Radar
                      name="Score"
                      dataKey="score"
                      stroke="#7c3aed"
                      fill="#c4b5fd"
                      fillOpacity={0.6}
                      label={({ x, y, value }) => (
                        <text
                          x={x}
                          y={y}
                          fill="#4b5563"
                          fontSize={12}
                          fontWeight={500}
                          textAnchor="middle"
                        >
                          {value}
                        </text>
                      )}
                    />
                    <Tooltip
                      formatter={(val, name) => [`Score: ${val}`, "Trait"]}
                      contentStyle={{
                        background: "#f9fafb",
                        border: "1px solid #e5e7eb",
                        borderRadius: "10px",
                      }}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>

              {/* Career Recommendations */}
              <h2 className="text-xl font-semibold mt-6 mb-3 text-gray-800">
                Top Career Matches
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {recommendations.map((r) => (
                  <div
                    key={r.title}
                    className="bg-purple-50 p-4 rounded-2xl shadow-md hover:shadow-lg transition"
                  >
                    <h3 className="text-lg font-bold mb-2 text-purple-700">
                      {r.title}
                    </h3>
                    <p className="text-sm text-gray-600 mb-1">
                      Skills: {mockCareerDetails[r.title]?.skills.join(", ")}
                    </p>
                    <p className="text-sm text-gray-600 mb-1">
                      Salary: {mockCareerDetails[r.title]?.salary}
                    </p>
                    <p className="text-sm text-gray-600 mb-2">
                      Outlook: {mockCareerDetails[r.title]?.outlook}
                    </p>
                    <div>
                      <p className="font-medium text-gray-700 mb-1">
                        Learning Path:
                      </p>
                      <ul className="list-disc list-inside text-sm text-gray-600">
                        {mockLearningPaths[r.title]?.map((item, idx) => (
                          <li key={idx}>{item}</li>
                        ))}
                      </ul>
                    </div>
                    <span className="inline-block mt-2 text-sm text-gray-500">
                      Confidence: {r.confidence}%
                    </span>
                  </div>
                ))}
              </div>

              {/* Next Button */}
              <button
                onClick={() => setPage("next")}
                className="mt-6 w-full bg-purple-600 text-white p-3 rounded-lg hover:bg-purple-700 transition font-semibold"
              >
                Next Page →
              </button>
            </div>
          )}
        </motion.div>
      </div>
    );
  }

  // 🚀 NEXT PAGE AFTER RESULTS
  if (page === "next") {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-green-400 via-blue-400 to-purple-500 text-white p-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center max-w-2xl"
        >
          <h1 className="text-5xl font-bold mb-4 drop-shadow-lg">
            Next Steps for Your Career 🌟
          </h1>
          <p className="text-lg mb-6">
            Here you can explore additional resources, tips, and learning paths
            to boost your career based on your results.
          </p>
          <ul className="text-left list-disc ml-5 text-white/90 space-y-2 text-sm">
            <li>Enroll in online courses to strengthen your skills.</li>
            <li>Join professional communities and networking groups.</li>
            <li>Work on real-world projects to build experience.</li>
            <li>Prepare a portfolio to showcase your work.</li>
          </ul>
          <button
            onClick={() => setPage("quotes")}
            className="mt-6 bg-yellow-400 text-purple-800 px-6 py-3 rounded-full font-semibold hover:bg-yellow-300 transition"
          >
            See Career Quotes →
          </button>
        </motion.div>
      </div>
    );
  }

  // 🌟 QUOTES / RECOMMENDATION PAGES
  if (page === "quotes") {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-purple-600 via-pink-500 to-red-400 text-white p-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center max-w-2xl"
        >
          <h1 className="text-4xl font-bold mb-6 drop-shadow-lg">
            Career Inspiration ✨
          </h1>
          <p className="text-lg mb-6 italic text-white/90">
            "{careerQuotes[quoteIndex]}"
          </p>
          <div className="flex space-x-4 justify-center">
            {quoteIndex > 0 && (
              <button
                onClick={() => setQuoteIndex(quoteIndex - 1)}
                className="bg-white/30 text-white px-4 py-2 rounded-lg hover:bg-white/50 transition"
              >
                Previous
              </button>
            )}
            {quoteIndex < careerQuotes.length - 1 ? (
              <button
                onClick={() => setQuoteIndex(quoteIndex + 1)}
                className="bg-white/30 text-white px-4 py-2 rounded-lg hover:bg-white/50 transition"
              >
                Next
              </button>
            ) : (
              <button
                onClick={() => setPage("end")}
                className="bg-yellow-400 text-purple-800 px-6 py-2 rounded-full font-semibold hover:bg-yellow-300 transition"
              >
                Finish →
              </button>
            )}
          </div>
        </motion.div>
      </div>
    );
  }

  // 🏁 END PAGE
  if (page === "end") {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600 text-white p-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center max-w-2xl"
        >
          <h1 className="text-5xl font-bold mb-6 drop-shadow-lg">
            🎯 Congratulations!
          </h1>
          <p className="text-lg mb-6">
            You’ve explored your ideal career paths, tips, and inspiration. Now
            it’s time to take action and build your future!
          </p>
          <button
            onClick={() => setPage("welcome")}
            className="bg-yellow-400 text-purple-800 px-6 py-3 rounded-full font-semibold hover:bg-yellow-300 transition"
          >
            Restart Journey →
          </button>
        </motion.div>
      </div>
    );
  }
}
