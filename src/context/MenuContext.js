import React, { createContext, useContext, useEffect, useReducer, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'chef_menu_items_v1';

const SEED_ITEMS = [
  { id: '1', name: 'Beef Carpaccio', description: 'Thinly sliced beef, rocket and parmesan', course: 'Starter', price: 90 },
  { id: '2', name: 'Butternut Soup', description: 'Roasted butternut with cream', course: 'Starter', price: 80 },
  { id: '3', name: 'Grilled Kingklip', description: 'Lemon butter and seasonal vegetables', course: 'Main Course', price: 220 },
  { id: '4', name: 'Lamb Shank', description: 'Slow braised with mash', course: 'Main Course', price: 240 },
  { id: '5', name: 'Malva Pudding', description: 'Warm sponge with custard', course: 'Dessert', price: 95 },
];

const reducer = (state, action) => {
  switch (action.type) {
    case 'LOAD':
      return action.items;
    case 'ADD':
      return [...state, action.item];
    case 'UPDATE':
      return state.map((item) => (item.id === action.item.id ? action.item : item));
    case 'DELETE':
      return state.filter((item) => item.id !== action.id);
    default:
      return state;
  }
};

const MenuContext = createContext(null);

export function MenuProvider({ children }) {
  const [items, dispatch] = useReducer(reducer, SEED_ITEMS);
  const [loaded, setLoaded] = useState(false);

  // Load the saved menu once when the app starts.
  useEffect(() => {
    (async () => {
      try {
        const saved = await AsyncStorage.getItem(STORAGE_KEY);
        if (saved) dispatch({ type: 'LOAD', items: JSON.parse(saved) });
      } catch (e) {
        console.warn('Could not load saved menu', e);
      } finally {
        setLoaded(true);
      }
    })();
  }, []);

  // Save every change so the menu is remembered next time.
  useEffect(() => {
    if (loaded) AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(items)).catch(() => {});
  }, [items, loaded]);

  const addItem = (data) =>
    dispatch({ type: 'ADD', item: { ...data, id: Date.now().toString() } });
  const updateItem = (id, data) => dispatch({ type: 'UPDATE', item: { ...data, id } });
  const deleteItem = (id) => dispatch({ type: 'DELETE', id });

  return (
    <MenuContext.Provider value={{ items, addItem, updateItem, deleteItem }}>
      {children}
    </MenuContext.Provider>
  );
}

export const useMenu = () => {
  const context = useContext(MenuContext);
  if (!context) throw new Error('useMenu must be used inside MenuProvider');
  return context;
};
