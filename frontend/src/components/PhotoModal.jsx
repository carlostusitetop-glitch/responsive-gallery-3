import React, { useEffect, useCallback, useState, useRef } from 'react';
import { Dialog, DialogContent } from './ui/dialog';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { X, Download, Share2, Heart, Calendar, Tag, Camera, ChevronLeft, ChevronRight, Bookmark, Trash2, ZoomIn, ZoomOut } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';

const PhotoModal = ({ 
  photo, 
  isOpen, 
  onClose, 
  onLike, 
  isLiked, 
  photos = [], 
  currentIndex = 0, 
  onNavigate,
  onDelete 
}) => {
  const { t } = useLanguage();
  const { canUpload } = useAuth();
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);
  const [showActions, setShowActions] = useState(false);
  
  // Zoom states
  const [zoom, setZoom] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  
  // Touch zoom states
  const [lastTouchDistance, setLastTouchDistance] = useState(0);
  const [isZooming, setIsZooming] = useState(false);
  
  const imageRef = useRef(null);
  const containerRef = useRef(null);

  // Swipe detection
  const minSwipeDistance = 50;
  
  // Helper functions for zoom
  const resetZoom = () => {
    setZoom(1);
    setPosition({ x: 0, y: 0 });
  };
  
  const getTouchDistance = (touches) => {
    const dx = touches[0].clientX - touches[1].clientX;
    const dy = touches[0].clientY - touches[1].clientY;
    return Math.sqrt(dx * dx + dy * dy);
  };
  
  const zoomIn = () => {
    setZoom(prev => Math.min(prev * 1.2, 5));
  };
  
  const zoomOut = () => {
    const newZoom = zoom / 1.2;
    if (newZoom <= 1) {
      resetZoom();
    } else {
      setZoom(newZoom);
    }
  };

  const onTouchStart = (e) => {
    if (e.touches.length === 2) {
      // Pinch zoom start
      const distance = getTouchDistance(e.touches);
      setLastTouchDistance(distance);
      setIsZooming(true);
      e.preventDefault();
    } else if (e.touches.length === 1) {
      // Single touch for swipe/pan
      setTouchEnd(null);
      setTouchStart(e.targetTouches[0].clientX);
      
      if (zoom > 1) {
        // Pan mode for zoomed image
        setIsDragging(true);
        setDragStart({
          x: e.touches[0].clientX - position.x,
          y: e.touches[0].clientY - position.y
        });
      }
    }
  };

  const onTouchMove = (e) => {
    if (e.touches.length === 2 && isZooming) {
      // Pinch zoom
      e.preventDefault();
      const distance = getTouchDistance(e.touches);
      const scale = distance / lastTouchDistance;
      const newZoom = Math.min(Math.max(zoom * scale, 1), 5);
      
      setZoom(newZoom);
      setLastTouchDistance(distance);
      
      if (newZoom <= 1) {
        setPosition({ x: 0, y: 0 });
      }
    } else if (e.touches.length === 1) {
      if (zoom > 1 && isDragging) {
        // Pan the zoomed image
        e.preventDefault();
        setPosition({
          x: e.touches[0].clientX - dragStart.x,
          y: e.touches[0].clientY - dragStart.y
        });
      } else {
        // Regular swipe detection
        setTouchEnd(e.targetTouches[0].clientX);
      }
    }
  };

  const onTouchEnd = (e) => {
    if (isZooming) {
      setIsZooming(false);
      return;
    }
    
    if (isDragging) {
      setIsDragging(false);
      return;
    }
    
    // Swipe navigation only if not zoomed
    if (zoom <= 1 && touchStart && touchEnd) {
      const distance = touchStart - touchEnd;
      const isLeftSwipe = distance > minSwipeDistance;
      const isRightSwipe = distance < -minSwipeDistance;

      if (isLeftSwipe && hasNext) {
        onNavigate('next');
      }
      if (isRightSwipe && hasPrevious) {
        onNavigate('prev');
      }
    }
  };

  // Mouse events for zoom and pan
  const handleWheel = useCallback((e) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? 0.9 : 1.1;
    const newZoom = Math.min(Math.max(zoom * delta, 1), 5);
    
    if (newZoom <= 1) {
      resetZoom();
    } else {
      setZoom(newZoom);
    }
  }, [zoom]);

  const handleMouseDown = (e) => {
    if (zoom > 1) {
      setIsDragging(true);
      setDragStart({
        x: e.clientX - position.x,
        y: e.clientY - position.y
      });
    }
  };

  const handleMouseMove = (e) => {
    if (isDragging && zoom > 1) {
      setPosition({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Navegación con teclado
  const handleKeyPress = useCallback((event) => {
    if (!isOpen) return;
    
    if (event.key === 'ArrowLeft' && zoom <= 1) {
      event.preventDefault();
      onNavigate && onNavigate('prev');
    } else if (event.key === 'ArrowRight' && zoom <= 1) {
      event.preventDefault();
      onNavigate && onNavigate('next');
    } else if (event.key === 'Escape') {
      event.preventDefault();
      onClose();
    } else if (event.key === '=' || event.key === '+') {
      event.preventDefault();
      zoomIn();
    } else if (event.key === '-') {
      event.preventDefault();
      zoomOut();
    } else if (event.key === '0') {
      event.preventDefault();
      resetZoom();
    }
  }, [isOpen, onNavigate, onClose, zoom]);

  useEffect(() => {
    document.addEventListener('keydown', handleKeyPress);
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
    
    return () => {
      document.removeEventListener('keydown', handleKeyPress);
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [handleKeyPress, isDragging, dragStart]);

  // Reset zoom when photo changes
  useEffect(() => {
    resetZoom();
  }, [photo?.id]);

  if (!photo) return null;

  const hasPrevious = photos.length > 1 && currentIndex > 0;
  const hasNext = photos.length > 1 && currentIndex < photos.length - 1;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md md:max-w-4xl max-h-[95vh] overflow-hidden p-0 bg-black">
        {/* Instagram-style modal */}
        <div className="relative w-full h-[95vh] flex flex-col bg-black">
          
          {/* Header - Instagram style */}
          <div className="flex items-center justify-between p-4 bg-black/80 backdrop-blur-sm relative z-20">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-r from-pink-500 to-orange-500 rounded-full flex items-center justify-center">
                <Camera className="h-4 w-4 text-white" />
              </div>
              <span className="text-white font-medium text-sm">TruckGallery</span>
            </div>
            
            {/* Photo counter - Instagram dots style */}
            {photos.length > 1 && (
              <div className="flex space-x-1">
                {photos.map((_, index) => (
                  <div
                    key={index}
                    className={`w-1.5 h-1.5 rounded-full ${
                      index === currentIndex ? 'bg-white' : 'bg-white/30'
                    }`}
                  />
                ))}
              </div>
            )}

            <Button
              variant="ghost"
              size="icon"
              className="text-white hover:bg-white/10"
              onClick={onClose}
            >
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* Photo area - Touch and zoom enabled */}
          <div 
            ref={containerRef}
            className="flex-1 flex items-center justify-center relative overflow-hidden"
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
            onWheel={handleWheel}
            onClick={() => zoom <= 1 && setShowActions(!showActions)}
            style={{ cursor: zoom > 1 ? (isDragging ? 'grabbing' : 'grab') : 'pointer' }}
          >
            <img
              ref={imageRef}
              src={photo.url}
              alt={photo.title}
              className="max-w-full max-h-full object-contain transition-transform duration-200"
              draggable={false}
              onMouseDown={handleMouseDown}
              style={{
                transform: `scale(${zoom}) translate(${position.x / zoom}px, ${position.y / zoom}px)`,
                cursor: zoom > 1 ? (isDragging ? 'grabbing' : 'grab') : 'pointer'
              }}
            />

            {/* Swipe indicators - only on touch devices */}
            <div className="md:hidden">
              {hasPrevious && (
                <div className="absolute left-2 top-1/2 transform -translate-y-1/2 text-white/50">
                  <ChevronLeft className="h-8 w-8" />
                </div>
              )}
              {hasNext && (
                <div className="absolute right-2 top-1/2 transform -translate-y-1/2 text-white/50">
                  <ChevronRight className="h-8 w-8" />
                </div>
              )}
            </div>

            {/* Desktop navigation arrows */}
            <div className="hidden md:block">
              {hasPrevious && (
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white hover:bg-white/10 h-12 w-12"
                  onClick={() => onNavigate && onNavigate('prev')}
                >
                  <ChevronLeft className="h-6 w-6" />
                </Button>
              )}
              {hasNext && (
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white hover:bg-white/10 h-12 w-12"
                  onClick={() => onNavigate && onNavigate('next')}
                >
                  <ChevronRight className="h-6 w-6" />
                </Button>
              )}
            </div>
          </div>

          {/* Zoom controls */}
          {zoom > 1 && (
            <div className="absolute top-20 right-4 z-30 bg-black/50 rounded-lg p-2 backdrop-blur-sm">
              <div className="flex flex-col space-y-2">
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-white hover:bg-white/20 h-8 w-8"
                  onClick={zoomIn}
                  disabled={zoom >= 5}
                >
                  <ZoomIn className="h-4 w-4" />
                </Button>
                <div className="text-white text-xs text-center px-1">
                  {Math.round(zoom * 100)}%
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-white hover:bg-white/20 h-8 w-8"
                  onClick={zoomOut}
                >
                  <ZoomOut className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}

          {/* Desktop zoom controls */}
          <div className="hidden md:block absolute top-20 left-4 z-30">
            <div className="bg-black/50 rounded-lg p-2 backdrop-blur-sm">
              <div className="flex space-x-2">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-white hover:bg-white/20 text-xs"
                  onClick={zoomIn}
                  disabled={zoom >= 5}
                >
                  <ZoomIn className="h-4 w-4 mr-1" />
                  +
                </Button>
                <div className="text-white text-xs flex items-center px-2">
                  {Math.round(zoom * 100)}%
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-white hover:bg-white/20 text-xs"
                  onClick={zoomOut}
                >
                  <ZoomOut className="h-4 w-4 mr-1" />
                  -
                </Button>
                {zoom > 1 && (
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-white hover:bg-white/20 text-xs"
                    onClick={resetZoom}
                  >
                    Reset
                  </Button>
                )}
              </div>
            </div>
          </div>

          {/* Bottom Actions - Instagram style */}
          <div className={`bg-black/80 backdrop-blur-sm p-4 transition-transform duration-300 ${showActions ? 'translate-y-0' : 'translate-y-full md:translate-y-0'}`}>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-4">
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-white hover:bg-white/10"
                  onClick={() => onLike && onLike(photo.id)}
                >
                  <Heart className={`h-6 w-6 ${isLiked ? 'text-red-500 fill-current' : ''}`} />
                </Button>
                <Button variant="ghost" size="icon" className="text-white hover:bg-white/10">
                  <Share2 className="h-6 w-6" />
                </Button>
                <Button variant="ghost" size="icon" className="text-white hover:bg-white/10">
                  <Download className="h-6 w-6" />
                </Button>
                
                {/* Zoom controls for mobile */}
                <div className="md:hidden flex items-center space-x-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-white hover:bg-white/10"
                    onClick={zoomIn}
                    disabled={zoom >= 5}
                  >
                    <ZoomIn className="h-5 w-5" />
                  </Button>
                  {zoom > 1 && (
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-white hover:bg-white/10"
                      onClick={resetZoom}
                    >
                      <ZoomOut className="h-5 w-5" />
                    </Button>
                  )}
                </div>
                
                {/* Botón eliminar - Solo admin */}
                {canUpload() && (
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="text-white hover:bg-red-500/20"
                    onClick={() => onDelete && onDelete(photo.id)}
                  >
                    <Trash2 className="h-6 w-6 text-red-400" />
                  </Button>
                )}
              </div>
              <Button variant="ghost" size="icon" className="text-white hover:bg-white/10">
                <Bookmark className="h-6 w-6" />
              </Button>
            </div>

            <div className="text-white">
              <p className="font-medium text-sm mb-1">{photo.title}</p>
              <p className="text-gray-300 text-xs">
                {new Date(photo.dateUploaded).toLocaleDateString()} • {t(photo.category)}
              </p>
            </div>

            {/* Instructions */}
            <div className="mt-2 text-center">
              <p className="text-gray-400 text-xs md:hidden">
                Pellizca para zoom • Desliza para navegar • Toca para mostrar/ocultar controles
              </p>
              <p className="text-gray-400 text-xs hidden md:block">
                Rueda del mouse para zoom • Arrastra para mover • Flechas para navegar • +/- para zoom • 0 para reset
              </p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PhotoModal;