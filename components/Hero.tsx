import React from 'react';
import { ArrowRight, Search, Activity, Droplets, Calculator } from 'lucide-react';
import { TabType } from '../types';

interface HeroProps {
  onNavigate: (tab: TabType) => void;
}

const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  return (
    <div className="space-y-8 animate-fade-in">
      {/* Logos Section - Partner & Project Logos */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-emerald-100">
        <p className="text-center text-gray-400 text-xs font-bold uppercase tracking-widest mb-4">Đơn vị tổ chức & Đồng hành</p>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
          {/* Logo 1: Heart Food Project Logo */}
          <div className="h-20 w-20 md:h-24 md:w-24 flex items-center justify-center transition-transform hover:scale-105 duration-300">
             {/* Replace src with your actual file: /assets/project-logo.png */}
             <div className="relative w-full h-full flex items-center justify-center bg-red-50 rounded-full border-2 border-red-100 overflow-hidden group">
                <img 
                  src="https://placehold.co/200x200/FF6B6B/FFFFFF?text=Thực+phẩm%0Abổ+dưỡng%0Ahọc+đường" 
                  alt="Logo Dự án Thực phẩm bổ dưỡng học đường" 
                  className="object-cover w-full h-full opacity-90 group-hover:opacity-100 transition-opacity" 
                />
             </div>
          </div>

          {/* Logo 2: C&E Center */}
          <div className="h-20 w-20 md:h-24 md:w-24 flex items-center justify-center transition-transform hover:scale-105 duration-300">
             {/* Replace src with your actual file: /assets/ce-logo.png */}
             <div className="relative w-full h-full flex items-center justify-center bg-emerald-50 rounded-full border-2 border-emerald-100 overflow-hidden group">
                <img 
                  src="https://placehold.co/200x200/10B981/FFFFFF?text=C%26E" 
                  alt="Logo C&E" 
                  className="object-cover w-full h-full opacity-90 group-hover:opacity-100 transition-opacity" 
                />
             </div>
          </div>

          {/* Logo 3: Rikolto */}
          <div className="h-12 md:h-16 flex items-center justify-center transition-transform hover:scale-105 duration-300">
             {/* Replace src with your actual file: /assets/rikolto-logo.png */}
             <div className="px-4 py-2 bg-[#A3E635]/10 rounded-xl border border-[#A3E635]/30 group">
                <img 
                  src="https://placehold.co/300x100/transparent/84CC16?text=rikolto" 
                  alt="Logo Rikolto" 
                  className="h-full max-h-12 object-contain" 
                  style={{ filter: 'brightness(0.9)' }}
                />
             </div>
          </div>
        </div>
      </div>

      {/* Main Hero Banner */}
      <div className="bg-gradient-to-r from-primary to-emerald-400 rounded-3xl p-8 md:p-12 text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10 max-w-3xl">
          <div className="inline-block bg-yellow-400 text-yellow-900 text-xs font-bold px-3 py-1 rounded-full mb-4 shadow-sm">
            DÀNH CHO HỌC SINH THCS NGHĨA TÂN
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold mb-6 leading-tight">
            Dinh Dưỡng Học Đường <br/> <span className="text-yellow-300">Tương Lai Vững Bước!</span>
          </h1>
          
          <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border-l-4 border-yellow-300 mb-8">
            <h3 className="font-bold text-lg mb-2 text-yellow-100 flex items-center gap-2">
              <Activity size={20} />
              Tại sao dinh dưỡng lại quan trọng?
            </h3>
            <p className="text-md md:text-lg opacity-95 leading-relaxed text-justify">
              Ở lứa tuổi 11-15, cơ thể các bạn đang trong giai đoạn "vàng" để phát triển chiều cao và trí não. 
              Một chế độ ăn uống cân bằng không chỉ giúp bạn cao lớn, da dẻ hồng hào mà còn đẩy lùi các vấn đề học đường như 
              <span className="font-bold text-white bg-white/20 px-1 rounded mx-1">cận thị</span>, 
              <span className="font-bold text-white bg-white/20 px-1 rounded mx-1">mệt mỏi</span>, 
              <span className="font-bold text-white bg-white/20 px-1 rounded mx-1">hay quên</span>. 
              Hãy để app giúp bạn trở thành phiên bản khỏe mạnh nhất của chính mình!
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <button
              onClick={() => onNavigate('learn')}
              className="bg-white text-primary font-bold py-3 px-8 rounded-full shadow-lg hover:bg-yellow-50 transition-transform transform hover:scale-105 flex items-center gap-2"
            >
              Khám phá Kiến thức <ArrowRight size={20} />
            </button>
            <button
              onClick={() => onNavigate('bmi')}
              className="bg-emerald-600 text-white border border-emerald-400 font-bold py-3 px-8 rounded-full hover:bg-emerald-500 transition-colors"
            >
              Kiểm tra sức khỏe
            </button>
          </div>
        </div>
        
        {/* Decorative background circles */}
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-white opacity-10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-20 w-40 h-40 bg-yellow-300 opacity-20 rounded-full blur-2xl"></div>
      </div>

      {/* Quick Actions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div 
          onClick={() => onNavigate('bmi')}
          className="bg-white p-6 rounded-2xl shadow-md border-l-8 border-secondary cursor-pointer hover:shadow-xl transition-all hover:-translate-y-1 group"
        >
          <div className="flex items-center gap-4 mb-3">
            <div className="p-3 bg-secondary/10 rounded-xl text-secondary group-hover:bg-secondary group-hover:text-white transition-colors">
              <Activity size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-800">Kiểm tra BMI</h3>
          </div>
          <p className="text-gray-600">Xem chiều cao, cân nặng của bạn đã đạt chuẩn chưa để điều chỉnh kịp thời.</p>
        </div>

        <div 
          onClick={() => onNavigate('lookup')}
          className="bg-white p-6 rounded-2xl shadow-md border-l-8 border-rose-500 cursor-pointer hover:shadow-xl transition-all hover:-translate-y-1 group"
        >
           <div className="flex items-center gap-4 mb-3">
            <div className="p-3 bg-rose-100 rounded-xl text-rose-500 group-hover:bg-rose-500 group-hover:text-white transition-colors">
              <Search size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-800">Tra cứu bệnh lý</h3>
          </div>
          <p className="text-gray-600">Gặp vấn đề về mụn, mắt, trí nhớ? Tìm thực phẩm "thuốc" phù hợp ngay.</p>
        </div>

        <div 
          onClick={() => onNavigate('water')}
          className="bg-white p-6 rounded-2xl shadow-md border-l-8 border-accent cursor-pointer hover:shadow-xl transition-all hover:-translate-y-1 group"
        >
           <div className="flex items-center gap-4 mb-3">
            <div className="p-3 bg-blue-100 rounded-xl text-accent group-hover:bg-accent group-hover:text-white transition-colors">
              <Droplets size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-800">Nhắc uống nước</h3>
          </div>
          <p className="text-gray-600">Theo dõi lượng nước uống hàng ngày và nhận lịch nhắc nhở khoa học.</p>
        </div>

        <div 
          onClick={() => onNavigate('calorie')}
          className="bg-white p-6 rounded-2xl shadow-md border-l-8 border-purple-500 cursor-pointer hover:shadow-xl transition-all hover:-translate-y-1 group"
        >
           <div className="flex items-center gap-4 mb-3">
            <div className="p-3 bg-purple-100 rounded-xl text-purple-500 group-hover:bg-purple-500 group-hover:text-white transition-colors">
              <Calculator size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-800">Tính Calo Bữa Ăn</h3>
          </div>
          <p className="text-gray-600">Ước tính năng lượng nạp vào từ các món ăn để có chế độ ăn hợp lý.</p>
        </div>
      </div>
    </div>
  );
};

export default Hero;