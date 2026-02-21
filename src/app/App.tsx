import { RouterProvider } from 'react-router';
import { router } from './routes';
import "../styles/index.css"; // Ensure styles are imported if needed, though they might be in main.tsx

export default function App() {
  return <RouterProvider router={router} />;
}
