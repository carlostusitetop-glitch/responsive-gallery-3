import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { ArrowLeft, Calendar, Image, Heart, Download, Share2, Grid, List, Plus, Play } from 'lucide-react';
import { mockAlbums, mockPhotos } from '../mockData';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import PhotoModal from '../components/PhotoModal';

const AlbumDetailPage = () => {
  const { albumId } = useParams();
  const { t } = useLanguage();
  const { canUpload } = useAuth();
  const [viewMode, setViewMode] = useState('grid');
  const [likedPhotos, setLikedPhotos] = useState(new Set());
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(0);
  const [isPhotoModalOpen, setIsPhotoModalOpen] = useState(false);

  const album = mockAlbums.find(album => album.id === parseInt(albumId));
  // Para el demo, vamos a mostrar algunas fotos del álbum
  const albumPhotos = mockPhotos.slice(0, 6); // Simular fotos del álbum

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

  const PhotoCard = ({ photo, index }) => (
    <Card className="group overflow-hidden hover:shadow-2xl transition-all duration-500 border-0 shadow-lg cursor-pointer transform hover:scale-[1.03] hover:-translate-y-1 bg-white">
      <div 
        className="relative overflow-hidden" 
        onClick={() => openPhotoModal(photo, index)}
        style={{ cursor: 'pointer' }}
      >
        <img
          src={photo.url}
          alt={photo.title}
          className="w-full h-72 object-cover transition-transform duration-700 group-hover:scale-110 brightness-100 group-hover:brightness-110"
        />
        
        {/* Modern gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
        
        {/* Action buttons with modern design */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
          <div className="flex space-x-3 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
            <Button
              size="icon"
              variant="secondary"
              onClick={(e) => {
                e.stopPropagation();
                toggleLike(photo.id);
              }}
              className="bg-white/95 hover:bg-white shadow-xl backdrop-blur-sm transform hover:scale-110 transition-all duration-300 rounded-full"
            >
              <Heart className={`h-5 w-5 ${likedPhotos.has(photo.id) ? 'text-red-500 fill-current' : 'text-gray-600'}`} />
            </Button>
            <Button size="icon" variant="secondary" className="bg-white/95 hover:bg-white shadow-xl backdrop-blur-sm transform hover:scale-110 transition-all duration-300 rounded-full">
              <Download className="h-5 w-5 text-gray-600" />
            </Button>
            <Button size="icon" variant="secondary" className="bg-white/95 hover:bg-white shadow-xl backdrop-blur-sm transform hover:scale-110 transition-all duration-300 rounded-full">
              <Share2 className="h-5 w-5 text-gray-600" />
            </Button>
          </div>
        </div>

        {/* Photo number indicator */}
        <div className="absolute top-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="bg-black/60 text-white text-xs px-2 py-1 rounded-full backdrop-blur-sm">
            {index + 1}
          </div>
        </div>
      </div>
      
      <CardContent className="p-4 bg-gradient-to-br from-white to-gray-50/50">
        <h3 className="font-bold text-gray-900 mb-2 text-sm leading-tight">{photo.title}</h3>
        <div className="flex items-center justify-between">
          <Badge 
            variant="secondary" 
            className="bg-gradient-to-r from-blue-100 to-blue-50 text-blue-800 border-blue-200 font-semibold text-xs px-2 py-1"
          >
            {t(photo.category)}
          </Badge>
          <div className="flex items-center text-xs text-gray-500 font-medium">
            <Calendar className="h-3 w-3 mr-1" />
            {new Date(photo.dateUploaded).toLocaleDateString()}
          </div>
        </div>
      </CardContent>
    </Card>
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
                <Button className="bg-green-600 hover:bg-green-700">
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

        {/* Photo Gallery - FOTOS ARRIBA */}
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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {albumPhotos.map((photo, index) => (
              <PhotoCard key={photo.id} photo={photo} index={index} />
            ))}
          </div>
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
        />
      </div>
    </div>
  );
};

export default AlbumDetailPage;