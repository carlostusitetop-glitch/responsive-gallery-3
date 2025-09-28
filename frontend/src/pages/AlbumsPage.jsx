import React, { useState } from 'react';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { Alert, AlertDescription } from '../components/ui/alert';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { Plus, Search, Calendar, Image, Edit, Trash2, FolderOpen, Lock, Shield } from 'lucide-react';
import { mockAlbums } from '../mockData';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';

const AlbumsPage = () => {
  const { t } = useLanguage();
  const { canUpload, isAuthenticated } = useAuth();
  const [albums, setAlbums] = useState(mockAlbums);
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
        createdDate: new Date().toISOString().split('T')[0]
      };
      setAlbums([album, ...albums]);
      setNewAlbum({ name: '', description: '' });
      setIsCreateDialogOpen(false);
    }
  };

  const deleteAlbum = (albumId) => {
    // Solo administradores pueden eliminar álbumes
    if (!canUpload()) {
      alert('Solo los administradores pueden eliminar álbumes');
      return;
    }
    setAlbums(albums.filter(album => album.id !== albumId));
  };

  const AlbumCard = ({ album }) => (
    <Card className="group overflow-hidden hover:shadow-xl transition-all duration-300 border-0 shadow-md">
      <div className="relative overflow-hidden">
        <img
          src={album.coverPhoto}
          alt={album.name}
          className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-opacity duration-300 flex items-center justify-center">
          <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <Button
              size="sm"
              className="bg-white text-gray-900 hover:bg-gray-100"
            >
              <FolderOpen className="mr-2 h-4 w-4" />
              Abrir Álbum
            </Button>
          </div>
        </div>
        <div className="absolute top-3 right-3">
          <Badge variant="secondary" className="bg-black/50 text-white">
            <Image className="mr-1 h-3 w-3" />
            {album.photoCount}
          </Badge>
        </div>
      </div>
      <CardContent className="p-4">
        <h3 className="font-semibold text-gray-900 mb-2 line-clamp-1">{album.name}</h3>
        <p className="text-sm text-gray-600 mb-3 line-clamp-2">{album.description}</p>
        <div className="flex items-center justify-between">
          <div className="flex items-center text-xs text-gray-500">
            <Calendar className="h-3 w-3 mr-1" />
            {new Date(album.createdDate).toLocaleDateString()}
          </div>
          <div className="flex space-x-1">
            <Button size="icon" variant="ghost" className="h-8 w-8">
              <Edit className="h-3 w-3" />
            </Button>
            <Button 
              size="icon" 
              variant="ghost" 
              className="h-8 w-8 text-red-600 hover:text-red-700"
              onClick={() => deleteAlbum(album.id)}
            >
              <Trash2 className="h-3 w-3" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{t('myAlbums')}</h1>
            <p className="text-gray-600">{t('organizePhotos')}</p>
          </div>
          {canUpload() && (
            <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
              <DialogTrigger asChild>
                <Button className="mt-4 sm:mt-0 bg-blue-600 hover:bg-blue-700">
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

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">{albums.length}</div>
              <div className="text-gray-600">Álbumes Totales</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">
                {albums.reduce((sum, album) => sum + album.photoCount, 0)}
              </div>
              <div className="text-gray-600">Fotos Organizadas</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">
                {Math.round(albums.reduce((sum, album) => sum + album.photoCount, 0) / albums.length) || 0}
              </div>
              <div className="text-gray-600">Promedio por Álbum</div>
            </CardContent>
          </Card>
        </div>

        {/* Results Info */}
        <div className="mb-6">
          <p className="text-gray-600">
            Mostrando {filteredAlbums.length} de {albums.length} álbumes
          </p>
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
            {!searchTerm && (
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