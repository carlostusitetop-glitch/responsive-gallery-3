import React, { createContext, useContext, useState, useEffect } from 'react';
import { mockPhotos, mockAlbums } from '../mockData';

const PhotoContext = createContext();

export const usePhoto = () => {
  const context = useContext(PhotoContext);
  if (!context) {
    throw new Error('usePhoto must be used within a PhotoProvider');
  }
  return context;
};

export const PhotoProvider = ({ children }) => {
  // Estado inicial con valores por defecto
  const [photos, setPhotos] = useState(() => {
    // Inicializar fotos demo solo una vez usando lazy initialization
    const demoPhotos = mockPhotos.slice(0, 6).map((photo, index) => ({
      ...photo,
      id: `demo_${photo.id}_${Date.now()}_${index}`, // IDs únicos garantizados
      albumId: index < 3 ? 1 : index < 5 ? 2 : index < 6 ? 3 : null
    }));
    return demoPhotos;
  });
  
  const [albums, setAlbums] = useState(() => {
    // Calcular contadores iniciales usando lazy initialization
    const demoPhotos = mockPhotos.slice(0, 6);
    return mockAlbums.map(album => ({
      ...album,
      photoCount: demoPhotos.filter((_, index) => {
        const albumId = index < 3 ? 1 : index < 5 ? 2 : index < 6 ? 3 : null;
        return albumId === album.id;
      }).length
    }));
  });
  
  // Removed useEffect to prevent re-initialization

  const addPhoto = (photoData, albumId) => {
    const numericAlbumId = albumId ? parseInt(albumId) : null;
    
    // Crear un ID verdaderamente único para evitar duplicaciones
    const uniqueId = `photo_${Date.now()}_${Math.random().toString(36).substr(2, 9)}_${Math.floor(Math.random() * 10000)}`;
    
    const newPhoto = {
      id: uniqueId,
      url: photoData.preview || photoData.url,
      title: photoData.title || 'Foto sin título',
      category: photoData.category || 'uncategorized',
      subcategory: photoData.subcategory || '',
      dateUploaded: new Date().toISOString().split('T')[0],
      tags: photoData.tags ? photoData.tags.split(',').map(tag => tag.trim()).filter(tag => tag) : [],
      albumId: numericAlbumId
    };

    console.log('Añadiendo foto con ID único:', newPhoto.id, newPhoto);
    
    // Verificar si la foto ya existe antes de añadirla
    setPhotos(prev => {
      const existingPhoto = prev.find(p => 
        p.url === newPhoto.url && 
        p.title === newPhoto.title && 
        p.albumId === newPhoto.albumId
      );
      
      if (existingPhoto) {
        console.warn('Foto duplicada detectada, no se añadirá:', existingPhoto.id);
        return prev; // No añadir si ya existe
      }
      
      return [newPhoto, ...prev];
    });

    // Si se añade a un álbum, actualizar el contador
    if (numericAlbumId) {
      setAlbums(prev => prev.map(album => 
        album.id === numericAlbumId 
          ? { ...album, photoCount: album.photoCount + 1 }
          : album
      ));
      console.log('Contador de álbum actualizado para ID:', numericAlbumId);
    }

    return newPhoto;
  };

  const createAlbum = (albumData) => {
    const newAlbum = {
      id: Date.now(),
      name: albumData.name,
      description: albumData.description,
      photoCount: 0,
      coverPhoto: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400',
      createdDate: new Date().toISOString().split('T')[0],
      category: 'user-created'
    };

    setAlbums(prev => [newAlbum, ...prev]);
    return newAlbum;
  };

  const getAlbumPhotos = (albumId) => {
    return photos.filter(photo => photo.albumId === parseInt(albumId));
  };

  const deletePhoto = (photoId) => {
    const photoToDelete = photos.find(p => p.id === photoId);
    if (photoToDelete && photoToDelete.albumId) {
      // Actualizar contador del álbum
      setAlbums(prev => prev.map(album => 
        album.id === photoToDelete.albumId 
          ? { ...album, photoCount: Math.max(0, album.photoCount - 1) }
          : album
      ));
    }
    
    // Eliminar foto
    setPhotos(prev => prev.filter(photo => photo.id !== photoId));
  };

  const deleteAlbum = (albumId) => {
    setAlbums(prev => prev.filter(album => album.id !== albumId));
    // También eliminar las fotos del álbum o moverlas a sin álbum
    setPhotos(prev => prev.map(photo => 
      photo.albumId === albumId 
        ? { ...photo, albumId: null }
        : photo
    ));
  };

  return (
    <PhotoContext.Provider value={{
      photos,
      albums,
      addPhoto,
      createAlbum,
      getAlbumPhotos,
      deletePhoto,
      deleteAlbum,
      setAlbums
    }}>
      {children}
    </PhotoContext.Provider>
  );
};