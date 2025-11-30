import React, { useState } from 'react';
import { Droplets, GlassWater, Plus, RotateCcw, Clock, Trophy } from 'lucide-react';

const WaterTracker: React.FC = () => {
  const [weight, setWeight] = useState<number>(45);
  const [activityLevel, setActivityLevel] = useState<'low' | 'high'>('low');
  const [currentIntake, setCurrentIntake] = useState<number>(0);
  const [history, setHistory] = useState<{ time: string; amount: number }[]>([]);

  // Formula: approx 40ml per kg for active teens, 30-35ml for less active
  const dailyTarget = Math.round(weight * (activityLevel === 'high' ? 45 : 35));
  
  // Calculate Progress
  const percentage = Math.min(Math.round((currentIntake / dailyTarget) * 100), 100);
  const remaining = Math.max(dailyTarget - currentIntake, 0);

  const addWater = (amount: number) => {
    const now = new Date();
    const timeString = `${now.getHours()}:${now.getMinutes().toString().padStart(2, '0')}`;
    
    setCurrentIntake(prev => prev + amount);
    setHistory(prev => [{ time: timeString, amount }, ...prev]);
  };

  const resetDay = () => {
    if (window.confirm('Bạn có chắc muốn làm mới ngày hôm nay không?')) {
      setCurrentIntake(0);
      setHistory([]);
    }
  };

  const schedule = [
    { time: '06:30', event: 'Sau khi thức dậy', note: 'Kích hoạt cơ thể' },
    { time: '09:00', event: 'Giờ ra chơi', note: 'Bổ sung năng lượng' },
    { time: '11:30', event: 'Trước bữa trưa', note: 'Hỗ trợ tiêu hóa' },
    { time: '14:30', event: 'Giữa giờ chiều', note: 'Tăng sự tập trung' },
    { time: '17:00', event: 'Sau khi tan học', note: 'Bù nước sau vận động' },
    { time: '20:00', event: 'Buổi tối', note: 'Uống ít để ngủ ngon' },
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-fade-in">
      {/* Header Section */}
      <div className="bg-white rounded-3xl p-6 md:p-8 shadow-lg border-t-8 border-accent">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
          <span className="bg-accent text-white p-2 rounded-lg"><Droplets size={24}/></span>
          Theo Dõi Uống Nước
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Settings Column */}
          <div className="space-y-6">
            <div className="bg-blue-50 p-4 rounded-2xl">
              <label className="block text-sm font-semibold text-gray-600 mb-2">Cập nhật cân nặng (kg)</label>
              <div className="flex items-center gap-4">
                <input
                  type="range"
                  min="30"
                  max="100"
                  value={weight}
                  onChange={(e) => setWeight(Number(e.target.value))}
                  className="flex-grow h-2 bg-blue-200 rounded-lg appearance-none cursor-pointer accent-accent"
                />
                <span className="bg-white px-3 py-1 rounded-lg font-bold text-accent shadow-sm w-16 text-center">{weight}</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-600 mb-2">Mức độ vận động hôm nay</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setActivityLevel('low')}
                  className={`py-2 px-3 rounded-xl border-2 transition-all text-sm ${
                    activityLevel === 'low' 
                      ? 'border-accent bg-blue-100 text-accent font-bold' 
                      : 'border-gray-100 text-gray-500 hover:bg-gray-50'
                  }`}
                >
                  Bình thường
                </button>
                <button
                  onClick={() => setActivityLevel('high')}
                  className={`py-2 px-3 rounded-xl border-2 transition-all text-sm ${
                    activityLevel === 'high' 
                      ? 'border-accent bg-blue-100 text-accent font-bold' 
                      : 'border-gray-100 text-gray-500 hover:bg-gray-50'
                  }`}
                >
                  Năng động
                </button>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-100">
               <h3 className="font-bold text-gray-700 mb-3">Ghi chép nhanh:</h3>
               <div className="grid grid-cols-3 gap-3">
                 <button onClick={() => addWater(200)} className="flex flex-col items-center justify-center p-3 rounded-xl bg-white border-2 border-blue-100 hover:border-accent hover:bg-blue-50 transition-all group">
                    <div className="mb-1 text-accent group-hover:scale-110 transition-transform"><GlassWater size={20} /></div>
                    <span className="text-xs font-bold text-gray-600">Ly nhỏ</span>
                    <span className="text-[10px] text-gray-400">200ml</span>
                 </button>
                 <button onClick={() => addWater(300)} className="flex flex-col items-center justify-center p-3 rounded-xl bg-white border-2 border-blue-100 hover:border-accent hover:bg-blue-50 transition-all group">
                    <div className="mb-1 text-accent group-hover:scale-110 transition-transform"><GlassWater size={28} /></div>
                    <span className="text-xs font-bold text-gray-600">Cốc lớn</span>
                    <span className="text-[10px] text-gray-400">300ml</span>
                 </button>
                 <button onClick={() => addWater(500)} className="flex flex-col items-center justify-center p-3 rounded-xl bg-white border-2 border-blue-100 hover:border-accent hover:bg-blue-50 transition-all group">
                    <div className="mb-1 text-accent group-hover:scale-110 transition-transform"><Droplets size={24} /></div>
                    <span className="text-xs font-bold text-gray-600">Chai nước</span>
                    <span className="text-[10px] text-gray-400">500ml</span>
                 </button>
               </div>
            </div>
          </div>

          {/* Visualization Column */}
          <div className="flex flex-col justify-between">
            {/* Progress Circle & Stats */}
            <div className="bg-gradient-to-br from-blue-500 to-cyan-400 rounded-3xl p-6 text-white relative overflow-hidden shadow-inner">
              <div className="relative z-10 flex flex-col items-center text-center">
                <span className="text-blue-100 text-sm font-medium mb-1">Mục tiêu hôm nay</span>
                <div className="text-5xl font-extrabold mb-2">{dailyTarget}<span className="text-2xl">ml</span></div>
                
                <div className="w-full bg-black/20 h-4 rounded-full overflow-hidden mb-2">
                  <div 
                    className="h-full bg-white transition-all duration-1000 ease-out"
                    style={{ width: `${percentage}%` }}
                  ></div>
                </div>
                
                <div className="flex justify-between w-full text-sm font-medium opacity-90">
                  <span>Đã uống: {currentIntake}ml</span>
                  <span>{percentage}%</span>
                </div>
              </div>
              
              {/* Decorative bubbles */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -mr-10 -mt-10 blur-xl"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-cyan-300 opacity-20 rounded-full -ml-8 -mb-8 blur-lg"></div>
            </div>

            {/* Status Message */}
            <div className="mt-6 flex-grow flex items-center justify-center">
              {percentage >= 100 ? (
                <div className="text-center animate-bounce">
                  <div className="inline-block p-3 bg-yellow-100 rounded-full text-yellow-600 mb-2">
                    <Trophy size={32} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800">Tuyệt vời!</h3>
                  <p className="text-gray-600">Bạn đã hoàn thành mục tiêu hôm nay.</p>
                </div>
              ) : (
                <div className="text-center space-y-2">
                  <p className="text-gray-500">Còn thiếu <span className="font-bold text-accent text-xl">{remaining}ml</span> nữa.</p>
                  <p className="text-sm text-gray-400 italic">"Nước là nhiên liệu cho trí não!"</p>
                </div>
              )}
            </div>

             {/* Reset Button */}
             <button 
                onClick={resetDay}
                className="mt-4 flex items-center justify-center gap-2 text-gray-400 hover:text-red-500 transition-colors text-sm py-2"
              >
                <RotateCcw size={16} /> Làm mới ngày
              </button>
          </div>
        </div>
      </div>

      {/* Bottom Section: Schedule & History */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Recommended Schedule */}
        <div className="bg-white rounded-3xl p-6 shadow-md">
          <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Clock className="text-secondary" size={20} /> Lịch nhắc uống nước
          </h3>
          <div className="space-y-4">
            {schedule.map((item, index) => (
              <div key={index} className="flex items-start gap-3 relative pb-4 last:pb-0">
                {index !== schedule.length - 1 && (
                  <div className="absolute left-[9px] top-8 bottom-0 w-[2px] bg-gray-100"></div>
                )}
                <div className="w-5 h-5 rounded-full bg-blue-100 border-2 border-accent flex-shrink-0 mt-1"></div>
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="font-bold text-gray-800">{item.time}</span>
                    <span className="text-sm font-medium text-secondary">{item.event}</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-0.5">{item.note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* History Log */}
        <div className="bg-white rounded-3xl p-6 shadow-md flex flex-col h-full">
          <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
            <GlassWater className="text-blue-500" size={20} /> Lịch sử hôm nay
          </h3>
          
          <div className="flex-grow overflow-y-auto max-h-[300px] pr-2 space-y-2">
            {history.length > 0 ? (
              history.map((log, idx) => (
                <div key={idx} className="flex justify-between items-center p-3 bg-gray-50 rounded-xl border border-gray-100">
                  <span className="text-gray-500 font-medium text-sm">{log.time}</span>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-accent">+{log.amount}ml</span>
                    <GlassWater size={16} className="text-blue-300" />
                  </div>
                </div>
              ))
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-gray-400 opacity-60">
                <GlassWater size={48} strokeWidth={1} />
                <p className="mt-2 text-sm">Chưa có dữ liệu hôm nay</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default WaterTracker;