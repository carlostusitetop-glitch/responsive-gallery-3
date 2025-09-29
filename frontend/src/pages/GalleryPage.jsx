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
        <Card className="group overflow-hidden hover:shadow-xl transition-all duration-300 border-0 shadow-md cursor-pointer">
          <div className="relative overflow-hidden">
            {categoryPhotos.length > 0 ? (
              <img
                src={categoryPhotos[0].url}
                alt={t(category.key)}
                className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
              />
            ) : (
              <div className="w-full h-48 bg-gray-200 flex items-center justify-center">
                <FolderOpen className="h-12 w-12 text-gray-400" />
              </div>
            )}
            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-opacity duration-300 flex items-center justify-center">
              <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Button size="sm" className="bg-white text-gray-900 hover:bg-gray-100">
                  <FolderOpen className="mr-2 h-4 w-4" />
                  Explorar
                </Button>
              </div>
            </div>
          </div>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold text-gray-900 flex items-center">
                <div 
                  className="w-3 h-3 rounded mr-2" 
                  style={{ backgroundColor: category.color }}
                />
                {t(category.key)}
              </h3>
              <Badge variant="secondary" className="text-xs">
                <Image className="mr-1 h-3 w-3" />
                {categoryPhotos.length}
              </Badge>
            </div>
            {category.subcategories.length > 0 && (
              <div className="text-xs text-gray-500">
                {category.subcategories.slice(0, 3).join(', ')}
                {category.subcategories.length > 3 && '...'}
              </div>
            )}
          </CardContent>
        </Card>
      </Link>
    );
  };

  const PhotoCard = ({ photo }) => (
    <Card className="group overflow-hidden hover:shadow-xl transition-all duration-300 border-0 shadow-md cursor-pointer">
      <div 
        className="relative overflow-hidden" 
        onClick={() => openPhotoModal(photo)}
        style={{ cursor: 'pointer' }}
      >
        <img
          src={photo.url}
          alt={photo.title}
          className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-opacity duration-300 flex items-center justify-center">
          <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex space-x-2">
            <Button
              size="icon"
              variant="secondary"
              onClick={(e) => {
                e.stopPropagation();
                toggleLike(photo.id);
              }}
              className="bg-white/90 hover:bg-white"
            >
              <Heart className={`h-4 w-4 ${likedPhotos.has(photo.id) ? 'text-red-500 fill-current' : 'text-gray-600'}`} />
            </Button>
            <Button size="icon" variant="secondary" className="bg-white/90 hover:bg-white">
              <Download className="h-4 w-4 text-gray-600" />
            </Button>
            <Button size="icon" variant="secondary" className="bg-white/90 hover:bg-white">
              <Share2 className="h-4 w-4 text-gray-600" />
            </Button>
          </div>
        </div>
      </div>
      <CardContent className="p-4">
        <h3 className="font-semibold text-gray-900 mb-2">{photo.title}</h3>
        <div className="flex items-center justify-between mb-2">
          <Badge variant="secondary" className="bg-blue-50 text-blue-700">
            {t(photo.category)}
          </Badge>
          <div className="flex items-center text-sm text-gray-500">
            <Calendar className="h-3 w-3 mr-1" />
            {new Date(photo.dateUploaded).toLocaleDateString()}
          </div>
        </div>
        <div className="flex flex-wrap gap-1">
          {photo.tags.slice(0, 3).map((tag, index) => (
            <span key={index} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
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
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{t('photoGallery')}</h1>
          <p className="text-gray-600">{t('exploreCollection')}</p>
        </div>

        {/* Categories Overview */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Explorar por Marca</h2>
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
        />
      </div>
    </div>
  );
};

export default GalleryPage;