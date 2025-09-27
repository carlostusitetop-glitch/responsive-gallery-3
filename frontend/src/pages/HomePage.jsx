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

  const stats = [
    { label: t('photosUploaded'), value: '10,000+' },
    { label: t('activeUsers'), value: '500+' },
    { label: t('categories'), value: '8+' },
    { label: t('albumsCreated'), value: '1,200+' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-slate-50 to-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto">
            <Camera className="h-20 w-20 text-blue-600 mx-auto mb-8" />
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              {t('heroTitle')}
              <span className="text-blue-600 block">{t('heroSubtitle')}</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              {t('heroDescription')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {canUpload() && (
                <Link to="/upload">
                  <Button size="lg" className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700">
                    <Upload className="mr-2 h-5 w-5" />
                    {t('uploadPhotos')}
                  </Button>
                </Link>
              )}
              <Link to="/gallery">
                <Button size="lg" variant="outline" className="w-full sm:w-auto">
                  <Grid3X3 className="mr-2 h-5 w-5" />
                  {t('viewGallery')}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600 text-sm md:text-base">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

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
          {canUpload() ? (
            <Link to="/upload">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
                <Upload className="mr-2 h-5 w-5" />
                {t('startNow')}
              </Button>
            </Link>
          ) : (
            <Link to="/gallery">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
                <Grid3X3 className="mr-2 h-5 w-5" />
                {t('viewGallery')}
              </Button>
            </Link>
          )}
        </div>
      </section>
    </div>
  );
};

export default HomePage;