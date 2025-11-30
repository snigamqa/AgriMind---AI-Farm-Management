import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { WeatherWidget } from './components/WeatherWidget';
import { FieldMap } from './components/FieldMap';
import { DiseaseRiskMap } from './components/DiseaseRiskMap';
import { AiAdvisor } from './components/AiAdvisor';
import { MOCK_FIELDS, MOCK_WEATHER, MOCK_ALERTS } from './constants';
import { Field, WeatherData } from './types';
import { AlertTriangle, Droplet, Thermometer, Wind, ChevronRight, X, Loader2 } from 'lucide-react';
import { fetchWeatherForLocation } from './services/weatherService';

// Use a hook to detect mobile size
const useIsMobile = () => {
    const [isMobile, setIsMobile] = useState(false);
    useEffect(() => {
        const check = () => setIsMobile(window.innerWidth < 768);
        check();
        window.addEventListener('resize', check);
        return () => window.removeEventListener('resize', check);
    }, []);
    return isMobile;
};

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedField, setSelectedField] = useState<Field | null>(null);
  
  // State for our real-time weather. We initialize with MOCK_WEATHER as a fallback
  // so the UI isn't empty while we wait for the API or permission.
  const [weatherData, setWeatherData] = useState<WeatherData>(MOCK_WEATHER);
  const [loadingWeather, setLoadingWeather] = useState(true);
  
  const isMobile = useIsMobile();

  // Reset selected field when switching tabs
  useEffect(() => {
      setSelectedField(null);
  }, [activeTab]);

  /**
   * Effect: Fetch Real-time Location & Weather
   * 
   * We want to give the farmer precise weather data for their exact location.
   * This runs once on mount. It asks for browser geolocation permission.
   */
  useEffect(() => {
      // Check if the browser supports geolocation
      if ("geolocation" in navigator) {
          navigator.geolocation.getCurrentPosition(
              async (position) => {
                  const { latitude, longitude } = position.coords;
                  
                  // Now that we have coordinates, let's hit our weather service.
                  // This uses Open-Meteo under the hood.
                  try {
                      setLoadingWeather(true);
                      const realWeather = await fetchWeatherForLocation(latitude, longitude);
                      setWeatherData(realWeather);
                  } catch (err) {
                      console.error("Couldn't fetch real weather, sticking to mock data for now.", err);
                      // Fallback is already set in initial state, so we just stop loading.
                  } finally {
                      setLoadingWeather(false);
                  }
              },
              (error) => {
                  console.warn("User denied location or error occurred. Using default farm location.", error);
                  setLoadingWeather(false);
              }
          );
      } else {
          console.log("Geolocation not available in this browser.");
          setLoadingWeather(false);
      }
  }, []); // Empty dependency array means this runs once on component mount

  const renderContent = () => {
    switch (activeTab) {
      case 'fields':
        return (
          <div className="space-y-6 animate-in fade-in duration-500">
             <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-slate-800">Field Management</h2>
                <button className="bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors">
                    + Add Field
                </button>
             </div>
             
             <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                 <div className="lg:col-span-2">
                    <FieldMap fields={MOCK_FIELDS} onSelectField={setSelectedField} />
                 </div>
                 <div className="space-y-4">
                     <h3 className="font-semibold text-slate-700">All Fields</h3>
                     {MOCK_FIELDS.map(field => (
                         <div 
                            key={field.id} 
                            onClick={() => setSelectedField(field)}
                            className={`p-4 rounded-xl border cursor-pointer transition-all ${
                                selectedField?.id === field.id 
                                ? 'bg-emerald-50 border-emerald-500 ring-1 ring-emerald-500' 
                                : 'bg-white border-slate-200 hover:border-emerald-300'
                            }`}
                        >
                             <div className="flex justify-between items-start mb-2">
                                 <div>
                                     <h4 className="font-bold text-slate-800">{field.name}</h4>
                                     <p className="text-xs text-slate-500">{field.area} acres</p>
                                 </div>
                                 <span className={`text-[10px] px-2 py-1 rounded-full font-medium ${
                                     field.status === 'Healthy' ? 'bg-green-100 text-green-700' :
                                     field.status === 'Risk' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'
                                 }`}>
                                     {field.status}
                                 </span>
                             </div>
                             <div className="flex gap-4 text-xs text-slate-600">
                                 <span className="flex items-center gap-1"><Droplet size={12}/> {field.soilMoisture}%</span>
                                 <span className="flex items-center gap-1">pH {field.phLevel}</span>
                             </div>
                         </div>
                     ))}
                 </div>
             </div>

             {selectedField && (
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm animate-in slide-in-from-bottom-4">
                    <div className="flex justify-between items-start mb-4">
                        <h3 className="text-xl font-bold text-slate-800">{selectedField.name} Details</h3>
                        <button onClick={() => setSelectedField(null)} className="text-slate-400 hover:text-slate-600">
                            <X size={20}/>
                        </button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div className="p-4 bg-slate-50 rounded-xl">
                            <p className="text-xs text-slate-500 uppercase font-semibold">Current Crop</p>
                            <p className="text-lg font-bold text-emerald-700">{selectedField.crop}</p>
                        </div>
                        <div className="p-4 bg-slate-50 rounded-xl">
                            <p className="text-xs text-slate-500 uppercase font-semibold">Planted Date</p>
                            <p className="text-lg font-bold text-slate-700">{selectedField.plantedDate}</p>
                        </div>
                        <div className="p-4 bg-slate-50 rounded-xl">
                            <p className="text-xs text-slate-500 uppercase font-semibold">Soil Moisture</p>
                            <p className="text-lg font-bold text-blue-600">{selectedField.soilMoisture}%</p>
                        </div>
                        <div className="p-4 bg-slate-50 rounded-xl">
                            <p className="text-xs text-slate-500 uppercase font-semibold">Last Rotation</p>
                            <p className="text-lg font-bold text-amber-700">{selectedField.lastRotation}</p>
                        </div>
                    </div>
                    <div className="mt-6 flex justify-end">
                        <button 
                            onClick={() => setActiveTab('advisor')}
                            className="text-emerald-600 text-sm font-medium hover:underline flex items-center gap-1"
                        >
                            Ask AI about this field <ChevronRight size={16}/>
                        </button>
                    </div>
                </div>
             )}
          </div>
        );
      case 'risk':
        return (
            <div className="space-y-6 animate-in fade-in duration-500">
                <h2 className="text-2xl font-bold text-slate-800">Disease Risk Analysis</h2>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <DiseaseRiskMap fields={MOCK_FIELDS} />
                    <div className="space-y-4">
                        {MOCK_ALERTS.filter(a => a.type === 'disease').map(alert => (
                            <div key={alert.id} className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-lg">
                                <div className="flex items-start gap-3">
                                    <AlertTriangle className="text-amber-600 shrink-0 mt-1" size={20} />
                                    <div>
                                        <h4 className="font-bold text-amber-800">Risk Detected</h4>
                                        <p className="text-amber-700 text-sm mt-1">{alert.message}</p>
                                        <p className="text-amber-600/70 text-xs mt-2">{alert.timestamp}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                        <div className="bg-white p-6 rounded-2xl border border-slate-200">
                            <h3 className="font-bold text-slate-800 mb-2">AI Insight</h3>
                            <p className="text-slate-600 text-sm leading-relaxed">
                                High humidity levels (65%) combined with moderate temperatures creates a favorable environment for fungal growth, specifically in the lower sections of the River Bank field. 
                                <br/><br/>
                                <strong>Recommendation:</strong> Consider applying a preventative fungicide within the next 48 hours or improve drainage in sector 2.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        );
      case 'advisor':
        return (
            <div className="h-full flex flex-col animate-in fade-in duration-500">
                <h2 className="text-2xl font-bold text-slate-800 mb-6">AI Agronomist</h2>
                <div className="flex-1">
                    <AiAdvisor fields={MOCK_FIELDS} />
                </div>
            </div>
        );
      default: // Dashboard
        return (
          <div className="space-y-6 animate-in fade-in duration-500 pb-20 md:pb-0">
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Good Morning, John</h1>
                    <p className="text-slate-500">Here's what's happening on your farm today.</p>
                </div>
                <div className="text-right hidden md:block">
                    {/* Using a dynamic date here would be better, but keeping it simple for now */}
                    <p className="text-2xl font-bold text-emerald-600">{new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
                    <p className="text-slate-400 text-sm">Real-time updates active</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Weather Widget Section */}
                {/* If loading, we could show a spinner, but the widget has a fallback, so we pass current data */}
                <WeatherWidget data={weatherData} />
                
                <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Quick Stats */}
                    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
                        <div className="flex justify-between items-start">
                            <div className="p-2 bg-blue-50 rounded-lg">
                                <Droplet className="text-blue-500" size={20}/>
                            </div>
                            <span className="text-xs font-bold bg-green-100 text-green-700 px-2 py-1 rounded-full">Optimal</span>
                        </div>
                        <div className="mt-4">
                            <p className="text-slate-500 text-xs uppercase font-semibold">Avg Soil Moisture</p>
                            <p className="text-2xl font-bold text-slate-800">35%</p>
                        </div>
                    </div>

                    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
                         <div className="flex justify-between items-start">
                            <div className="p-2 bg-amber-50 rounded-lg">
                                <Thermometer className="text-amber-500" size={20}/>
                            </div>
                            <span className="text-xs font-bold bg-slate-100 text-slate-600 px-2 py-1 rounded-full">Normal</span>
                        </div>
                        <div className="mt-4">
                            <p className="text-slate-500 text-xs uppercase font-semibold">Avg Soil Temp</p>
                            <p className="text-2xl font-bold text-slate-800">18°C</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Alerts Section */}
            <div>
                <h3 className="text-lg font-bold text-slate-800 mb-3">Priority Alerts</h3>
                <div className="space-y-3">
                    {MOCK_ALERTS.map(alert => (
                        <div key={alert.id} className={`p-4 rounded-xl border-l-4 shadow-sm bg-white ${
                            alert.severity === 'high' ? 'border-red-500' : 
                            alert.severity === 'medium' ? 'border-amber-500' : 'border-blue-500'
                        }`}>
                             <div className="flex justify-between">
                                <div className="flex gap-3">
                                    <div className={`mt-1 ${
                                         alert.severity === 'high' ? 'text-red-500' : 
                                         alert.severity === 'medium' ? 'text-amber-500' : 'text-blue-500'
                                    }`}>
                                        <AlertTriangle size={20} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-800">{alert.type === 'disease' ? 'Disease Warning' : 'Weather Alert'}</h4>
                                        <p className="text-slate-600 text-sm mt-1">{alert.message}</p>
                                    </div>
                                </div>
                                <span className="text-xs text-slate-400 whitespace-nowrap">{alert.timestamp}</span>
                             </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <button onClick={() => setActiveTab('fields')} className="p-4 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 rounded-xl text-sm font-semibold transition-colors">
                    + Add Field Log
                </button>
                <button onClick={() => setActiveTab('risk')} className="p-4 bg-slate-50 hover:bg-slate-100 text-slate-700 rounded-xl text-sm font-semibold transition-colors">
                    View Satellite
                </button>
                <button onClick={() => setActiveTab('advisor')} className="col-span-2 p-4 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-xl text-sm font-semibold transition-colors flex items-center justify-center gap-2">
                    <Wind size={16}/> Generate Rotation Plan
                </button>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#f0fdf4] font-sans text-slate-900 flex">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} isMobile={isMobile} />
      
      <main className={`flex-1 min-h-screen transition-all duration-300 ${isMobile ? 'p-4 pb-24' : 'ml-64 p-8'}`}>
        <div className="max-w-6xl mx-auto">
            {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;