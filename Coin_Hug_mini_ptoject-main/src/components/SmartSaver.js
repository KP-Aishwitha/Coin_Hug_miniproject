import React, { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import AIPlanForm from "./AIPlanForm";
import GraphInputForm from "./GraphInputForm";
import "./SmartSaver.css";

const SmartSaver = () => {
  const [planData, setPlanData] = useState(null);
  const [isPaused, setIsPaused] = useState(false);
  const [pauseReason, setPauseReason] = useState("");
  const [currentWeek, setCurrentWeek] = useState(0);

  // Generate AI Plan
  const generateAIPlan = (userData) => {
    const salary = parseFloat(userData.salary) || 0;
    const otherIncome = parseFloat(userData.otherIncome) || 0;
    const rent = parseFloat(userData.rent) || 0;
    const expenses = parseFloat(userData.expenses) || 0;
    const initialSavings = parseFloat(userData.monthlySavings) || 0;

    const weeklySavings = (salary + otherIncome - rent - expenses) / 4;

    const newPlanData = [];
    for (let i = 0; i < 12; i++) {
      newPlanData.push({
        week: `Week ${i + 1}`,
        "Saving Tracker": null,
        "AI Planned": initialSavings + weeklySavings * (i + 1),
      });
    }

    if (newPlanData.length > 0) {
      newPlanData[0]["Saving Tracker"] = initialSavings;
    }

    setPlanData(newPlanData);
    setCurrentWeek(1);
  };

  // Pause/Resume Plan
  const handlePausePlan = () => {
    if (isPaused) {
      setIsPaused(false);
      setPauseReason("");
    } else {
      const reason = prompt(
        "Please provide a reason to pause your savings plan:"
      );
      if (reason) {
        setIsPaused(true);
        setPauseReason(reason);
        alert(`Plan paused for the following reason: ${reason}`);
      }
    }
  };

  // Add Savings each week
  const handleAddSavings = (amount) => {
    if (!planData || isPaused) return;

    const updatedData = planData.map((item) => ({ ...item }));
    const currentDataPoint = updatedData[currentWeek - 1];

    if (currentDataPoint) {
      const parsedAmount = parseFloat(amount) || 0;
      const lastKnownSaving = updatedData[currentWeek - 2]
        ? updatedData[currentWeek - 2]["Saving Tracker"]
        : updatedData[0]["Saving Tracker"] || 0;

      currentDataPoint["Saving Tracker"] = lastKnownSaving + parsedAmount;

      for (let i = currentWeek; i < updatedData.length; i++) {
        updatedData[i]["Saving Tracker"] =
          updatedData[i - 1]["Saving Tracker"] + parsedAmount;
      }

      setPlanData(updatedData);
      setCurrentWeek(currentWeek + 1);
    }
  };

  // Reset Plan
  const handleResetPlan = () => {
    setPlanData(null);
    setIsPaused(false);
    setPauseReason("");
    setCurrentWeek(0);
  };

  return (
    <div className="bg-gray-50 text-gray-800 min-h-screen flex flex-col">
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <section className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-extrabold text-green-700 mb-4">
            Plan Your Investments & Control Your Savings Effortlessly
          </h2>
          <p className="text-lg text-gray-700">
            SmartSaver helps you manage your money flow, save wisely, and
            organize your busy schedule with personalized tips and thoughtful
            guidance. Achieve financial discipline and balance your life with
            ease.
          </p>
          <img
            alt="A person planning investments and managing finances"
            className="mx-auto mt-8 rounded-lg shadow-lg"
            height="300"
            src="https://storage.googleapis.com/a1aa/image/6915b4f9-60b2-4ca6-a3a8-8c67ec853ed8.jpg"
            width="600"
          />
        </section>

        <section className="mb-20 max-w-4xl mx-auto" id="tips">
          <h3 className="text-3xl font-semibold text-green-700 mb-8 text-center">
            Your Savings Growth
          </h3>
          {!planData ? (
            <AIPlanForm onGeneratePlan={generateAIPlan} />
          ) : (
            <div className="bg-white rounded-lg shadow p-6">
              <ResponsiveContainer width="100%" height={400}>
                <LineChart
                  data={planData}
                  margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="week" />
                  <YAxis />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="Saving Tracker"
                    stroke="#4F46E5"
                    strokeWidth={3}
                    dot={{ r: 5 }}
                  />
                  {!isPaused && (
                    <Line
                      type="monotone"
                      dataKey="AI Planned"
                      stroke="#FBBF24"
                      strokeWidth={3}
                      dot={false}
                    />
                  )}
                </LineChart>
              </ResponsiveContainer>

              {/* Progress Bar */}
              <div className="mt-6">
                <p className="text-center text-gray-700 font-semibold">
                  {currentWeek <= planData.length
                    ? `Week ${currentWeek} of ${planData.length}`
                    : "All weeks completed 🎉"}
                </p>
                <div className="w-full bg-gray-200 rounded-full h-4 mt-2 overflow-hidden">
                  <div
                    className="progress-gradient h-4 rounded-full transition-all duration-700"
                    style={{
                      width: `${
                        (Math.min(currentWeek, planData.length) /
                          planData.length) *
                        100
                      }%`,
                    }}
                  ></div>
                </div>
              </div>

              {/* Pause/Resume + Reset */}
              <div className="button-container flex justify-center mt-8 space-x-4">
                <button
                  onClick={handlePausePlan}
                  className="bg-red-500 text-white font-semibold py-2 px-6 rounded-lg hover:bg-red-600 transition"
                >
                  {isPaused ? "Resume Plan" : "Pause Plan"}
                </button>
              </div>

              {isPaused && pauseReason && (
                <div className="mt-4 text-center text-gray-600">
                  <p>Plan is currently paused.</p>
                  <p>Reason: {pauseReason}</p>
                </div>
              )}

              {/* Show GraphInputForm until all weeks are completed */}
              {!isPaused && currentWeek <= planData.length ? (
                <GraphInputForm onAddSavings={handleAddSavings} />
              ) : currentWeek > planData.length ? (
                <div className="text-center mt-6">
                  <p className="text-green-700 font-semibold mb-4">
                    🎉 You’ve completed all weeks of your savings plan!
                  </p>
                  <button
                    onClick={handleResetPlan}
                    className="bg-blue-500 text-white font-semibold py-2 px-6 rounded-lg hover:bg-blue-600 transition"
                  >
                    Reset Plan
                  </button>
                </div>
              ) : null}
            </div>
          )}
        </section>
      </main>
    </div>
  );
};

export default SmartSaver;
