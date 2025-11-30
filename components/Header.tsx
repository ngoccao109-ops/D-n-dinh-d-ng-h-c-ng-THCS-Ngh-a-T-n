import React from 'react';
import { Menu, X, Apple } from 'lucide-react';
import { TabType } from '../types';

interface HeaderProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
}

const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab }) => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const navItems: { id: TabType; label: string }[] = [
    { id: 'home', label: 'Trang chủ' },
    { id: 'lookup', label: 'Tra cứu bệnh lý' },
    { id: 'bmi', label: 'Kiểm tra BMI' },
    { id: 'calorie', label: 'Tính Calo' },
    { id: 'water', label: 'Uống nước' },
    { id: 'learn', label: 'Góc học tập' },
  ];

  return (
    <header className="bg-primary shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div 
            className="flex items-center space-x-2 text-white font-bold text-xl cursor-pointer"
            onClick={() => setActiveTab('home')}
          >
            <div className="bg-white p-1.5 rounded-full text-primary">
              <Apple size={24} fill="currentColor" />
            </div>
            <span className="hidden sm:block">Dinh Dưỡng Nghĩa Tân</span>
            <span className="sm:hidden">DD Nghĩa Tân</span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === item.id
                    ? 'bg-white text-primary shadow-sm'
                    : 'text-white hover:bg-emerald-600'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white p-2 rounded-md hover:bg-emerald-600"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMenuOpen && (
        <div className="md:hidden bg-emerald-600 border-t border-emerald-500">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setIsMenuOpen(false);
                }}
                className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium ${
                  activeTab === item.id
                    ? 'bg-white text-primary'
                    : 'text-white hover:bg-emerald-500'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;