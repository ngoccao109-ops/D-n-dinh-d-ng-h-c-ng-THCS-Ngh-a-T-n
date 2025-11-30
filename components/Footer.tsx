import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-200 mt-12 py-8">
      <div className="container mx-auto px-4 text-center">
        <p className="text-gray-600 font-semibold">Dự án Thực phẩm bổ dưỡng học đường</p>
        <p className="text-gray-500 text-sm mt-1">Trường THCS Nghĩa Tân</p>
        <div className="flex justify-center gap-4 mt-4 text-sm text-gray-400">
          <span>© 2025 Education Project</span>
          <span>•</span>
          <span>Vì sức khoẻ học sinh Việt Nam</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;