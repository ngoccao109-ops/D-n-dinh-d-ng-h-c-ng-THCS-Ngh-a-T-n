import React from 'react';
import { Calendar, Tag } from 'lucide-react';
import { EDUCATION_DATA } from '../constants';

const EducationHub: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto animate-fade-in">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-gray-800 mb-3">Góc Học Tập Dinh Dưỡng</h2>
        <p className="text-gray-600">
          Kế hoạch xây dựng lối sống lành mạnh của trường THCS Nghĩa Tân
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {EDUCATION_DATA.map((card) => (
          <div key={card.id} className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col h-full border border-gray-100 group">
            <div className="relative h-48 overflow-hidden">
              <img 
                src={card.image} 
                alt={card.title} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-primary flex items-center gap-1 shadow-sm">
                <Tag size={12} /> {card.tag}
              </div>
            </div>
            
            <div className="p-6 flex-1 flex flex-col">
              <div className="flex items-center gap-2 text-sm text-gray-400 mb-3">
                <Calendar size={14} />
                <span>{card.dateRange}</span>
              </div>
              
              <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-primary transition-colors">
                {card.title}
              </h3>
              
              <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                {card.summary}
              </p>
              
              <div className="mt-auto space-y-2 border-t pt-4 border-gray-100">
                {card.details.map((detail, idx) => (
                  <div key={idx} className="flex gap-2 text-sm text-gray-700">
                    <span className="text-secondary font-bold">•</span>
                    <span>{detail}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EducationHub;