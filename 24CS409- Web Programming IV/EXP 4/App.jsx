import { Route, Routes } from "react-router-dom";
import { PageShell } from "./components/Layout.jsx";
import {
  AboutPage, CollectionDetailPage, CollectionsPage, ContactPage, CustomDesignPage,
  HomePage, LoginPage, MyDesignsPage, NotFoundPage, RegisterPage
} from "./pages/Pages.jsx";
import { ProtectedRoute } from "./components/ProtectedRoute.jsx";

export default function App() {
  return <PageShell><Routes>
    <Route path="/" element={<HomePage />} />
    <Route path="/collections" element={<CollectionsPage />} />
    <Route path="/collections/:id" element={<CollectionDetailPage />} />
    <Route path="/custom-design" element={<CustomDesignPage />} />
    <Route path="/about" element={<AboutPage />} />
    <Route path="/contact" element={<ContactPage />} />
    <Route path="/login" element={<LoginPage />} />
    <Route path="/register" element={<RegisterPage />} />
    <Route path="/my-designs" element={<ProtectedRoute><MyDesignsPage /></ProtectedRoute>} />
    <Route path="*" element={<NotFoundPage />} />
  </Routes></PageShell>;
}
