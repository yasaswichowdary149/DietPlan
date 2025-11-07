import React, { useState } from 'react'

const foodDatabase = {
  Happy: {
    Keto: [
      { name: "Avocado Salad", protein: 8, carbs: 4, fat: 15, calories: 180 },
      { name: "Grilled Chicken", protein: 25, carbs: 0, fat: 8, calories: 220 },
      { name: "Egg Muffins", protein: 20, carbs: 2, fat: 10, calories: 190 },
      { name: "Cauliflower Rice", protein: 12, carbs: 6, fat: 9, calories: 160 },
      { name: "Tuna Wraps", protein: 28, carbs: 3, fat: 12, calories: 240 }
    ],
    Vegan: [
      { name: "Quinoa Bowl", protein: 12, carbs: 35, fat: 6, calories: 240 },
      { name: "Tofu Stir Fry", protein: 18, carbs: 20, fat: 10, calories: 220 },
      { name: "Smoothie Bowl", protein: 10, carbs: 30, fat: 5, calories: 200 },
      { name: "Oats with Fruits", protein: 9, carbs: 40, fat: 4, calories: 210 },
      { name: "Vegan Burrito", protein: 15, carbs: 30, fat: 7, calories: 230 }
    ]
  },
  Sad: {
    Keto: [
      { name: "Cheese Omelette", protein: 20, carbs: 2, fat: 15, calories: 240 },
      { name: "Zucchini Noodles", protein: 12, carbs: 6, fat: 8, calories: 160 },
      { name: "Coconut Yogurt", protein: 6, carbs: 5, fat: 10, calories: 150 },
      { name: "Keto Pancakes", protein: 15, carbs: 4, fat: 12, calories: 200 },
      { name: "Bacon Strips", protein: 25, carbs: 1, fat: 20, calories: 300 }
    ],
    Vegan: [
      { name: "Banana Smoothie", protein: 8, carbs: 35, fat: 3, calories: 180 },
      { name: "Tofu Curry", protein: 15, carbs: 25, fat: 8, calories: 230 },
      { name: "Chickpea Salad", protein: 12, carbs: 20, fat: 5, calories: 190 },
      { name: "Veggie Soup", protein: 9, carbs: 18, fat: 4, calories: 150 },
      { name: "Stuffed Peppers", protein: 14, carbs: 22, fat: 6, calories: 210 }
    ]
  }
}

function getFoods(mood, diet) {
  if (foodDatabase[mood] && foodDatabase[mood][diet]) return [...foodDatabase[mood][diet]]
  const moods = Object.keys(foodDatabase)
  for (let m of moods) {
    if (foodDatabase[m][diet]) return [...foodDatabase[m][diet]]
  }
  return []
}

function randomItems(arr, count) {
  const copy = [...arr]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy.slice(0, Math.min(count, copy.length))
}

export default function App() {
  const [mood, setMood] = useState('')
  const [diet, setDiet] = useState('')
  const [goal, setGoal] = useState('')
  const [currentWeight, setCurrentWeight] = useState('')
  const [targetWeight, setTargetWeight] = useState('')
  const [result, setResult] = useState([])
  const [feedback, setFeedback] = useState('')
  const [message, setMessage] = useState('')

  const handleGetSuggestions = () => {
    if (!mood || !diet || !goal || !currentWeight || !targetWeight) {
      setMessage('⚠ Please fill all fields correctly.')
      setResult([])
      return
    }
    setMessage(`Goal: ${goal} (Current ${currentWeight}kg → Target ${targetWeight}kg)`)
    const options = getFoods(mood, diet)
    if (options.length === 0) {
      setResult([])
      setMessage('❌ No food items available.')
      return
    }
    const count = goal === 'Gain' ? 5 : 3
    setResult(randomItems(options, count))
    setFeedback('')
  }

  const handleFeedbackChange = (val) => {
    setFeedback(val)
    if (val === 'Better' || val === 'Worst') {
      const options = getFoods(mood, diet)
      const count = goal === 'Gain' ? 5 : 3
      setResult(randomItems(options, count))
    }
  }

  return (
    <div
      className="min-h-screen flex flex-col items-center p-8"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1400&q=80')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      <h1 className="text-4xl font-bold text-white drop-shadow-lg mb-6">
        🍎 Mood & Diet Based Nutrition Advisor
      </h1>

      <div className="glass-box rounded-2xl p-8 w-full max-w-xl space-y-4">
        <label className="block font-semibold text-green-700">Select Mood:</label>
        <select
          value={mood}
          onChange={(e) => setMood(e.target.value)}
          className="w-full border rounded p-2"
        >
          <option value="">-- Select Mood --</option>
          <option value="Happy">Happy</option>
          <option value="Sad">Sad</option>
          <option value="Bored">Bored</option>
          <option value="Stressed">Stressed</option>
          <option value="Energetic">Energetic</option>
          <option value="Tired">Tired</option>
        </select>

        <label className="block font-semibold text-green-700">Select Diet Plan:</label>
        <select
          value={diet}
          onChange={(e) => setDiet(e.target.value)}
          className="w-full border rounded p-2"
        >
          <option value="">-- Select Diet Plan --</option>
          <option value="Keto">Keto</option>
          <option value="Vegan">Vegan</option>
          <option value="Paleo">Paleo</option>
          <option value="Gluten-Free">Gluten-Free</option>
        </select>

        <label className="block font-semibold text-green-700">Choose Goal:</label>
        <select
          value={goal}
          onChange={(e) => setGoal(e.target.value)}
          className="w-full border rounded p-2"
        >
          <option value="">-- Gain or Lose Weight --</option>
          <option value="Gain">Gain Weight</option>
          <option value="Lose">Lose Weight</option>
        </select>

        <label className="block font-semibold text-green-700">Enter Current Weight (kg):</label>
        <input
          value={currentWeight}
          onChange={(e) => setCurrentWeight(e.target.value)}
          type="number"
          className="w-full border rounded p-2"
          placeholder="e.g., 60"
        />

        <label className="block font-semibold text-green-700">Enter Target Weight (kg):</label>
        <input
          value={targetWeight}
          onChange={(e) => setTargetWeight(e.target.value)}
          type="number"
          className="w-full border rounded p-2"
          placeholder="e.g., 70"
        />

        <button
          onClick={handleGetSuggestions}
          className="bg-green-600 hover:bg-green-700 text-white font-semibold px-4 py-2 rounded w-full"
        >
          Get Suggestions
        </button>

        <div className="text-center text-lg font-semibold text-green-700 mt-2">{message}</div>
        <div className="mt-4">
          {result.map((f, i) => (
            <div key={i} className="food-card border p-3 rounded-lg shadow-sm bg-white mb-2">
              <h3 className="font-semibold text-green-700">{f.name}</h3>
              <p className="text-sm text-gray-700">
                Protein: {f.protein}g | Carbs: {f.carbs}g | Fat: {f.fat}g | Calories: {f.calories}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-4">
          <label className="font-semibold block mt-4 text-green-700">Feedback:</label>
          <select
            value={feedback}
            onChange={(e) => handleFeedbackChange(e.target.value)}
            className="w-full border rounded p-2"
          >
            <option value="">-- Select Feedback --</option>
            <option value="Excellent">Excellent</option>
            <option value="Good">Good</option>
            <option value="Better">Better</option>
            <option value="Worst">Worst</option>
          </select>
        </div>
      </div>
    </div>
  )
}
