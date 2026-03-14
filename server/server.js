require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { GoogleGenerativeAI } = require('@google/generative-ai');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize Gemini
// NOTE: You must provide a valid API KEY in the .env file
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || 'YOUR_API_KEY_HERE');

app.post('/api/plan', async (req, res) => {
    try {
        const { prompt } = req.body;

        if (!prompt) {
            return res.status(400).json({ error: 'Prompt is required' });
        }

        console.log(`Generating plan for: ${prompt}`);

        // For now, let's use a simple model. 
        // In production, you might want to switch to 'gemini-pro' 
        const model = genAI.getGenerativeModel({ model: "gemini-pro" });

        const systemInstruction = `
            You are an expert travel agent for "Traventure". 
            Generate a detailed, day-by-day travel itinerary based on the user's request.
            
            Return the response in STRICT JSON format with the following structure:
            {
                "title": "Trip Title (e.g., 3 Days in Goa)",
                "summary": "A brief summary of the vibe.",
                "total_price": "Estimated total price in INR (e.g., ₹15,000)",
                "itinerary": [
                    {
                        "day": 1,
                        "title": "Arrival & Relaxation",
                        "activities": [
                            { "time": "10:00 AM", "text": "Arrive at Airport and transfer to hotel." },
                            { "time": "01:00 PM", "text": "Lunch at [Famous Cafe]." }
                        ]
                    }
                ]
            }
            Do not include Markdown formatting (like \`\`\`json). Just return the raw JSON.
        `;

        const result = await model.generateContent(systemInstruction + "\n\nUser Request: " + prompt);
        const response = await result.response;
        const text = response.text();

        // Clean up potential markdown code blocks if the AI adds them
        const cleanedText = text.replace(/```json/g, '').replace(/```/g, '').trim();

        const plan = JSON.parse(cleanedText);

        res.json(plan);

    } catch (error) {
        console.error("AI Generation Error:", error);

        // Fallback for demo purposes if API Key fails or is missing
        res.json({
            title: "Simulated: " + req.body.prompt,
            summary: "This is a simulated response because the AI Backend is not yet fully configured with a valid Key.",
            total_price: "₹12,000",
            itinerary: [
                {
                    day: 1,
                    title: "Arrival",
                    activities: [
                        { time: "10:00 AM", text: "Welcome to your destination! (Simulated)" },
                        { time: "05:00 PM", text: "Sunset view and dinner." }
                    ]
                }
            ]
        });
    }
});

app.listen(PORT, () => {
    console.log(`Traventure Backend running on http://localhost:${PORT}`);
});
