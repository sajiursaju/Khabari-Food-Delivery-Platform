import React, { createContext, useContext, useState, useEffect } from 'react';
import { Storage } from '../utils/storage';
import { MOCK_CATEGORIES, MOCK_MENUS, generateId, getTodayDate } from '../data/mockData';

const MenuContext = createContext();

export function MenuProvider({ children }) {
    const [categories, setCategories] = useState([]);
    const [menus, setMenus] = useState([]);

    useEffect(() => {
        (async() => {
            const savedCats = await Storage.get('khabari_categories');
            const savedMenus = await Storage.get('khabari_menus');
            setCategories(savedCats || MOCK_CATEGORIES);
            setMenus(savedMenus || MOCK_MENUS);
        })();
    }, []);

    const saveCategories = (data) => {
        setCategories(data);
        Storage.set('khabari_categories', data);
    };

    const saveMenus = (data) => {
        setMenus(data);
        Storage.set('khabari_menus', data);
    };

    // ── Category CRUD ──────────────────────────────────────
    const addCategory = (cat) => {
        const updated = [...categories, {...cat, id: generateId() }];
        saveCategories(updated);
    };

    const updateCategory = (id, data) => {
        const updated = categories.map((c) =>
            c.id === id ? {...c, ...data } : c
        );
        saveCategories(updated);
    };

    const deleteCategory = (id) => {
        saveCategories(categories.filter((c) => c.id !== id));
        saveMenus(menus.filter((m) => m.categoryId !== id));
    };

    // ── Menu CRUD ──────────────────────────────────────────
    const addMenu = (menu) => {
        const updated = [...menus, {...menu, id: generateId() }];
        saveMenus(updated);
    };

    const updateMenu = (id, data) => {
        const updated = menus.map((m) =>
            m.id === id ? {...m, ...data } : m
        );
        saveMenus(updated);
    };

    const deleteMenu = (id) => {
        saveMenus(menus.filter((m) => m.id !== id));
    };

    // ── Helpers ───────────────────────────────────────────
    const getTodayMenus = (mealType) => {
        const today = getTodayDate();
        return menus.filter(
            (m) => m.date === today && m.mealType === mealType && m.available
        );
    };

    const getCategoryById = (id) =>
        categories.find((c) => c.id === id);

    return ( <
        MenuContext.Provider value = {
            {
                categories,
                menus,
                addCategory,
                updateCategory,
                deleteCategory,
                addMenu,
                updateMenu,
                deleteMenu,
                getTodayMenus,
                getCategoryById,
            }
        } >
        { children } <
        /MenuContext.Provider>
    );
}

export const useMenu = () => useContext(MenuContext);