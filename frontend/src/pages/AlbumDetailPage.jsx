import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { ArrowLeft, Calendar, Image, Heart, Download, Share2, Grid, List, Plus, Play, Trash2 } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import { usePhoto } from '../contexts/PhotoContext';
import PhotoModal from '../components/PhotoModal';

const AlbumDetailPage = () => {
  const { albumId } = useParams();
  const { t } = useLanguage();
  const { canUpload } = useAuth();
  const { albums, getAlbumPhotos, deletePhoto } = usePhoto();
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState('grid');
  const [likedPhotos, setLikedPhotos] = useState(new Set());
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(0);
  const [isPhotoModalOpen, setIsPhotoModalOpen] = useState(false);

  const album = albums.find(album => album.id === parseInt(albumId));
  const albumPhotos = getAlbumPhotos(parseInt(albumId));

  const toggleLike = (photoId) => {
    const newLiked = new Set(likedPhotos);
    if (newLiked.has(photoId)) {
      newLiked.delete(photoId);
    } else {
      newLiked.add(photoId);
    }
    setLikedPhotos(newLiked);
  };

  const openPhotoModal = (photo, index) => {
    setSelectedPhoto(photo);
    setSelectedPhotoIndex(index);
    setIsPhotoModalOpen(true);
  };

  const navigatePhoto = (direction) => {
    let newIndex;
    if (direction === 'next') {
      newIndex = selectedPhotoIndex < albumPhotos.length - 1 ? selectedPhotoIndex + 1 : 0;
    } else {
      newIndex = selectedPhotoIndex > 0 ? selectedPhotoIndex - 1 : albumPhotos.length - 1;
    }
    setSelectedPhotoIndex(newIndex);
    setSelectedPhoto(albumPhotos[newIndex]);
  };

  const handleAddPhotos = () => {
    // Redirigir a upload con álbum preseleccionado
    navigate(`/upload?album=${albumId}`);
  };

  const handleDeletePhoto = (photoId) => {
    if (!canUpload()) {
      alert('Solo los administradores pueden eliminar fotos');
      return;
    }
    
    if (confirm('¿Estás seguro de que quieres eliminar esta foto?')) {
      deletePhoto(photoId);
      setIsPhotoModalOpen(false);
    }
  };

  // Componente estilo Instagram - Vista cuadrada
  const InstagramPhotoCard = ({ photo, index }) => (
    <div 
      className="group relative aspect-square cursor-pointer overflow-hidden bg-gray-100"
      onClick={() => openPhotoModal(photo, index)}
    >
      <img
        src={photo.url}
        alt={photo.title}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
      
      {/* Instagram-style overlay */}
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
        <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center space-x-6 text-white font-semibold">
          <div className="flex items-center space-x-2">
            <Heart className={`h-6 w-6 ${likedPhotos.has(photo.id) ? 'fill-current' : ''}`} />
            <span>12</span>
          </div>
          <div className="flex items-center space-x-2">
            <Play className="h-6 w-6" />
            <span>Ver</span>
          </div>
        </div>
      </div>

      {/* Multiple photos indicator */}
      <div className="absolute top-3 right-3">
        <div className="bg-black/50 backdrop-blur-sm rounded-full px-2 py-1 text-white text-xs font-medium">
          {index + 1}/{albumPhotos.length}
        </div>
      </div>
    </div>
  );

  if (!album) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-12">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Álbum no encontrado</h3>
            <Link to="/albums">
              <Button>Volver a Álbumes</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with breadcrumb */}
        <div className="mb-8">
          <Link to="/albums">
            <Button variant="ghost" className="mb-4 hover:bg-blue-50">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Volver a Álbumes
            </Button>
          </Link>
          
          {/* Album Info Card - ARRIBA */}
          <Card className="mb-8 overflow-hidden shadow-xl">
            <div className="relative">
              <img
                src={album.coverPhoto}
                alt={album.name}
                className="w-full h-48 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/30"></div>
              <div className="absolute inset-0 flex items-center">
                <div className="max-w-7xl mx-auto px-6 text-white">
                  <h1 className="text-4xl font-bold mb-2">{album.name}</h1>
                  <p className="text-lg text-gray-200 mb-4">{album.description}</p>
                  <div className="flex items-center space-x-6">
                    <Badge variant="secondary" className="bg-white/20 text-white border-white/30 backdrop-blur-sm">
                      <Image className="mr-1 h-4 w-4" />
                      {albumPhotos.length} fotos
                    </Badge>
                    <div className="flex items-center text-gray-200">
                      <Calendar className="h-4 w-4 mr-2" />
                      Creado el {new Date(album.createdDate).toLocaleDateString()}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Controls */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Fotos del Álbum</h2>
            <div className="flex items-center space-x-4">
              {canUpload() && (
                <Button 
                  className="bg-green-600 hover:bg-green-700"
                  onClick={handleAddPhotos}
                >
                  <Plus className="mr-2 h-4 w-4" />
                  Añadir Fotos
                </Button>
              )}
              <div className="flex space-x-2">
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'outline'}
                  size="icon"
                  onClick={() => setViewMode('grid')}
                >
                  <Grid className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'default' : 'outline'}
                  size="icon"
                  onClick={() => setViewMode('list')}
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Photo Gallery - Estilo Instagram Grid */}
        {albumPhotos.length === 0 ? (
          <div className="text-center py-20">
            <Image className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Este álbum está vacío</h3>
            <p className="text-gray-600 mb-6">Añade algunas fotos para empezar a ver tu colección</p>
            {canUpload() && (
              <Button className="bg-blue-600 hover:bg-blue-700">
                <Plus className="mr-2 h-4 w-4" />
                Añadir Primera Foto
              </Button>
            )}
          </div>
        ) : (
          <>
            {/* Instagram-style grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-1 mb-8">
              {albumPhotos.map((photo, index) => (
                <InstagramPhotoCard key={photo.id} photo={photo} index={index} />
              ))}
            </div>

            {/* Album Actions */}
            <div className="flex justify-center space-x-4">
              <Button 
                className="bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white shadow-lg transform hover:scale-105 transition-all duration-300"
                onClick={() => openPhotoModal(albumPhotos[0], 0)}
              >
                <Play className="mr-2 h-4 w-4" />
                Ver Presentación
              </Button>
              {canUpload() && (
                <Button 
                  className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white shadow-lg transform hover:scale-105 transition-all duration-300"
                  onClick={handleAddPhotos}
                >
                  <Plus className="mr-2 h-4 w-4" />
                  Añadir Más Fotos
                </Button>
              )}
            </div>
          </>
        )}

        {/* Photo Modal con navegación */}
        <PhotoModal
          photo={selectedPhoto}
          isOpen={isPhotoModalOpen}
          onClose={() => setIsPhotoModalOpen(false)}
          onLike={toggleLike}
          isLiked={selectedPhoto ? likedPhotos.has(selectedPhoto.id) : false}
          photos={albumPhotos}
          currentIndex={selectedPhotoIndex}
          onNavigate={navigatePhoto}
          onDelete={handleDeletePhoto}
        />
      </div>
    </div>
  );
};

export default AlbumDetailPage;