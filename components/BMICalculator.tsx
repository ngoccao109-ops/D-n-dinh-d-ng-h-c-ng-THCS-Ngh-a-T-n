import React, { useState } from 'react';
import { Ruler, Weight, Info, AlertTriangle, CheckCircle, AlertCircle } from 'lucide-react';
import { UserStats } from '../types';

const BMICalculator: React.FC = () => {
  const [stats, setStats] = useState<UserStats>({
    age: 13,
    gender: 'male',
    height: 155,
    weight: 45
  });

  const [result, setResult] = useState<{bmi: number; status: string; color: string; advice: string} | null>(null);

  const calculateBMI = () => {
    // Simple BMI calculation
    const heightM = stats.height / 100;
    const bmi = +(stats.weight / (heightM * heightM)).toFixed(1);

    // Basic interpretation for Vietnamese teenagers (Simplified WHO references for demo)
    // Real medical apps use percentile charts (z-scores), but for this school project, we use approximate ranges
    let status = '';
    let color = '';
    let advice = '';

    // Logic specifically tuned for 11-15 year olds approximate ranges
    if (bmi < 16) {
      status = 'Thiếu cân (Gầy)';
      color = 'text-blue-500';
      advice = 'Bạn cần bổ sung thêm năng lượng! Hãy ăn đủ 3 bữa chính và thêm 2-3 bữa phụ (sữa, hạt, trái cây). Tăng cường đạm và tinh bột.';
    } else if (bmi >= 16 && bmi < 23) {
      status = 'Cân đối (Bình thường)';
      color = 'text-green-500';
      advice = 'Tuyệt vời! Bạn đang phát triển tốt. Hãy duy trì chế độ ăn đa dạng, uống đủ nước và tập thể thao 30 phút mỗi ngày.';
    } else if (bmi >= 23 && bmi < 28) {
      status = 'Thừa cân (Hơi mũm mĩm)';
      color = 'text-orange-500';
      advice = 'Chú ý nhé! Hạn chế đồ ngọt, nước có gas và đồ chiên rán. Tăng cường ăn rau xanh và vận động nhiều hơn (đá bóng, cầu lông).';
    } else {
      status = 'Béo phì';
      color = 'text-red-500';
      advice = 'Cần hành động ngay! Hãy gặp giáo viên thể dục hoặc bác sĩ dinh dưỡng để có lộ trình giảm cân an toàn. Tránh xa đồ ăn nhanh!';
    }

    setResult({ bmi, status, color, advice });
  };

  const getStatusIcon = (colorClass: string) => {
    if (colorClass.includes('green')) return <CheckCircle className="w-12 h-12 text-green-500" />;
    if (colorClass.includes('blue')) return <Info className="w-12 h-12 text-blue-500" />;
    if (colorClass.includes('orange')) return <AlertCircle className="w-12 h-12 text-orange-500" />;
    return <AlertTriangle className="w-12 h-12 text-red-500" />;
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
      <div className="bg-white rounded-3xl p-6 md:p-8 shadow-lg">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
          <span className="bg-secondary text-white p-2 rounded-lg"><ActivityIcon /></span>
          Kiểm tra Tăng trưởng (BMI)
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Input Form */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-600 mb-2">Giới tính</label>
              <div className="flex gap-4">
                <button
                  onClick={() => setStats({ ...stats, gender: 'male' })}
                  className={`flex-1 py-3 rounded-xl font-bold transition-all ${
                    stats.gender === 'male' ? 'bg-blue-500 text-white shadow-md' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                  }`}
                >
                  Nam
                </button>
                <button
                  onClick={() => setStats({ ...stats, gender: 'female' })}
                  className={`flex-1 py-3 rounded-xl font-bold transition-all ${
                    stats.gender === 'female' ? 'bg-pink-500 text-white shadow-md' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                  }`}
                >
                  Nữ
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-600 mb-2">Tuổi (11 - 15)</label>
              <input
                type="range"
                min="11"
                max="15"
                step="1"
                value={stats.age}
                onChange={(e) => setStats({ ...stats, age: Number(e.target.value) })}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary"
              />
              <div className="text-center mt-1 font-bold text-primary">{stats.age} tuổi</div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-600 mb-2">Chiều cao (cm)</label>
                <div className="relative">
                  <input
                    type="number"
                    value={stats.height}
                    onChange={(e) => setStats({ ...stats, height: Number(e.target.value) })}
                    className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-primary focus:outline-none"
                  />
                  <Ruler className="absolute left-3 top-3.5 text-gray-400" size={20} />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-600 mb-2">Cân nặng (kg)</label>
                <div className="relative">
                  <input
                    type="number"
                    value={stats.weight}
                    onChange={(e) => setStats({ ...stats, weight: Number(e.target.value) })}
                    className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-primary focus:outline-none"
                  />
                  <Weight className="absolute left-3 top-3.5 text-gray-400" size={20} />
                </div>
              </div>
            </div>

            <button
              onClick={calculateBMI}
              className="w-full bg-primary hover:bg-emerald-600 text-white font-bold py-4 rounded-xl shadow-lg transition-transform active:scale-95 text-lg"
            >
              Xem Kết Quả
            </button>
          </div>

          {/* Result Display */}
          <div className="bg-gray-50 rounded-2xl p-6 flex flex-col items-center justify-center text-center border-2 border-dashed border-gray-200">
            {result ? (
              <div className="animate-fade-in w-full">
                <div className="mb-4 flex justify-center">
                  {getStatusIcon(result.color)}
                </div>
                <h3 className="text-gray-500 font-medium uppercase tracking-wide text-sm mb-1">Chỉ số BMI của bạn</h3>
                <div className="text-5xl font-extrabold text-gray-800 mb-2">{result.bmi}</div>
                <div className={`text-xl font-bold ${result.color} mb-6 px-4 py-1 rounded-full bg-white shadow-sm inline-block`}>
                  {result.status}
                </div>
                
                <div className="bg-white p-4 rounded-xl shadow-sm text-left border-l-4 border-primary">
                  <h4 className="font-bold text-gray-700 mb-2 flex items-center gap-2">
                    <Info size={16} /> Lời khuyên:
                  </h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {result.advice}
                  </p>
                </div>
              </div>
            ) : (
              <div className="text-gray-400 flex flex-col items-center">
                <ActivityIcon size={64} className="mb-4 opacity-20" />
                <p>Nhập thông tin bên trái để xem kết quả sức khỏe của bạn nhé!</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// Helper icon component
const ActivityIcon = ({ size = 24, className = "" }: {size?: number, className?: string}) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
    className={className}
  >
    <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
  </svg>
);

export default BMICalculator;