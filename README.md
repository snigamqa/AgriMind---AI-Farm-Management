# AgriMind - AI-Powered Farm Management 🚜

AgriMind is a comprehensive dashboard designed to help farmers monitor their fields, assess disease risks, and get real-time agronomic advice using Artificial Intelligence.

## 🌟 Features

### 1. Dashboard & Real-Time Weather 🌦️
The landing page provides an immediate overview of farm health.
*   **Hyper-local Weather:** We use the **Open-Meteo API** combined with the browser's Geolocation API to pull exact weather data (temperature, wind speed, humidity) for the user's current location.
*   **Dynamic Charting:** A visualization of the next 6 hours of temperature trends helps in planning immediate field work.
*   **Priority Alerts:** Critical warnings about weather events or disease risks are highlighted instantly.

### 2. Interactive Field Management 🗺️
*   **Visual Map:** An interactive SVG-based map allowing users to select specific fields (e.g., "North Pasture", "River Bank").
*   **Field Details:** Clicking a field reveals specific data like Soil Moisture, Crop Type, and pH levels.
*   **Status Indicators:** Color-coded overlays indicate field health (Healthy vs. Risk).

### 3. Disease Risk Heatmap 🦠
*   A data visualization tool that maps out potential fungal or pest risks across the farm's geography.
*   It uses a scatter chart overlay to simulate "risk zones"—for example, areas near water sources (like the river in the mock data) show higher risk levels due to humidity.

### 4. AI Agronomist (Powered by Gemini) 🤖
*   **Chat Interface:** A built-in chat assistant powered by Google's **Gemini 2.5 Flash** model.
*   **Context-Aware:** The AI is fed context about the specific farm (crop types, soil moisture levels) so it can give tailored advice (e.g., "Given your soybeans are at 45% moisture...").
*   **Capabilities:** Can generate crop rotation plans, diagnose pest issues, and suggest treatments.

## 🚀 How to Run

### Prerequisites
*   A valid **Google Gemini API Key**.
*   A modern web browser with Geolocation enabled.

### Setup
1.  **API Key:** Ensure your environment has the `API_KEY` set up for the `@google/genai` SDK to function.
2.  **Location Access:** Allow the browser to access your location when prompted. This is crucial for the weather service to fetch accurate local data. If denied, it falls back to mock data.

### Code Structure

The project follows a clean, component-based architecture:

*   **`App.tsx`**: The main entry point. It handles the routing logic (tabs) and manages the global state for the selected field and weather data.
*   **`services/`**:
    *   `weatherService.ts`: Contains the logic to fetch and normalize data from the Open-Meteo API. It handles WMO code conversion to human-readable conditions.
    *   `geminiService.ts`: The bridge to the Google GenAI SDK. It defines the system instructions for the AI Agronomist.
*   **`components/`**:
    *   `AiAdvisor.tsx`: The chat interface component. Handles message history and loading states.
    *   `FieldMap.tsx`: Renders the SVG representation of the farm.
    *   `WeatherWidget.tsx`: Displays current conditions and the hourly forecast chart.
    *   `DiseaseRiskMap.tsx`: Uses `recharts` to visualize risk data points.
*   **`constants.ts`**: Holds the mock data (Fields, Alerts) used to simulate the backend database.

## 🛠️ Tech Stack

*   **Frontend:** React 19, TypeScript
*   **Styling:** Tailwind CSS
*   **AI:** Google Gemini API (`@google/genai`)
*   **Weather:** Open-Meteo API (Free, non-commercial use)
*   **Visualization:** Recharts (Charts/Graphs), Lucide React (Icons)

---
*Built with ❤️ for the future of farming.*