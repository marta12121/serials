import { useState, useEffect } from 'react';

export function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    const storedValue = localStorage.getItem(key);

    if (storedValue !== null) {
      return JSON.parse(storedValue);
    }

    return initial;
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  // Синхронізація між вкладками: інша вкладка змінила localStorage → оновлюємо стан.
  // Cleanup тут не потрібен — React сам знімає слухачі подій, коли компонент розмонтовується.
  useEffect(() => {
    window.addEventListener('storage', (e) => {
      setValue(JSON.parse(e.newValue));
    });
  }, []);

  return [value, setValue];
}
