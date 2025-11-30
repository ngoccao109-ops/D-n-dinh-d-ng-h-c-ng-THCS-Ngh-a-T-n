import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './components/Hero';
import BMICalculator from './components/BMICalculator';
import WaterTracker from './components/WaterTracker';
import SymptomGuide from './components/SymptomGuide';
import EducationHub from './components/EducationHub';
import MealCalorieCalculator from './components/MealCalorieCalculator';
import { TabType } from './types';

function App() {
  const [activeTab, setActiveTab] = useState<TabType>('home');

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <Hero onNavigate={setActiveTab} />;
      case 'lookup':
        return <SymptomGuide />;
      case 'bmi':
        return <BMICalculator />;
      case 'water':
        return <WaterTracker />;
      case 'learn':
        return <EducationHub />;
      case 'calorie':
        return <MealCalorieCalculator />;
      default:
        return <Hero onNavigate={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F0FDF4] font-sans">
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-grow container mx-auto px-4 py-8">
        {renderContent()}
      </main>

      <Footer />
    </div>
  );
}

export default App;