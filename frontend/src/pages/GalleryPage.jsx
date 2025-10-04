import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Search, Filter, Grid, List, Heart, Download, Share2, Calendar, FolderOpen, Image } from 'lucide-react';
import { mockPhotos, mockCategories } from '../mockData';
import { useLanguage } from '../contexts/LanguageContext';
import PhotoModal from '../components/PhotoModal';

const GalleryPage = () => {
  const { t } = useLanguage();
  const [photos] = useState(mockPhotos);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [viewMode, setViewMode] = useState('grid');
  const [likedPhotos, setLikedPhotos] = useState(new Set());
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [isPhotoModalOpen, setIsPhotoModalOpen] = useState(false);

  const filteredPhotos = photos.filter(photo => {
    const matchesSearch = photo.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         photo.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || photo.category === selectedCategory;
    return matchesSearch && matchesCategory;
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
    setSelectedPhoto(photo);
    setIsPhotoModalOpen(true);
  };

  const CategoryCard = ({ category }) => {
    const categoryPhotos = photos.filter(photo => photo.category === category.key);
    return (
      <Link to={`/category/${category.key}`}>
        <Card className="group overflow-hidden hover:shadow-2xl transition-all duration-500 border-0 shadow-lg cursor-pointer transform hover:scale-[1.02] hover:-translate-y-2">
          <div className="relative overflow-hidden">
            {categoryPhotos.length > 0 ? (
              <div className="relative">
                <img
                  src={categoryPhotos[0].url}
                  alt={t(category.key)}
                  className="w-full h-56 object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-70"></div>
              </div>
            ) : (
              <div className="w-full h-56 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                <FolderOpen className="h-12 w-12 text-gray-400" />
              </div>
            )}
            
            {/* Hover overlay with modern effects */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center">
              <div className="text-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <Button size="sm" className="bg-white/95 text-gray-900 hover:bg-white shadow-xl backdrop-blur-sm transform hover:scale-105 transition-all duration-300">
                  <FolderOpen className="mr-2 h-4 w-4" />
                  Explorar
                </Button>
              </div>
            </div>

            {/* Category color indicator */}
            <div 
              className="absolute top-4 left-4 w-4 h-4 rounded-full shadow-lg ring-2 ring-white/50"
              style={{ backgroundColor: category.color }}
            />
          </div>
          
          <CardContent className="p-5 bg-gradient-to-r from-white to-gray-50">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-gray-900 text-lg flex items-center">
                {t(category.key)}
              </h3>
              <Badge 
                variant="secondary" 
                className="text-xs font-semibold px-3 py-1 bg-gradient-to-r from-blue-100 to-blue-50 text-blue-700 border-blue-200"
              >
                <Image className="mr-1 h-3 w-3" />
                {categoryPhotos.length}
              </Badge>
            </div>
            {category.subcategories.length > 0 && (
              <div className="text-sm text-gray-600 font-medium">
                {category.subcategories.slice(0, 2).join(' • ')}
                {category.subcategories.length > 2 && (
                  <span className="text-blue-600"> +{category.subcategories.length - 2} más</span>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </Link>
    );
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
          <Badge 
            variant="secondary" 
            className="bg-gradient-to-r from-blue-100 to-blue-50 text-blue-800 border-blue-200 font-semibold px-3 py-1"
          >
            {t(photo.category)}
          </Badge>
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

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">🚛 Explorar por Marcas</h1>
          <p className="text-gray-600">Descubre camiones organizados por marcas y modelos. Navega por Scania, Volvo, Mercedes y más.</p>
        </div>

        {/* Categories Overview */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">🏭 Marcas Disponibles</h2>
          <p className="text-gray-600 mb-6">Haz clic en cualquier marca para explorar sus modelos y subcategorías</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
            {mockCategories.map(category => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </div>

        {/* Filters and Search */}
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
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger>
                  <SelectValue placeholder={t('category')} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t('allCategories')}</SelectItem>
                  {mockCategories.map(category => (
                    <SelectItem key={category.id} value={category.key}>
                      {t(category.key)} ({category.count})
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
            {t('showing')} {filteredPhotos.length} {t('of')} {photos.length} {t('photos')}
          </p>
        </div>

        {/* Photo Gallery */}
        {filteredPhotos.length === 0 ? (
          <div className="text-center py-12">
            <Filter className="h-12 w-12 text-gray-400 mx-auto mb-4" />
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
          photos={[selectedPhoto].filter(Boolean)}
          currentIndex={0}
        />
      </div>
    </div>
  );
};

export default GalleryPage;