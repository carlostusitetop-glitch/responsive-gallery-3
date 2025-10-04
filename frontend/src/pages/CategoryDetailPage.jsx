import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { ArrowLeft, Search, Grid, List, Heart, Download, Share2, Calendar, FolderOpen } from 'lucide-react';
import { mockPhotos, mockCategories } from '../mockData';
import { useLanguage } from '../contexts/LanguageContext';
import PhotoModal from '../components/PhotoModal';

const CategoryDetailPage = () => {
  const { categoryKey } = useParams();
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSubcategory, setSelectedSubcategory] = useState('all');
  const [viewMode, setViewMode] = useState('grid');
  const [likedPhotos, setLikedPhotos] = useState(new Set());
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(null);
  const [isPhotoModalOpen, setIsPhotoModalOpen] = useState(false);

  const category = mockCategories.find(cat => cat.key === categoryKey);
  const categoryPhotos = mockPhotos.filter(photo => photo.category === categoryKey);

  const filteredPhotos = categoryPhotos.filter(photo => {
    const matchesSearch = photo.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         photo.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesSubcategory = selectedSubcategory === 'all' || photo.subcategory === selectedSubcategory;
    return matchesSearch && matchesSubcategory;
  });

  const toggleLike = (photoId) => {
    const newLiked = new Set(likedPhotos);
    if (newLiked.has(photoId)) {
      newLiked.delete(photoId);
    } else {
      newLiked.add(photoId);
    }
    setLikedPhotos(newLiked);
  };

  const openPhotoModal = (photo) => {
    const photoIndex = filteredPhotos.findIndex(p => p.id === photo.id);
    setSelectedPhoto(photo);
    setSelectedPhotoIndex(photoIndex);
    setIsPhotoModalOpen(true);
  };

  const navigatePhoto = (direction) => {
    if (!selectedPhotoIndex === null) return;
    
    let newIndex;
    if (direction === 'next') {
      newIndex = selectedPhotoIndex < filteredPhotos.length - 1 ? selectedPhotoIndex + 1 : 0;
    } else {
      newIndex = selectedPhotoIndex > 0 ? selectedPhotoIndex - 1 : filteredPhotos.length - 1;
    }
    
    setSelectedPhotoIndex(newIndex);
    setSelectedPhoto(filteredPhotos[newIndex]);
  };

  const PhotoCard = ({ photo }) => (
    <Card className="group overflow-hidden hover:shadow-2xl transition-all duration-500 border-0 shadow-lg cursor-pointer transform hover:scale-[1.03] hover:-translate-y-1 bg-white">
      <div 
        className="relative overflow-hidden" 
        onClick={() => openPhotoModal(photo)}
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

        {/* Modern corner indicator */}
        <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="bg-white/20 backdrop-blur-sm rounded-full p-2">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          </div>
        </div>
      </div>
      <CardContent className="p-5 bg-gradient-to-br from-white to-gray-50/50">
        <h3 className="font-bold text-gray-900 mb-3 text-lg leading-tight">{photo.title}</h3>
        <div className="flex items-center justify-between mb-3">
          {photo.subcategory && (
            <Badge 
              variant="outline" 
              className="bg-gradient-to-r from-purple-50 to-purple-100 text-purple-700 border-purple-200 font-semibold px-3 py-1"
            >
              {photo.subcategory}
            </Badge>
          )}
          <div className="flex items-center text-sm text-gray-500 font-medium">
            <Calendar className="h-4 w-4 mr-1" />
            {new Date(photo.dateUploaded).toLocaleDateString()}
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {photo.tags.slice(0, 3).map((tag, index) => (
            <span 
              key={index} 
              className="text-xs bg-gradient-to-r from-gray-100 to-gray-50 text-gray-700 px-3 py-1.5 rounded-full font-medium border border-gray-200 hover:border-gray-300 transition-colors"
            >
              #{tag}
            </span>
          ))}
        </div>
      </CardContent>
    </Card>
  );

  if (!category) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-12">
            <FolderOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Categoría no encontrada</h3>
            <Link to="/gallery">
              <Button>Volver a la Galería</Button>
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
          <Link to="/gallery">
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Volver a {t('gallery')}
            </Button>
          </Link>
          <div className="flex items-center space-x-2 mb-4">
            <div
              className="w-4 h-4 rounded"
              style={{ backgroundColor: category.color }}
            />
            <h1 className="text-3xl font-bold text-gray-900">{t(category.key)}</h1>
            <Badge variant="secondary">{categoryPhotos.length} {t('photos')}</Badge>
          </div>
          <p className="text-gray-600">Explora la colección de camiones {t(category.key)}</p>
        </div>

        {/* Filters */}
        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="md:col-span-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder={t('searchPlaceholder')}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div>
              <Select value={selectedSubcategory} onValueChange={setSelectedSubcategory}>
                <SelectTrigger>
                  <SelectValue placeholder={t('subcategory')} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas las subcategorías</SelectItem>
                  {category.subcategories.map(subcat => (
                    <SelectItem key={subcat} value={subcat}>
                      {subcat}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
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

        {/* Results Info */}
        <div className="mb-6">
          <p className="text-gray-600">
            {t('showing')} {filteredPhotos.length} {t('of')} {categoryPhotos.length} {t('photos')}
          </p>
        </div>

        {/* Subcategories Overview */}
        {category.subcategories.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Subcategorías</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {category.subcategories.map(subcat => {
                const subcatPhotos = categoryPhotos.filter(photo => photo.subcategory === subcat);
                return (
                  <Card 
                    key={subcat} 
                    className="cursor-pointer hover:shadow-lg transition-shadow"
                    onClick={() => setSelectedSubcategory(subcat)}
                  >
                    <CardContent className="p-4 text-center">
                      <FolderOpen className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                      <h3 className="font-medium text-sm text-gray-900 mb-1">{subcat}</h3>
                      <p className="text-xs text-gray-500">{subcatPhotos.length} {t('photos')}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        )}

        {/* Photo Gallery */}
        {filteredPhotos.length === 0 ? (
          <div className="text-center py-12">
            <FolderOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">{t('noPhotosFound')}</h3>
            <p className="text-gray-600">{t('adjustFilters')}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredPhotos.map(photo => (
              <PhotoCard key={photo.id} photo={photo} />
            ))}
          </div>
        )}

        {/* Photo Modal */}
        <PhotoModal
          photo={selectedPhoto}
          isOpen={isPhotoModalOpen}
          onClose={() => setIsPhotoModalOpen(false)}
          onLike={toggleLike}
          isLiked={selectedPhoto ? likedPhotos.has(selectedPhoto.id) : false}
          photos={filteredPhotos}
          currentIndex={selectedPhotoIndex || 0}
          onNavigate={navigatePhoto}
        />
      </div>
    </div>
  );
};

export default CategoryDetailPage;