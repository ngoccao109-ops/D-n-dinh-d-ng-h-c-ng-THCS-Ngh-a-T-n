import { Symptom, EducationCard, FoodItem } from './types';

export const SYMPTOMS: Symptom[] = [
  {
    id: 'eye',
    name: 'Cận thị & Mỏi mắt',
    description: 'Dành cho các bạn hay dùng máy tính, điện thoại nhiều.',
    icon: 'Eye',
    foodsToEat: ['Cà rốt (Vitamin A)', 'Trứng gà', 'Cá hồi (Omega-3)', 'Rau xanh đậm', 'Quả việt quất'],
    foodsToAvoid: ['Đồ ăn quá ngọt', 'Nước ngọt có gas'],
    tips: ['Quy tắc 20-20-20: Cứ 20 phút nhìn xa 20 feet (6m) trong 20 giây.', 'Ngồi học đúng tư thế, đủ ánh sáng.']
  },
  {
    id: 'brain',
    name: 'Hay quên & Mùa thi',
    description: 'Tăng cường trí nhớ, giảm căng thẳng khi ôn thi.',
    icon: 'Brain',
    foodsToEat: ['Các loại hạt (Óc chó, hạnh nhân)', 'Cá béo (Omega-3)', 'Trứng (Choline)', 'Quả bơ', 'Socola đen'],
    foodsToAvoid: ['Đồ ăn nhanh nhiều dầu mỡ', 'Thức ăn chứa quá nhiều đường tinh luyện'],
    tips: ['Không bỏ bữa sáng.', 'Ngủ đủ 8 tiếng mỗi ngày.', 'Vận động nhẹ nhàng giữa giờ học.']
  },
  {
    id: 'skin',
    name: 'Mụn & Da dẻ',
    description: 'Vấn đề dậy thì, da dầu, mụn trứng cá.',
    icon: 'Smile',
    foodsToEat: ['Uống nhiều nước', 'Trà xanh', 'Sữa chua', 'Thực phẩm giàu Kẽm (Hàu, hạt bí)', 'Trái cây Vitamin C'],
    foodsToAvoid: ['Sữa bò (nếu bị mụn nặng)', 'Đồ cay nóng', 'Đồ chiên rán', 'Đường ngọt'],
    tips: ['Rửa mặt đúng cách 2 lần/ngày.', 'Không tự ý nặn mụn.', 'Thay vỏ gối thường xuyên.']
  },
  {
    id: 'growth',
    name: 'Tăng chiều cao',
    description: 'Giai đoạn vàng 11-15 tuổi để phát triển chiều cao.',
    icon: 'ArrowUpCircle',
    foodsToEat: ['Sữa và chế phẩm từ sữa', 'Tôm, cua, cá nhỏ (nguyên xương)', 'Rau cải bó xôi', 'Đậu phụ'],
    foodsToAvoid: ['Nước ngọt có gas (làm giảm hấp thu canxi)', 'Ăn quá mặn'],
    tips: ['Ngủ trước 22h đêm (Hormone tăng trưởng tiết ra nhiều nhất lúc 23h-1h).', 'Tập bóng rổ, bơi lội, nhảy dây.']
  },
  {
    id: 'smell',
    name: 'Mùi cơ thể',
    description: 'Kiểm soát mùi hôi khi vận động nhiều.',
    icon: 'Wind',
    foodsToEat: ['Trà xanh', 'Rau mùi tây', 'Cam, chanh', 'Sữa chua'],
    foodsToAvoid: ['Tỏi, hành', 'Thịt đỏ quá nhiều', 'Gia vị nặng mùi'],
    tips: ['Vệ sinh cá nhân sạch sẽ.', 'Mặc quần áo thoáng mát thấm hút mồ hôi.']
  }
];

