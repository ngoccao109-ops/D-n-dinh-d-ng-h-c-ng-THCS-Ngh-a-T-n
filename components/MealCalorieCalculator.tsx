import React, { useState, useMemo } from 'react';
import { Search, Plus, Minus, Trash2, Flame, Info, RotateCcw } from 'lucide-react';
import { FOOD_DATA } from '../constants';
import { MealItem, FoodItem } from '../types';

const MealCalorieCalculator: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [meal, setMeal] = useState<MealItem[]>([]);

  const categories = useMemo(() => {
    const cats = FOOD_DATA.map(f => f.category);
    return [...new Set(cats)];
  }, []);

  const filteredFood = useMemo(() => {
    return FOOD_DATA.filter(food => 
      food.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  const totalCalories = useMemo(() => {
    return meal.reduce((total, item) => total + (item.calories * item.quantity), 0);
  }, [meal]);

  const addFoodToMeal = (food: FoodItem) => {
    setMeal(currentMeal => {
      const existingItem = currentMeal.find(item => item.id === food.id);
      if (existingItem) {
        return currentMeal.map(item =>
          item.id === food.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...currentMeal, { ...food, quantity: 1 }];
    });
  };

  const updateQuantity = (id: string, newQuantity: number) => {
    setMeal(currentMeal => {
      if (newQuantity <= 0) {
        return currentMeal.filter(item => item.id !== id);
      }
      return currentMeal.map(item =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      );
    });
  };

  const clearMeal = () => {
    if (window.confirm('Bạn có chắc muốn xóa hết các món trong bữa ăn không?')) {
      setMeal([]);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-fade-in">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-800">Ước tính Calo Bữa Ăn</h2>
        <p className="text-gray-600 mt-2">Chọn các món ăn để tính tổng năng lượng nạp vào nhé!</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Left Column: Food Selection */}
        <div className="bg-white rounded-2xl shadow-lg p-6 space-y-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Tìm món ăn..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-full border-2 border-gray-200 focus:border-primary focus:outline-none"
            />
            <Search className="absolute left-3 top-3.5 text-gray-400" size={20} />
          </div>
          
          <div className="max-h-[500px] overflow-y-auto pr-2 space-y-4">
            {searchTerm ? (
                filteredFood.map(food => (
                    <FoodCard key={food.id} food={food} onAdd={addFoodToMeal} />
                ))
            ) : (
                categories.map(category => (
                    <div key={category}>
                        <h3 className="font-bold text-lg text-primary mb-2">{category}</h3>
                        <div className="space-y-2">
                        {FOOD_DATA.filter(f => f.category === category).map(food => (
                            <FoodCard key={food.id} food={food} onAdd={addFoodToMeal} />
                        ))}
                        </div>
                    </div>
                ))
            )}
            </div>
        </div>

        {/* Right Column: Current Meal */}
        <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold text-gray-800">Bữa ăn của bạn</h3>
                <button onClick={clearMeal} className="flex items-center gap-1 text-sm text-gray-400 hover:text-red-500">
                    <RotateCcw size={14} /> Xóa hết
                </button>
            </div>

            <div className="flex-grow space-y-2 overflow-y-auto max-h-[300px] pr-2">
                {meal.length > 0 ? (
                    meal.map(item => (
                        <MealItemCard key={item.id} item={item} onUpdateQuantity={updateQuantity} />
                    ))
                ) : (
                    <div className="h-full flex flex-col items-center justify-center text-gray-400">
                        <Flame size={48} strokeWidth={1} className="opacity-50" />
                        <p className="mt-2">Thêm món ăn từ danh sách bên trái.</p>
                    </div>
                )}
            </div>
            
            <div className="mt-auto pt-4 border-t-2 border-dashed">
                <div className="flex justify-between items-center text-2xl font-bold mb-4">
                    <span className="text-gray-700">Tổng Calo:</span>
                    <span className="text-primary flex items-center gap-2">
                        <Flame size={24} /> {totalCalories.toLocaleString('vi-VN')} kcal
                    </span>
                </div>
                <div className="bg-emerald-50 text-emerald-800 p-4 rounded-xl text-sm border-l-4 border-primary">
                    <h4 className="font-bold mb-1 flex items-center gap-1.5"><Info size={16}/>Mức calo khuyến nghị:</h4>
                    <p>Học sinh THCS (11-15 tuổi) cần khoảng <strong className="font-extrabold">2,200 - 2,500 kcal/ngày</strong> cho nam và <strong className="font-extrabold">2,000 - 2,200 kcal/ngày</strong> cho nữ để phát triển tốt nhất.</p>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

const FoodCard = ({ food, onAdd }: { food: FoodItem; onAdd: (food: FoodItem) => void }) => (
    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl border border-gray-100 hover:border-primary transition-colors">
        <div>
            <p className="font-bold text-gray-800">{food.name}</p>
            <p className="text-xs text-gray-500">{food.serving} ≈ {food.calories} kcal</p>
        </div>
        <button 
            onClick={() => onAdd(food)}
            className="p-2 bg-emerald-100 text-primary rounded-full hover:bg-primary hover:text-white transition-colors"
        >
            <Plus size={16} />
        </button>
    </div>
);

const MealItemCard = ({ item, onUpdateQuantity }: { item: MealItem; onUpdateQuantity: (id: string, q: number) => void}) => (
    <div className="flex items-center justify-between p-3 bg-white rounded-xl border-2 border-gray-100">
        <div>
            <p className="font-bold text-gray-800">{item.name}</p>
            <p className="text-xs text-gray-500">{item.calories} kcal x {item.quantity} = <span className="font-bold">{item.calories * item.quantity} kcal</span></p>
        </div>
        <div className="flex items-center gap-2">
            <button onClick={() => onUpdateQuantity(item.id, item.quantity - 1)} className="w-7 h-7 flex items-center justify-center bg-gray-200 rounded-full text-gray-600 hover:bg-red-500 hover:text-white">
                {item.quantity === 1 ? <Trash2 size={14} /> : <Minus size={14} />}
            </button>
            <span className="font-bold w-5 text-center">{item.quantity}</span>
             <button onClick={() => onUpdateQuantity(item.id, item.quantity + 1)} className="w-7 h-7 flex items-center justify-center bg-gray-200 rounded-full text-gray-600 hover:bg-green-500 hover:text-white">
                <Plus size={14} />
            </button>
        </div>
    </div>
)

export default MealCalorieCalculator;