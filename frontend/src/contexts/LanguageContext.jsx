import React, { createContext, useContext, useState, useEffect } from 'react';

const translations = {
  es: {
    // Navigation
    home: 'Inicio',
    gallery: 'Galería',
    albums: 'Álbumes',
    upload: 'Subir Fotos',
    admin: 'Admin',
    logout: 'Cerrar Sesión',
    login: 'Iniciar Sesión',
    
    // Home Page
    heroTitle: 'Tu Galería de Camiones',
    heroSubtitle: 'Organizada y Accesible',
    heroDescription: 'Sube, organiza y gestiona todas tus fotos de camiones en un solo lugar. Accede desde cualquier dispositivo, en cualquier momento.',
    uploadPhotos: 'Subir Fotos',
    viewGallery: 'Ver Galería',
    viewAlbums: 'Ver Álbumes',
    whyChoose: '¿Por qué elegir TruckGallery?',
    whyChooseSubtitle: 'Diseñado específicamente para entusiastas y profesionales del mundo de los camiones',
    
    // Stats
    photosUploaded: 'Fotos Subidas',
    activeUsers: 'Usuarios Activos',
    categories: 'Categorías',
    // Albums
    myAlbums: 'Mis Álbumes',
    organizePhotos: 'Organiza tus fotos en colecciones temáticas',
    createAlbum: 'Crear Álbum',
    createNewAlbum: 'Crear Nuevo Álbum',
    albumName: 'Nombre del álbum',
    albumNamePlaceholder: 'Ej: Flota de invierno 2024',
    searchAlbums: 'Buscar álbumes...',
    
    // Albums (Portuguese)
    myAlbums: 'Meus Álbuns',
    organizePhotos: 'Organize suas fotos em coleções temáticas',
    createAlbum: 'Criar Álbum',
    createNewAlbum: 'Criar Novo Álbum',
    albumName: 'Nome do álbum',
    albumNamePlaceholder: 'Ex: Frota de inverno 2024',
    searchAlbums: 'Buscar álbuns...',
    
    // Features
    easyUpload: 'Subida Fácil',
    easyUploadDesc: 'Sube múltiples fotos de una vez con nuestra interfaz intuitiva',
    smartOrganization: 'Organización Smart',
    smartOrganizationDesc: 'Organiza tus fotos por categorías automáticamente',
    customAlbums: 'Organización Avanzada',
    customAlbumsDesc: 'Organiza tus fotos por marcas y categorías específicas',
    secureStorage: 'Almacenamiento Seguro',
    secureStorageDesc: 'Tus fotos están protegidas con tecnología de última generación',
    
    // Gallery
    photoGallery: 'Galería de Fotos',
    exploreCollection: 'Explora y gestiona tu colección de fotos de camiones',
    searchPlaceholder: 'Buscar por título o etiqueta...',
    allCategories: 'Todas las categorías',
    showing: 'Mostrando',
    of: 'de',
    photos: 'fotos',
    noPhotosFound: 'No se encontraron fotos',
    adjustFilters: 'Intenta ajustar tus filtros de búsqueda',
    
    // Albums
    myAlbums: 'Mis Álbumes',
    organizePhotos: 'Organiza tus fotos en colecciones temáticas',
    createAlbum: 'Crear Álbum',
    createNewAlbum: 'Crear Nuevo Álbum',
    albumName: 'Nombre del álbum',
    albumNamePlaceholder: 'Ej: Flota de invierno 2024',
    description: 'Descripción (opcional)',
    descriptionPlaceholder: 'Describe el contenido del álbum',
    cancel: 'Cancelar',
    searchAlbums: 'Buscar álbumes...',
    totalAlbums: 'Álbumes Totales',
    organizedPhotos: 'Fotos Organizadas',
    averagePerAlbum: 'Promedio por Álbum',
    albums: 'álbumes',
    noAlbums: 'Aún no tienes álbumes',
    noAlbumsFound: 'No se encontraron álbumes',
    createFirstAlbum: 'Crea tu primer álbum para organizar tus fotos',
    openAlbum: 'Abrir Álbum',
    
    // Upload
    uploadTitle: 'Subir Fotos',
    uploadSubtitle: 'Arrastra y suelta tus fotos o selecciona archivos desde tu dispositivo',
    dragPhotosHere: 'Arrastra tus fotos aquí',
    selectFiles: 'o haz clic para seleccionar archivos desde tu dispositivo',
    selectFilesBtn: 'Seleccionar Archivos',
    supportedFormats: 'Formatos soportados: JPG, PNG, GIF, WebP (Máx. 10MB por archivo)',
    filesSelected: 'Archivos Seleccionados',
    clearAll: 'Limpiar Todo',
    uploading: 'Subiendo...',
    uploadFiles: 'Subir Fotos',
    uploadingFiles: 'Subiendo archivos...',
    title: 'Título',
    titlePlaceholder: 'Título de la foto',
    category: 'Categoría',
    selectCategory: 'Seleccionar',
    subcategory: 'Subcategoría',
    selectSubcategory: 'Seleccionar subcategoría',
    tags: 'Etiquetas',
    tagsPlaceholder: 'Ej: nuevo, rojo, 2024',
    availableCategories: 'Categorías Disponibles',
    
    // Categories
    scania: 'Scania',
    volvo: 'Volvo',
    mercedesBenz: 'Mercedes Benz',
    volkswagen: 'Volkswagen',
    iveco: 'Iveco',
    daf: 'DAF',
    kia: 'Kia',
    uncategorized: 'Sin Categoría',
    
    // Subcategories
    series: 'Series',
    model: 'Modelo',
    year: 'Año',
    
    // Footer
    footerDescription: 'Tu galería de fotos de camiones organizada y accesible desde cualquier dispositivo. Sube, organiza y comparte tus mejores capturas.',
    quickLinks: 'Enlaces Rápidos',
    contact: 'Contacto',
    allRightsReserved: 'Todos los derechos reservados.',
    
    // CTA
    readyToOrganize: '¿Listo para organizar tu colección?',
    startUploading: 'Comienza a subir tus fotos y organízalas por categorías en minutos',
    startNow: 'Empezar Ahora',
    
    // Auth
    adminOnly: 'Solo administradores pueden subir fotos',
    loginRequired: 'Debes iniciar sesión como administrador',
    viewMode: 'Modo Visualización',
    adminMode: 'Modo Administrador'
  },
  pt: {
    // Navigation
    home: 'Início',
    gallery: 'Galeria',
    albums: 'Álbuns',
    upload: 'Enviar Fotos',
    admin: 'Admin',
    logout: 'Sair',
    login: 'Entrar',
    
    // Home Page
    heroTitle: 'Sua Galeria de Caminhões',
    heroSubtitle: 'Organizada e Acessível',
    heroDescription: 'Faça upload, organize e gerencie todas suas fotos de caminhões em um só lugar. Acesse de qualquer dispositivo, a qualquer momento.',
    uploadPhotos: 'Enviar Fotos',
    viewGallery: 'Ver Galeria',
    viewAlbums: 'Ver Álbuns',
    whyChoose: 'Por que escolher TruckGallery?',
    whyChooseSubtitle: 'Projetado especificamente para entusiastas e profissionais do mundo dos caminhões',
    
    // Stats
    photosUploaded: 'Fotos Enviadas',
    activeUsers: 'Usuários Ativos',
    categories: 'Categorias',
    // Albums
    myAlbums: 'Meus Álbuns',
    organizePhotos: 'Organize suas fotos em coleções temáticas',
    createAlbum: 'Criar Álbum',
    createNewAlbum: 'Criar Novo Álbum',
    albumName: 'Nome do álbum',
    albumNamePlaceholder: 'Ex: Frota de inverno 2024',
    searchAlbums: 'Buscar álbuns...',
    
    // Features
    easyUpload: 'Upload Fácil',
    easyUploadDesc: 'Faça upload de múltiplas fotos de uma vez com nossa interface intuitiva',
    smartOrganization: 'Organização Inteligente',
    smartOrganizationDesc: 'Organize suas fotos por categorias automaticamente',
    customAlbums: 'Organização Avançada',
    customAlbumsDesc: 'Organize suas fotos por marcas e categorias específicas',
    secureStorage: 'Armazenamento Seguro',
    secureStorageDesc: 'Suas fotos estão protegidas com tecnologia de última geração',
    
    // Gallery
    photoGallery: 'Galeria de Fotos',
    exploreCollection: 'Explore e gerencie sua coleção de fotos de caminhões',
    searchPlaceholder: 'Buscar por título ou tag...',
    allCategories: 'Todas as categorias',
    showing: 'Mostrando',
    of: 'de',
    photos: 'fotos',
    noPhotosFound: 'Nenhuma foto encontrada',
    adjustFilters: 'Tente ajustar seus filtros de busca',
    
    // Albums
    myAlbums: 'Meus Álbuns',
    organizePhotos: 'Organize suas fotos em coleções temáticas',
    createAlbum: 'Criar Álbum',
    createNewAlbum: 'Criar Novo Álbum',
    albumName: 'Nome do álbum',
    albumNamePlaceholder: 'Ex: Frota de inverno 2024',
    description: 'Descrição (opcional)',
    descriptionPlaceholder: 'Descreva o conteúdo do álbum',
    cancel: 'Cancelar',
    searchAlbums: 'Buscar álbuns...',
    totalAlbums: 'Total de Álbuns',
    organizedPhotos: 'Fotos Organizadas',
    averagePerAlbum: 'Média por Álbum',
    albums: 'álbuns',
    noAlbums: 'Você ainda não tem álbuns',
    noAlbumsFound: 'Nenhum álbum encontrado',
    createFirstAlbum: 'Crie seu primeiro álbum para organizar suas fotos',
    openAlbum: 'Abrir Álbum',
    
    // Upload
    uploadTitle: 'Enviar Fotos',
    uploadSubtitle: 'Arraste e solte suas fotos ou selecione arquivos do seu dispositivo',
    dragPhotosHere: 'Arraste suas fotos aqui',
    selectFiles: 'ou clique para selecionar arquivos do seu dispositivo',
    selectFilesBtn: 'Selecionar Arquivos',
    supportedFormats: 'Formatos suportados: JPG, PNG, GIF, WebP (Máx. 10MB por arquivo)',
    filesSelected: 'Arquivos Selecionados',
    clearAll: 'Limpar Tudo',
    uploading: 'Enviando...',
    uploadFiles: 'Enviar Fotos',
    uploadingFiles: 'Enviando arquivos...',
    title: 'Título',
    titlePlaceholder: 'Título da foto',
    category: 'Categoria',
    selectCategory: 'Selecionar',
    subcategory: 'Subcategoria',
    selectSubcategory: 'Selecionar subcategoria',
    tags: 'Tags',
    tagsPlaceholder: 'Ex: novo, vermelho, 2024',
    availableCategories: 'Categorias Disponíveis',
    
    // Categories
    scania: 'Scania',
    volvo: 'Volvo',
    mercedesBenz: 'Mercedes Benz',
    volkswagen: 'Volkswagen',
    iveco: 'Iveco',
    daf: 'DAF',
    kia: 'Kia',
    uncategorized: 'Sem Categoria',
    
    // Subcategories
    series: 'Séries',
    model: 'Modelo',
    year: 'Ano',
    
    // Footer
    footerDescription: 'Sua galeria de fotos de caminhões organizada e acessível de qualquer dispositivo. Faça upload, organize e compartilhe suas melhores capturas.',
    quickLinks: 'Links Rápidos',
    contact: 'Contato',
    allRightsReserved: 'Todos os direitos reservados.',
    
    // CTA
    readyToOrganize: 'Pronto para organizar sua coleção?',
    startUploading: 'Comece a enviar suas fotos e organizá-las por categorias em minutos',
    startNow: 'Começar Agora',
    
    // Auth
    adminOnly: 'Apenas administradores podem enviar fotos',
    loginRequired: 'Você deve fazer login como administrador',
    viewMode: 'Modo Visualização',
    adminMode: 'Modo Administrador'
  }
};

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem('language') || 'es';
  });

  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  const t = (key) => {
    return translations[language][key] || key;
  };

  const changeLanguage = (newLanguage) => {
    setLanguage(newLanguage);
  };

  return (
    <LanguageContext.Provider value={{ language, changeLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};