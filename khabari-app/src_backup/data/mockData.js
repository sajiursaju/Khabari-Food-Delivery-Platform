export const MOCK_USERS = [{
        id: 'u1',
        name: 'Sajid Hasan',
        phone: '01700000001',
        password: '1234',
        role: 'customer',
        address: 'Mirpur-10, Dhaka',
    },
    {
        id: 'u2',
        name: 'Admin Rahim',
        phone: '01800000001',
        password: 'admin123',
        role: 'admin',
        address: 'Uttara, Dhaka',
    },
];

export const MOCK_CATEGORIES = [{
        id: 'cat1',
        name: 'Standard',
        nameBn: 'সাধারণ',
        lunchPrice: 80,
        dinnerPrice: 80,
        description: 'Rice + Dal + Vegetable + Egg',
    },
    {
        id: 'cat2',
        name: 'Premium',
        nameBn: 'প্রিমিয়াম',
        lunchPrice: 120,
        dinnerPrice: 120,
        description: 'Rice + Dal + Vegetable + Fish/Chicken',
    },
    {
        id: 'cat3',
        name: 'Special',
        nameBn: 'স্পেশাল',
        lunchPrice: 150,
        dinnerPrice: 150,
        description: 'Rice + Dal + 2 Items + Meat',
    },
];

export function getTodayDate() {
    const d = new Date();
    return d.toISOString().split('T')[0];
}

export function generateId() {
    return 'id_' + Math.random().toString(36).substr(2, 9) + '_' + Date.now();
}

export const MOCK_MENUS = [{
        id: 'm1',
        categoryId: 'cat1',
        mealType: 'lunch',
        date: getTodayDate(),
        items: 'ভাত, ডাল, আলুভর্তা, ডিম ভাজি',
        itemsEn: 'Rice, Dal, Mashed Potato, Fried Egg',
        available: true,
    },
    {
        id: 'm2',
        categoryId: 'cat2',
        mealType: 'lunch',
        date: getTodayDate(),
        items: 'ভাত, ডাল, সবজি, মাছ ভাজি',
        itemsEn: 'Rice, Dal, Vegetables, Fried Fish',
        available: true,
    },
    {
        id: 'm3',
        categoryId: 'cat3',
        mealType: 'lunch',
        date: getTodayDate(),
        items: 'ভাত, ডাল, সবজি, মুরগির মাংস, সালাদ',
        itemsEn: 'Rice, Dal, Vegetables, Chicken, Salad',
        available: true,
    },
    {
        id: 'm4',
        categoryId: 'cat1',
        mealType: 'dinner',
        date: getTodayDate(),
        items: 'ভাত, ডাল, ডিম তরকারি',
        itemsEn: 'Rice, Dal, Egg Curry',
        available: true,
    },
    {
        id: 'm5',
        categoryId: 'cat2',
        mealType: 'dinner',
        date: getTodayDate(),
        items: 'ভাত, ডাল, সবজি, মাংস',
        itemsEn: 'Rice, Dal, Vegetables, Meat',
        available: true,
    },
    {
        id: 'm6',
        categoryId: 'cat3',
        mealType: 'dinner',
        date: getTodayDate(),
        items: 'ভাত, ডাল, চিকেন রোস্ট, সালাদ, ফিরনি',
        itemsEn: 'Rice, Dal, Chicken Roast, Salad, Firni',
        available: true,
    },
];

export const MOCK_ORDERS = [{
        id: 'ord1',
        userId: 'u1',
        userName: 'Sajid Hasan',
        userPhone: '01700000001',
        categoryId: 'cat2',
        categoryName: 'Premium',
        mealType: 'lunch',
        quantity: 2,
        totalPrice: 240,
        deliveryDate: getTodayDate(),
        deliveryAddress: 'Mirpur-10, Dhaka',
        status: 'confirmed',
        createdAt: new Date().toISOString(),
    },
    {
        id: 'ord2',
        userId: 'u1',
        userName: 'Sajid Hasan',
        userPhone: '01700000001',
        categoryId: 'cat1',
        categoryName: 'Standard',
        mealType: 'dinner',
        quantity: 1,
        totalPrice: 80,
        deliveryDate: getTodayDate(),
        deliveryAddress: 'Mirpur-10, Dhaka',
        status: 'pending',
        createdAt: new Date().toISOString(),
    },
];