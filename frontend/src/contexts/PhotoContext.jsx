import React, { createContext, useContext, useState } from 'react';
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
  // Inicializar con algunas fotos ya asignadas a álbumes
  const initialPhotos = mockPhotos.map((photo, index) => ({
    ...photo,
    albumId: index < 3 ? 1 : index < 5 ? 2 : index < 6 ? 3 : null // Asignar primeras fotos a álbumes
  }));
  
  const [photos, setPhotos] = useState(initialPhotos);
  const [albums, setAlbums] = useState(mockAlbums);

  const addPhoto = (photoData, albumId) => {
    const numericAlbumId = albumId ? parseInt(albumId) : null;
    
    const newPhoto = {
      id: Date.now() + Math.random(), // Hacer ID más único
      url: photoData.preview || photoData.url,
      title: photoData.title || 'Foto sin título',
      category: photoData.category || 'uncategorized',
      subcategory: photoData.subcategory || '',
      dateUploaded: new Date().toISOString().split('T')[0],
      tags: photoData.tags ? photoData.tags.split(',').map(tag => tag.trim()).filter(tag => tag) : [],
      albumId: numericAlbumId
    };

    console.log('Añadiendo foto:', newPhoto);
    setPhotos(prev => [newPhoto, ...prev]);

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
      deleteAlbum,
      setAlbums
    }}>
      {children}
    </PhotoContext.Provider>
  );
};