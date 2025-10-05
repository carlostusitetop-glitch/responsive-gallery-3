import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Upload, Grid3X3, Album, Camera, Star, Users, Shield } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';

const HomePage = () => {
  const { t } = useLanguage();
  const { canUpload } = useAuth();

  const features = [
    {
      icon: Upload,
      title: t('easyUpload'),
      description: t('easyUploadDesc')
    },
    {
      icon: Grid3X3,
      title: t('smartOrganization'),
      description: t('smartOrganizationDesc')
    },
    {
      icon: Album,
      title: t('customAlbums'),
      description: t('customAlbumsDesc')
    },
    {
      icon: Shield,
      title: t('secureStorage'),
      description: t('secureStorageDesc')
    }
  ];

  // Stats removed per user request

  return (
    <div className="min-h-screen">
      {/* Hero Section with Cover Image */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1616432043562-3671ea2e5242?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2MzR8MHwxfHNlYXJjaHw0fHx0cnVja3xlbnwwfHx8fDE3NTkyODAwOTN8MA&ixlib=rb-4.1.0&q=85"
            alt="Truck Gallery Hero"
            className="w-full h-full object-cover"
          />
          {/* Overlay */}
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/30 to-purple-900/20"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-4xl mx-auto">
            <div className="mb-8">
              <Camera className="h-16 w-16 text-white mx-auto mb-6 drop-shadow-lg" />
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 drop-shadow-2xl">
              {t('heroTitle')}
              <span className="block bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                {t('heroSubtitle')}
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-10 leading-relaxed drop-shadow-lg max-w-3xl mx-auto">
              {t('heroDescription')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {canUpload() && (
                <Link to="/upload">
                  <Button size="lg" className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 px-6 py-4 text-lg">
                    <Upload className="mr-3 h-6 w-6" />
                    {t('uploadPhotos')}
                  </Button>
                </Link>
              )}
              <Link to="/gallery">
                <Button size="lg" variant="outline" className="w-full sm:w-auto border-white/30 text-white hover:bg-white hover:text-gray-900 shadow-xl backdrop-blur-sm bg-white/10 px-6 py-4 text-lg transform hover:scale-105 transition-all duration-300">
                  <Grid3X3 className="mr-3 h-6 w-6" />
                  {t('viewGallery')}
                </Button>
              </Link>
              <Link to="/albums">
                <Button size="lg" variant="outline" className="w-full sm:w-auto border-white/30 text-white hover:bg-white hover:text-gray-900 shadow-xl backdrop-blur-sm bg-white/10 px-6 py-4 text-lg transform hover:scale-105 transition-all duration-300">
                  <Album className="mr-3 h-6 w-6" />
                  {t('viewAlbums') || 'Ver Álbumes'}
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Animated scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Stats Section - Removed per user request */}

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {t('whyChoose')}
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              {t('whyChooseSubtitle')}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow border-0 shadow-md">
                  <CardContent className="p-8">
                    <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-6">
                      <Icon className="h-8 w-8 text-blue-600" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            {t('readyToOrganize')}
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            {t('startUploading')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {canUpload() ? (
              <Link to="/upload">
                <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
                  <Upload className="mr-2 h-5 w-5" />
                  {t('startNow')}
                </Button>
              </Link>
            ) : (
              <>
                <Link to="/gallery">
                  <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
                    <Grid3X3 className="mr-2 h-5 w-5" />
                    {t('viewGallery')}
                  </Button>
                </Link>
                <Link to="/albums">
                  <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
                    <Album className="mr-2 h-5 w-5" />
                    {t('viewAlbums') || 'Ver Álbumes'}
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;