export const EDUCATION_DATA: EducationCard[] = [
  {
    id: 'theme1',
    title: 'Góc Dinh Dưỡng: Bạn là ai?',
    dateRange: '24/10 - 31/10',
    image: 'https://picsum.photos/seed/nutrition1/400/250',
    summary: 'Tìm hiểu về tầm quan trọng của dinh dưỡng ở tuổi dậy thì.',
    details: [
      '5 Lợi ích vàng: Phát triển chiều cao, Trí não minh mẫn, Da khỏe mạnh, Tăng sức đề kháng, Năng lượng dồi dào.',
      'Thử thách: Soi gương và cam kết "Hôm nay tôi sẽ ăn rau!"',
      'Đọc sách: "Khám phá về dinh dưỡng và sức khoẻ của em".'
    ],
    tag: 'Khởi động'
  },
  {
    id: 'theme2',
    title: 'Thám hiểm Tháp Dinh Dưỡng',
    dateRange: '03/11 - 16/11',
    image: 'https://picsum.photos/seed/pyramid/400/250',
    summary: 'Hiểu đúng về các nhóm thực phẩm cần thiết.',
    details: [
      'Trò chơi "Xếp tháp thông minh": Phân loại Đạm, Béo, Đường, Vitamin.',
      'Nguyên tắc: Ăn nhiều rau củ, vừa đủ đạm, hạn chế đường muối.',
      'Cân bằng các nhóm chất trong một bữa ăn học đường.'
    ],
    tag: 'Kiến thức'
  },
  {
    id: 'theme3',
    title: 'Giải mã Nhãn Thực Phẩm',
    dateRange: '17/11 - 28/11',
    image: 'https://picsum.photos/seed/label/400/250',
    summary: 'Sự thật kinh hoàng về Calo trong đồ ăn vặt!',
    details: [
      '3 bước đọc nhãn: Kiểm tra Calo -> Soi đường/muối -> Check hạn sử dụng.',
      'Cảnh báo: Tác hại của đồ ăn nhanh, nước ngọt.',
      'Kính lúp soi các thành phần "ẩn mình" có hại.'
    ],
    tag: 'Kỹ năng sống'
  },
  {
    id: 'theme4',
    title: 'Ăn Xanh Sống Khoẻ - Mùa Thi',
    dateRange: '01/12 - 14/12',
    image: 'https://picsum.photos/seed/exam/400/250',
    summary: 'Top 5 siêu thực phẩm cho mùa thi cử.',
    details: [
      'Thực phẩm bổ não: Cá béo, Trứng, Các loại hạt, Rau xanh đậm, Quả mọng.',
      'Không bỏ bữa sáng: Chìa khóa cho sự tập trung.',
      'Vận động nhẹ: Nhảy, tạ nhỏ, vợt cầu lông để giải tỏa căng thẳng.'
    ],
    tag: 'Mùa thi'
  },
  {
    id: 'theme5',
    title: 'Nước là Sự sống',
    dateRange: '15/12 - 30/12',
    image: 'https://picsum.photos/seed/water/400/250',
    summary: 'Vai trò của nước (chiếm 70% cơ thể).',
    details: [
      'Dấu hiệu thiếu nước: Mệt mỏi, da khô, nước tiểu vàng đậm.',
      'Quy tắc uống nước: Uống từng ngụm nhỏ, uống ngay cả khi không khát.',
      'Rửa tay đúng cách: 6 bước rửa tay theo Bộ Y tế.'
    ],
    tag: 'Vệ sinh'
  }
];

export const FOOD_DATA: FoodItem[] = [
  // Cơm & Tinh bột
  { id: 'f1', name: 'Cơm trắng', serving: '1 bát (100g)', calories: 130, category: 'Cơm & Tinh bột' },
  { id: 'f2', name: 'Xôi', serving: '1 bát (100g)', calories: 350, category: 'Cơm & Tinh bột' },
  { id: 'f3', name: 'Bánh mì', serving: '1 ổ', calories: 250, category: 'Cơm & Tinh bột' },
  { id: 'f4', name: 'Phở bò', serving: '1 bát', calories: 450, category: 'Cơm & Tinh bột' },
  { id: 'f5', name: 'Bún chả', serving: '1 suất', calories: 500, category: 'Cơm & Tinh bột' },
  { id: 'f6', name: 'Khoai lang luộc', serving: '1 củ (100g)', calories: 86, category: 'Cơm & Tinh bột' },

  // Món mặn & Đạm
  { id: 'm1', name: 'Thịt lợn rang', serving: '100g', calories: 290, category: 'Món mặn & Đạm' },
  { id: 'm2', name: 'Gà rang gừng', serving: '100g', calories: 220, category: 'Món mặn & Đạm' },
  { id: 'm3', name: 'Cá rô phi rán', serving: '1 con vừa', calories: 350, category: 'Món mặn & Đạm' },
  { id: 'm4', name: 'Trứng rán', serving: '1 quả', calories: 90, category: 'Món mặn & Đạm' },
  { id: 'm5', name: 'Trứng luộc', serving: '1 quả', calories: 78, category: 'Món mặn & Đạm' },
  { id: 'm6', name: 'Đậu phụ rán', serving: '1 bìa', calories: 150, category: 'Món mặn & Đạm' },
  { id: 'm7', name: 'Tôm rang', serving: '100g', calories: 180, category: 'Món mặn & Đạm' },

  // Rau & Canh
  { id: 'v1', name: 'Rau muống luộc', serving: '1 đĩa', calories: 40, category: 'Rau & Canh' },
  { id: 'v2', name: 'Rau cải xào', serving: '1 đĩa', calories: 80, category: 'Rau & Canh' },
  { id: 'v3', name: 'Canh bí đao', serving: '1 bát', calories: 30, category: 'Rau & Canh' },
  { id: 'v4', name: 'Canh cua rau đay', serving: '1 bát', calories: 100, category: 'Rau & Canh' },
  { id: 'v5', name: 'Su su luộc', serving: '1 đĩa', calories: 35, category: 'Rau & Canh' },

  // Trái cây
  { id: 't1', name: 'Chuối', serving: '1 quả', calories: 105, category: 'Trái cây' },
  { id: 't2', name: 'Táo', serving: '1 quả', calories: 95, category: 'Trái cây' },
  { id: 't3', name: 'Dưa hấu', serving: '1 miếng (100g)', calories: 30, category: 'Trái cây' },
  { id: 't4', name: 'Ổi', serving: '1 quả', calories: 68, category: 'Trái cây' },

  // Đồ uống & Khác
  { id: 'd1', name: 'Sữa tươi (không đường)', serving: '1 hộp (180ml)', calories: 110, category: 'Đồ uống & Khác' },
  { id: 'd2', name: 'Sữa đậu nành', serving: '1 cốc (200ml)', calories: 80, category: 'Đồ uống & Khác' },
  { id: 'd3', name: 'Trà sữa trân châu', serving: '1 cốc (size M)', calories: 350, category: 'Đồ uống & Khác' },
  { id: 'd4', name: 'Nước ngọt có gas', serving: '1 lon (330ml)', calories: 140, category: 'Đồ uống & Khác' },
];