import { RouterProvider } from 'react-router';
import { router } from './routes';
import { useState, useEffect } from 'react';

export default function App() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;
  return <RouterProvider router={router} />;
}
