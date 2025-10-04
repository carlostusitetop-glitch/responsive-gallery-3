import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { Alert, AlertDescription } from '../components/ui/alert';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { Plus, Search, Calendar, Image, Edit, Trash2, FolderOpen, Shield, Eye } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import { usePhoto } from '../contexts/PhotoContext';

const AlbumsPage = () => {
  const { t } = useLanguage();
  const { canUpload, isAuthenticated } = useAuth();
  const { albums, createAlbum, deleteAlbum } = usePhoto();
  const [searchTerm, setSearchTerm] = useState('');
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [newAlbum, setNewAlbum] = useState({ name: '', description: '' });

  const filteredAlbums = albums.filter(album =>
    album.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    album.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCreateAlbum = () => {
    if (newAlbum.name.trim()) {
      const album = {
        id: Date.now(),
        name: newAlbum.name,
        description: newAlbum.description,
        photoCount: 0,
        coverPhoto: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400',
        createdDate: new Date().toISOString().split('T')[0],
        category: 'new'
      };
      setAlbums([album, ...albums]);
      setNewAlbum({ name: '', description: '' });
      setIsCreateDialogOpen(false);
    }
  };

  const deleteAlbum = (albumId) => {
    if (!canUpload()) {
      alert('Solo los administradores pueden eliminar álbumes');
      return;
    }
    setAlbums(albums.filter(album => album.id !== albumId));
  };

  const AlbumCard = ({ album }) => (
    <Link to={`/album/${album.id}`}>
      <Card className="group overflow-hidden hover:shadow-2xl transition-all duration-500 border-0 shadow-lg cursor-pointer transform hover:scale-[1.02] hover:-translate-y-2">
        <div className="relative overflow-hidden">
          <img
            src={album.coverPhoto}
            alt={album.name}
            className="w-full h-56 object-cover transition-transform duration-700 group-hover:scale-110"
          />
          
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-70"></div>
          
          {/* Hover overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center">
            <div className="text-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
              <Button size="sm" className="bg-white/95 text-gray-900 hover:bg-white shadow-xl backdrop-blur-sm">
                <Eye className="mr-2 h-4 w-4" />
                Ver Álbum
              </Button>
            </div>
          </div>

          {/* Photo count badge */}
          <div className="absolute top-4 right-4">
            <Badge variant="secondary" className="bg-black/60 text-white border-white/20">
              <Image className="mr-1 h-3 w-3" />
              {album.photoCount}
            </Badge>
          </div>
        </div>
        
        <CardContent className="p-5 bg-gradient-to-r from-white to-gray-50">
          <h3 className="font-bold text-gray-900 mb-2 text-lg line-clamp-1">{album.name}</h3>
          <p className="text-sm text-gray-600 mb-3 line-clamp-2">{album.description}</p>
          <div className="flex items-center justify-between">
            <div className="flex items-center text-xs text-gray-500 font-medium">
              <Calendar className="h-3 w-3 mr-1" />
              {new Date(album.createdDate).toLocaleDateString()}
            </div>
            {canUpload() && (
              <div className="flex space-x-1">
                <Button size="icon" variant="ghost" className="h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Edit className="h-3 w-3" />
                </Button>
                <Button 
                  size="icon" 
                  variant="ghost" 
                  className="h-7 w-7 text-red-600 hover:text-red-700 opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    deleteAlbum(album.id);
                  }}
                >
                  <Trash2 className="h-3 w-3" />
                </Button>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">📚 Mis Colecciones</h1>
            <p className="text-gray-600">Crea y organiza álbumes personalizados con tus fotos favoritas de camiones</p>
          </div>
          {canUpload() && (
            <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
              <DialogTrigger asChild>
                <Button className="mt-4 sm:mt-0 bg-blue-600 hover:bg-blue-700 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300">
                  <Plus className="mr-2 h-4 w-4" />
                  {t('createAlbum')}
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>{t('createNewAlbum')}</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      {t('albumName')}
                    </label>
                    <Input
                      placeholder={t('albumNamePlaceholder')}
                      value={newAlbum.name}
                      onChange={(e) => setNewAlbum({ ...newAlbum, name: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      {t('description')}
                    </label>
                    <Input
                      placeholder={t('descriptionPlaceholder')}
                      value={newAlbum.description}
                      onChange={(e) => setNewAlbum({ ...newAlbum, description: e.target.value })}
                    />
                  </div>
                  <div className="flex space-x-2 pt-4">
                    <Button 
                      onClick={handleCreateAlbum}
                      disabled={!newAlbum.name.trim()}
                      className="flex-1"
                    >
                      {t('createAlbum')}
                    </Button>
                    <Button 
                      variant="outline" 
                      onClick={() => setIsCreateDialogOpen(false)}
                      className="flex-1"
                    >
                      {t('cancel')}
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          )}
        </div>

        {/* Security Notice for Non-Admin Users */}
        {!canUpload() && isAuthenticated && (
          <Alert className="mb-6">
            <Shield className="h-4 w-4" />
            <AlertDescription>
              Estás viendo los álbumes en modo de solo lectura. Solo los administradores pueden crear y gestionar álbumes.
            </AlertDescription>
          </Alert>
        )}

        {/* Search */}
        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder={t('searchAlbums')}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Albums Grid */}
        {filteredAlbums.length === 0 ? (
          <div className="text-center py-12">
            <FolderOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              {searchTerm ? 'No se encontraron álbumes' : 'Aún no tienes álbumes'}
            </h3>
            <p className="text-gray-600 mb-4">
              {searchTerm ? 'Intenta ajustar tu búsqueda' : 'Crea tu primer álbum para organizar tus fotos'}
            </p>
            {!searchTerm && canUpload() && (
              <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    Crear Mi Primer Álbum
                  </Button>
                </DialogTrigger>
              </Dialog>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredAlbums.map(album => (
              <AlbumCard key={album.id} album={album} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AlbumsPage;