import React, { useEffect, useCallback, useState } from 'react';
import { Dialog, DialogContent } from './ui/dialog';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { X, Download, Share2, Heart, Calendar, Tag, Camera, ChevronLeft, ChevronRight, Bookmark } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const PhotoModal = ({ 
  photo, 
  isOpen, 
  onClose, 
  onLike, 
  isLiked, 
  photos = [], 
  currentIndex = 0, 
  onNavigate 
}) => {
  const { t } = useLanguage();
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);
  const [showActions, setShowActions] = useState(false);

  // Swipe detection
  const minSwipeDistance = 50;

  const onTouchStart = (e) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe && hasNext) {
      onNavigate('next');
    }
    if (isRightSwipe && hasPrevious) {
      onNavigate('prev');
    }
  };

  // Navegación con teclado
  const handleKeyPress = useCallback((event) => {
    if (!isOpen || !onNavigate) return;
    
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      onNavigate('prev');
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      onNavigate('next');
    } else if (event.key === 'Escape') {
      event.preventDefault();
      onClose();
    }
  }, [isOpen, onNavigate, onClose]);

  useEffect(() => {
    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, [handleKeyPress]);

  if (!photo) return null;

  const hasPrevious = photos.length > 1 && currentIndex > 0;
  const hasNext = photos.length > 1 && currentIndex < photos.length - 1;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[95vh] overflow-hidden p-0">
        <div className="relative">
          {/* Close button */}
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-4 right-4 z-20 bg-black/70 text-white hover:bg-black/90 rounded-full"
            onClick={onClose}
          >
            <X className="h-5 w-5" />
          </Button>

          {/* Navigation arrows */}
          {hasPrevious && (
            <Button
              variant="ghost"
              size="icon"
              className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 bg-black/70 text-white hover:bg-black/90 rounded-full h-12 w-12"
              onClick={() => onNavigate && onNavigate('prev')}
            >
              <ChevronLeft className="h-6 w-6" />
            </Button>
          )}

          {hasNext && (
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 bg-black/70 text-white hover:bg-black/90 rounded-full h-12 w-12"
              onClick={() => onNavigate && onNavigate('next')}
            >
              <ChevronRight className="h-6 w-6" />
            </Button>
          )}

          {/* Photo counter */}
          {photos.length > 1 && (
            <div className="absolute top-4 left-4 z-20 bg-black/70 text-white px-3 py-1 rounded-full text-sm">
              {currentIndex + 1} / {photos.length}
            </div>
          )}

          {/* Photo */}
          <div className="relative bg-black flex items-center justify-center">
            <img
              src={photo.url}
              alt={photo.title}
              className="w-full max-h-[70vh] object-contain cursor-zoom-in"
              onClick={(e) => {
                // Permitir zoom al hacer clic en la imagen
                if (e.target.style.transform === 'scale(2)') {
                  e.target.style.transform = 'scale(1)';
                  e.target.style.cursor = 'zoom-in';
                } else {
                  e.target.style.transform = 'scale(2)';
                  e.target.style.cursor = 'zoom-out';
                }
              }}
            />
            
            {/* Action buttons overlay */}
            <div className="absolute bottom-4 left-4 flex space-x-2 z-10">
              <Button
                size="sm"
                variant="secondary"
                onClick={() => onLike(photo.id)}
                className="bg-white/95 hover:bg-white shadow-lg"
              >
                <Heart className={`h-4 w-4 mr-1 ${isLiked ? 'text-red-500 fill-current' : 'text-gray-600'}`} />
                {isLiked ? 'Me gusta' : 'Like'}
              </Button>
              <Button size="sm" variant="secondary" className="bg-white/95 hover:bg-white shadow-lg">
                <Download className="h-4 w-4 mr-1 text-gray-600" />
                Descargar
              </Button>
              <Button size="sm" variant="secondary" className="bg-white/95 hover:bg-white shadow-lg">
                <Share2 className="h-4 w-4 mr-1 text-gray-600" />
                Compartir
              </Button>
            </div>

            {/* Zoom hint */}
            <div className="absolute top-4 left-4 z-10">
              <div className="bg-black/70 text-white text-xs px-2 py-1 rounded">
                Haz clic para hacer zoom
              </div>
            </div>
          </div>

          {/* Photo details */}
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Left column - Basic info */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">{photo.title}</h2>
                
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Camera className="h-4 w-4 text-gray-500" />
                    <span className="text-sm text-gray-600">{t('category')}:</span>
                    <Badge variant="secondary" className="bg-blue-50 text-blue-700">
                      {t(photo.category)}
                    </Badge>
                  </div>

                  {photo.subcategory && (
                    <div className="flex items-center space-x-2">
                      <Tag className="h-4 w-4 text-gray-500" />
                      <span className="text-sm text-gray-600">{t('subcategory')}:</span>
                      <Badge variant="outline">
                        {photo.subcategory}
                      </Badge>
                    </div>
                  )}

                  <div className="flex items-center space-x-2">
                    <Calendar className="h-4 w-4 text-gray-500" />
                    <span className="text-sm text-gray-600">Fecha:</span>
                    <span className="text-sm text-gray-900">
                      {new Date(photo.dateUploaded).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>

              {/* Right column - Tags and metadata */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{t('tags')}</h3>
                <div className="flex flex-wrap gap-2">
                  {photo.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="text-xs bg-gray-100 text-gray-600 px-3 py-1 rounded-full"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                {/* Additional metadata */}
                <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                  <h4 className="text-sm font-semibold text-gray-700 mb-2">Metadata</h4>
                  <div className="space-y-1 text-xs text-gray-600">
                    <div>ID: {photo.id}</div>
                    <div>Formato: JPG</div>
                    <div>Resolución: 1920x1080</div>
                    <div>Tamaño: 2.3 MB</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PhotoModal;