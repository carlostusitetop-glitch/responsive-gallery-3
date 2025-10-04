import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "./components/ui/toaster";
import { LanguageProvider } from "./contexts/LanguageContext";
import { AuthProvider } from "./contexts/AuthContext";
import { PhotoProvider } from "./contexts/PhotoContext";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import GalleryPage from "./pages/GalleryPage";
import CategoryDetailPage from "./pages/CategoryDetailPage";
import AlbumsPage from "./pages/AlbumsPage";
import AlbumDetailPage from "./pages/AlbumDetailPage";
import UploadPage from "./pages/UploadPage";

function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <PhotoProvider>
          <div className="App min-h-screen flex flex-col bg-gray-50">
            <BrowserRouter>
              <Header />
              <main className="flex-1">
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/gallery" element={<GalleryPage />} />
                  <Route path="/category/:categoryKey" element={<CategoryDetailPage />} />
                  <Route path="/albums" element={<AlbumsPage />} />
                  <Route path="/album/:albumId" element={<AlbumDetailPage />} />
                  <Route path="/upload" element={<UploadPage />} />
                </Routes>
              </main>
              <Footer />
              <Toaster />
            </BrowserRouter>
          </div>
        </PhotoProvider>
      </AuthProvider>
    </LanguageProvider>
  );
}

export default App;