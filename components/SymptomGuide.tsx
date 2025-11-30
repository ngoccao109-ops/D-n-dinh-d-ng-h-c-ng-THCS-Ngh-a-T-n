import React, { useState } from 'react';
import { Search, ChevronDown, ChevronUp, Check, XCircle, Lightbulb } from 'lucide-react';
import { SYMPTOMS } from '../constants';
import * as Icons from 'lucide-react';

const SymptomGuide: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filteredSymptoms = SYMPTOMS.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  // Helper to render dynamic icon
  const renderIcon = (iconName: string) => {
    const IconComponent = (Icons as any)[iconName];
    return IconComponent ? <IconComponent size={24} /> : <Icons.Activity size={24} />;
  };

  return (
    <div className="max-w-5xl mx-auto animate-fade-in">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Tra Cứu "Bác Sĩ" Dinh Dưỡng</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Cơ thể bạn đang muốn nói điều gì? Chọn dấu hiệu bên dưới để xem lời khuyên dinh dưỡng phù hợp nhé.
        </p>
      </div>

      {/* Search Bar */}
      <div className="relative max-w-xl mx-auto mb-8">
        <input
          type="text"
          placeholder="Tìm vấn đề: Mụn, mỏi mắt, cao lớn..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-12 pr-4 py-4 rounded-full border-2 border-emerald-100 shadow-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-emerald-100 text-lg transition-all"
        />
        <Search className="absolute left-4 top-4.5 text-gray-400" size={24} />
      </div>

      {/* Grid */}
      <div className="grid gap-4">
        {filteredSymptoms.length > 0 ? (
          filteredSymptoms.map((symptom) => (
            <div 
              key={symptom.id} 
              className={`bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden transition-all duration-300 ${expandedId === symptom.id ? 'ring-2 ring-primary shadow-lg' : 'hover:shadow-md'}`}
            >
              <div 
                onClick={() => toggleExpand(symptom.id)}
                className="p-5 flex items-center justify-between cursor-pointer"
              >
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-xl ${expandedId === symptom.id ? 'bg-primary text-white' : 'bg-emerald-50 text-primary'}`}>
                    {renderIcon(symptom.icon)}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-800">{symptom.name}</h3>
                    <p className="text-sm text-gray-500">{symptom.description}</p>
                  </div>
                </div>
                <div className="text-gray-400">
                  {expandedId === symptom.id ? <ChevronUp /> : <ChevronDown />}
                </div>
              </div>

              {/* Detailed Content */}
              {expandedId === symptom.id && (
                <div className="px-5 pb-6 border-t border-gray-100 bg-gray-50/50">
                  <div className="grid md:grid-cols-3 gap-6 mt-4">
                    {/* Good Food */}
                    <div className="bg-white p-4 rounded-xl border border-green-100 shadow-sm">
                      <h4 className="font-bold text-green-600 mb-3 flex items-center gap-2">
                        <Check size={18} /> Nên ăn
                      </h4>
                      <ul className="space-y-2">
                        {symptom.foodsToEat.map((food, idx) => (
                          <li key={idx} className="text-sm text-gray-700 flex items-start gap-2">
                            <span className="w-1.5 h-1.5 bg-green-400 rounded-full mt-1.5 flex-shrink-0"></span>
                            {food}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Bad Food */}
                    <div className="bg-white p-4 rounded-xl border border-red-100 shadow-sm">
                      <h4 className="font-bold text-red-500 mb-3 flex items-center gap-2">
                        <XCircle size={18} /> Hạn chế
                      </h4>
                      <ul className="space-y-2">
                        {symptom.foodsToAvoid.map((food, idx) => (
                          <li key={idx} className="text-sm text-gray-700 flex items-start gap-2">
                             <span className="w-1.5 h-1.5 bg-red-400 rounded-full mt-1.5 flex-shrink-0"></span>
                            {food}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Tips */}
                    <div className="bg-white p-4 rounded-xl border border-yellow-100 shadow-sm">
                      <h4 className="font-bold text-yellow-600 mb-3 flex items-center gap-2">
                        <Lightbulb size={18} /> Mẹo hay
                      </h4>
                      <ul className="space-y-2">
                        {symptom.tips.map((tip, idx) => (
                          <li key={idx} className="text-sm text-gray-700 flex items-start gap-2">
                             <span className="w-1.5 h-1.5 bg-yellow-400 rounded-full mt-1.5 flex-shrink-0"></span>
                            {tip}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="text-center py-10 text-gray-500">
            Không tìm thấy kết quả nào. Hãy thử từ khóa khác nhé!
          </div>
        )}
      </div>
    </div>
  );
};

export default SymptomGuide;