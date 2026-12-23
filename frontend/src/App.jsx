import { Route, Routes } from 'react-router';
import AboutPage from './pages/AboutPage.jsx';
import DishPage from './pages/DishPage.jsx';
import FridgePage from './pages/FridgePage.jsx';
import HomePage from './pages/HomePage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import PotPage from './pages/PotPage.jsx';
import RecipesPage from './pages/RecipesPage.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/recipes" element={<RecipesPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/fridge" element={<FridgePage />} />
      <Route path="/pot" element={<PotPage />} />
      <Route path="/dish" element={<DishPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
