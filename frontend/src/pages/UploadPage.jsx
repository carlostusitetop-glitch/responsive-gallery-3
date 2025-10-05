import React, { useState, useRef } from 'react';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Alert, AlertDescription } from '../components/ui/alert';
import { Progress } from '../components/ui/progress';
import { Upload, X, Image, Check, AlertCircle, Plus, Lock } from 'lucide-react';
import { mockCategories } from '../mockData';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import { usePhoto } from '../contexts/PhotoContext';

const UploadPage = () => {
  const { t } = useLanguage();
  const { canUpload } = useAuth();
  const { albums, addPhoto, createAlbum } = usePhoto();
  
  // Obtener álbum preseleccionado de URL params
  const urlParams = new URLSearchParams(window.location.search);
  const preselectedAlbum = urlParams.get('album');
  const [dragOver, setDragOver] = useState(false);
  const [files, setFiles] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const fileInputRef = useRef(null);

  // Si no puede subir archivos, mostrar mensaje
  if (!canUpload()) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-20">
            <Lock className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h1 className="text-3xl font-bold text-gray-900 mb-4">{t('adminOnly')}</h1>
            <p className="text-gray-600 mb-8">{t('loginRequired')}</p>
            <Alert className="max-w-md mx-auto">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                Esta página es solo para administradores. Los usuarios regulares pueden explorar y ver fotos en la galería.
              </AlertDescription>
            </Alert>
          </div>
        </div>
      </div>
    );
  }

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const droppedFiles = Array.from(e.dataTransfer.files);
    handleFiles(droppedFiles);
  };

  const handleFileSelect = (e) => {
    const selectedFiles = Array.from(e.target.files);
    handleFiles(selectedFiles);
  };

  const handleFiles = (newFiles) => {
    const imageFiles = newFiles.filter(file => file.type.startsWith('image/'));
    const fileObjects = imageFiles.map((file, index) => {
      let preview = '';
      try {
        preview = URL.createObjectURL(file);
      } catch (error) {
        console.warn('No se pudo crear preview para:', file.name);
        preview = 'https://via.placeholder.com/400x300?text=Imagen';
      }
      
      return {
        id: `file_${Date.now()}_${index}_${Math.random().toString(36).substr(2, 9)}`,
        file,
        name: file.name,
        size: file.size,
        preview: preview,
        category: '',
        subcategory: '',
        album: preselectedAlbum || '', // Preseleccionar álbum si viene de URL
        title: file.name.replace(/\.[^/.]+$/, ''),
        tags: '',
        status: 'pending'
      };
    });
    setFiles(prev => [...prev, ...fileObjects]);
  };

  const removeFile = (id) => {
    setFiles(files.filter(file => file.id !== id));
  };

  const updateFileData = (id, field, value) => {
    setFiles(files.map(file => {
      if (file.id === id) {
        const updatedFile = { ...file, [field]: value };
        // Si cambia la categoría, resetear subcategoría
        if (field === 'category') {
          updatedFile.subcategory = '';
        }
        return updatedFile;
      }
      return file;
    }));
  };

  const simulateUpload = () => {
    setUploading(true);
    setUploadProgress(0);
    
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setUploading(false);
          
          try {
            // Guardar fotos realmente
            let savedCount = 0;
            files.forEach(file => {
              // Si seleccionó "crear nuevo álbum", crear uno primero
              let albumId = file.album;
              if (file.album === 'new') {
                const newAlbum = createAlbum({
                  name: `Álbum ${file.title}`,
                  description: 'Álbum creado automáticamente'
                });
                albumId = newAlbum.id.toString();
                console.log('Nuevo álbum creado:', newAlbum);
              }
              
              // Añadir la foto
              console.log('Guardando foto:', file.title, 'en álbum:', albumId);
              addPhoto(file, albumId);
              savedCount++;
            });
            
            // Marcar archivos como subidos
            setFiles(files.map(file => ({ ...file, status: 'uploaded' })));
            
            // Mostrar mensaje de éxito y redirigir
            alert(`¡${savedCount} foto(s) guardada(s) exitosamente en el álbum!`);
            
            // Limpiar archivos después de un momento
            setTimeout(() => {
              setFiles([]);
            }, 2000);
            
          } catch (error) {
            console.error('Error guardando fotos:', error);
            alert('Hubo un error guardando las fotos. Inténtalo de nuevo.');
          }
          
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const handleUpload = () => {
    console.log('🚀 Iniciando upload de fotos...');
    console.log('Archivos a subir:', files);
    
    if (files.length === 0) {
      alert('⚠️ No hay archivos para subir. Selecciona algunas fotos primero.');
      return;
    }
    
    // Validar que todos los archivos tengan álbum seleccionado
    const filesWithoutAlbum = files.filter(file => !file.album);
    if (filesWithoutAlbum.length > 0) {
      alert(`⚠️ Faltan álbumes: ${filesWithoutAlbum.length} foto(s) no tienen álbum asignado. Por favor, selecciona un álbum para todas las fotos.`);
      return;
    }

    console.log('✅ Validaciones pasadas, iniciando upload...');
    simulateUpload();
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getSubcategories = (categoryKey) => {
    const category = mockCategories.find(cat => cat.key === categoryKey);
    return category ? category.subcategories : [];
  };

  const FilePreview = ({ file }) => (
    <Card className="mb-4">
      <CardContent className="p-4">
        <div className="flex items-start space-x-4">
          <div className="relative flex-shrink-0">
            <img
              src={file.preview}
              alt={file.name}
              className="w-20 h-20 object-cover rounded-lg"
            />
            {file.status === 'uploaded' && (
              <div className="absolute -top-2 -right-2 bg-green-500 text-white rounded-full p-1">
                <Check className="h-3 w-3" />
              </div>
            )}
          </div>
          
          <div className="flex-1 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-gray-900 truncate max-w-xs">{file.name}</p>
                <p className="text-sm text-gray-500">{formatFileSize(file.size)}</p>
              </div>
              <Button
                size="icon"
                variant="ghost"
                onClick={() => removeFile(file.id)}
                disabled={uploading}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  {t('title')}
                </label>
                <Input
                  value={file.title}
                  onChange={(e) => updateFileData(file.id, 'title', e.target.value)}
                  placeholder={t('titlePlaceholder')}
                  disabled={uploading}
                  className="text-sm"
                />
              </div>
              
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Álbum *
                </label>
                <Select
                  value={file.album}
                  onValueChange={(value) => updateFileData(file.id, 'album', value)}
                  disabled={uploading}
                >
                  <SelectTrigger className="text-sm">
                    <SelectValue placeholder="⚠️ Selecciona álbum" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="new">✨ Crear nuevo álbum</SelectItem>
                    {albums.map(album => (
                      <SelectItem key={album.id} value={album.id.toString()}>
                        📚 {album.name} ({album.photoCount} fotos)
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  {t('category')}
                </label>
                <Select
                  value={file.category}
                  onValueChange={(value) => updateFileData(file.id, 'category', value)}
                  disabled={uploading}
                >
                  <SelectTrigger className="text-sm">
                    <SelectValue placeholder={t('selectCategory')} />
                  </SelectTrigger>
                  <SelectContent>
                    {mockCategories.map(category => (
                      <SelectItem key={category.id} value={category.key}>
                        {t(category.key)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  {t('subcategory')}
                </label>
                <Select
                  value={file.subcategory}
                  onValueChange={(value) => updateFileData(file.id, 'subcategory', value)}
                  disabled={uploading || !file.category}
                >
                  <SelectTrigger className="text-sm">
                    <SelectValue placeholder={t('selectSubcategory')} />
                  </SelectTrigger>
                  <SelectContent>
                    {getSubcategories(file.category).map(subcat => (
                      <SelectItem key={subcat} value={subcat}>
                        {subcat}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  {t('tags')}
                </label>
                <Input
                  value={file.tags}
                  onChange={(e) => updateFileData(file.id, 'tags', e.target.value)}
                  placeholder={t('tagsPlaceholder')}
                  disabled={uploading}
                  className="text-sm"
                />
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{t('uploadTitle')}</h1>
          <p className="text-gray-600">{t('uploadSubtitle')}</p>
        </div>

        {/* Upload Area */}
        <Card className="mb-8">
          <CardContent className="p-8">
            <div
              className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                dragOver
                  ? 'border-blue-400 bg-blue-50'
                  : 'border-gray-300 hover:border-gray-400'
              }`}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
            >
              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept="image/*"
                onChange={handleFileSelect}
                className="hidden"
              />
              
              <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {t('dragPhotosHere')}
              </h3>
              <p className="text-gray-600 mb-4">
                {t('selectFiles')}
              </p>
              <Button
                onClick={() => fileInputRef.current?.click()}
                disabled={uploading}
              >
                <Plus className="mr-2 h-4 w-4" />
                {t('selectFilesBtn')}
              </Button>
              
              <div className="mt-4 text-sm text-gray-500">
                {t('supportedFormats')}
              </div>
              
              {/* Demo button - Solo para pruebas */}
              <div className="mt-4">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => {
                    // Agregar foto de prueba
                    const demoFile = {
                      id: `demo_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
                      name: 'camion-demo.jpg',
                      size: 2048000,
                      preview: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400',
                      category: 'scania',
                      subcategory: 'R Series',
                      album: preselectedAlbum || albums[0]?.id.toString() || '',
                      title: 'Camión Scania Demo',
                      tags: 'demo, scania, prueba',
                      status: 'pending'
                    };
                    setFiles(prev => [...prev, demoFile]);
                  }}
                  className="text-xs"
                  disabled={uploading}
                >
                  🎯 Agregar Foto Demo (Para Pruebas)
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Selected Files */}
        {files.length > 0 && (
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">
                {t('filesSelected')} ({files.length})
              </h2>
              <div className="flex space-x-2">
                <Button
                  variant="outline"
                  onClick={() => setFiles([])}
                  disabled={uploading}
                >
                  {t('clearAll')}
                </Button>
                <Button
                  onClick={handleUpload}
                  disabled={uploading || files.length === 0}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  {uploading ? t('uploading') : t('uploadFiles')}
                </Button>
              </div>
            </div>

            {/* Upload Progress */}
            {uploading && (
              <Card className="mb-6">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-4">
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium">📤 {t('uploadingFiles')}</span>
                        <span className="text-sm text-gray-600">{uploadProgress}%</span>
                      </div>
                      <Progress value={uploadProgress} className="h-2" />
                      <p className="text-xs text-blue-600 mt-2">Guardando en álbumes seleccionados...</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Success Message */}
            {files.some(f => f.status === 'uploaded') && (
              <Card className="mb-6 border-green-200 bg-green-50">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-2 text-green-800">
                    <Check className="h-5 w-5" />
                    <span className="font-medium">¡Fotos guardadas exitosamente!</span>
                  </div>
                  <p className="text-sm text-green-600 mt-1">
                    Ve a la sección "Álbumes" para ver tus fotos guardadas
                  </p>
                </CardContent>
              </Card>
            )}

            {/* File List */}
            <div className="space-y-4">
              {files.map(file => (
                <FilePreview key={file.id} file={file} />
              ))}
            </div>
          </div>
        )}

        {/* Categories Info */}
        <Card>
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">{t('availableCategories')}</h3>
            <div className="flex flex-wrap gap-2">
              {mockCategories.map(category => (
                <Badge
                  key={category.id}
                  variant="secondary"
                  className="text-sm px-3 py-1"
                  style={{ backgroundColor: `${category.color}20`, color: category.color }}
                >
                  {t(category.key)} ({category.count})
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default UploadPage;