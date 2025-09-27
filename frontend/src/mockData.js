export const mockPhotos = [
  {
    id: 1,
    url: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400',
    title: 'Scania R Series 2024',
    category: 'scania',
    subcategory: 'R Series',
    dateUploaded: '2024-01-15',
    tags: ['scania', 'r-series', '2024', 'heavy-duty']
  },
  {
    id: 2,
    url: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=400',
    title: 'Volvo FH16 750',
    category: 'volvo',
    subcategory: 'FH Series',
    dateUploaded: '2024-01-14',
    tags: ['volvo', 'fh16', '750hp', 'premium']
  },
  {
    id: 3,
    url: 'https://images.unsplash.com/photo-1566473965997-3de9c817e938?w=400',
    title: 'Mercedes-Benz Actros',
    category: 'mercedesBenz',
    subcategory: 'Actros',
    dateUploaded: '2024-01-13',
    tags: ['mercedes', 'actros', 'german', 'premium']
  },
  {
    id: 4,
    url: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?w=400',
    title: 'Volkswagen Constellation',
    category: 'volkswagen',
    subcategory: 'Constellation',
    dateUploaded: '2024-01-12',
    tags: ['volkswagen', 'constellation', 'brazil', 'medium']
  },
  {
    id: 5,
    url: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400',
    title: 'Iveco Daily',
    category: 'iveco',
    subcategory: 'Daily',
    dateUploaded: '2024-01-11',
    tags: ['iveco', 'daily', 'light', 'commercial']
  },
  {
    id: 6,
    url: 'https://images.unsplash.com/photo-1520175480921-4edfa2983e0f?w=400',
    title: 'DAF XF',
    category: 'daf',
    subcategory: 'XF Series',
    dateUploaded: '2024-01-10',
    tags: ['daf', 'xf', 'euro6', 'efficient']
  },
  {
    id: 7,
    url: 'https://images.unsplash.com/photo-1586521995568-39abaa0c2311?w=400',
    title: 'Kia Bongo',
    category: 'kia',
    subcategory: 'Bongo',
    dateUploaded: '2024-01-09',
    tags: ['kia', 'bongo', 'korean', 'light']
  },
  {
    id: 8,
    url: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=400',
    title: 'Camión sin clasificar',
    category: 'uncategorized',
    subcategory: '',
    dateUploaded: '2024-01-08',
    tags: ['unknown', 'generic', 'unbranded']
  }
];

export const mockCategories = [
  { 
    id: 1, 
    key: 'scania', 
    name: 'Scania', 
    count: 15, 
    color: '#003d7a',
    subcategories: ['R Series', 'S Series', 'P Series', 'G Series', 'XT Series']
  },
  { 
    id: 2, 
    key: 'volvo', 
    name: 'Volvo', 
    count: 12, 
    color: '#004f9f',
    subcategories: ['FH Series', 'FM Series', 'FMX Series', 'FL Series', 'VNL Series']
  },
  { 
    id: 3, 
    key: 'mercedesBenz', 
    name: 'Mercedes Benz', 
    count: 18, 
    color: '#333333',
    subcategories: ['Actros', 'Arocs', 'Atego', 'Antos', 'Econic']
  },
  { 
    id: 4, 
    key: 'volkswagen', 
    name: 'Volkswagen', 
    count: 8, 
    color: '#00b4d8',
    subcategories: ['Constellation', 'Delivery', 'Worker', 'Meteor', 'Robust']
  },
  { 
    id: 5, 
    key: 'iveco', 
    name: 'Iveco', 
    count: 10, 
    color: '#c41e3a',
    subcategories: ['Daily', 'Eurocargo', 'Stralis', 'Trakker', 'S-Way']
  },
  { 
    id: 6, 
    key: 'daf', 
    name: 'DAF', 
    count: 7, 
    color: '#0066cc',
    subcategories: ['XF Series', 'CF Series', 'LF Series', 'XG Series', 'XD Series']
  },
  { 
    id: 7, 
    key: 'kia', 
    name: 'Kia', 
    count: 5, 
    color: '#bb162b',
    subcategories: ['Bongo', 'K2500', 'K2700', 'PU', 'Frontier']
  },
  { 
    id: 8, 
    key: 'uncategorized', 
    name: 'Sin Categoría', 
    count: 3, 
    color: '#6b7280',
    subcategories: []
  }
];

export const mockAlbums = [
  {
    id: 1,
    name: 'Flota Scania 2024',
    description: 'Nuevos camiones Scania adquiridos este año',
    photoCount: 24,
    coverPhoto: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400',
    createdDate: '2024-01-01',
    category: 'scania'
  },
  {
    id: 2,
    name: 'Camiones Volvo Premium',
    description: 'Serie premium de camiones Volvo',
    photoCount: 15,
    coverPhoto: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=400',
    createdDate: '2024-01-05',
    category: 'volvo'
  },
  {
    id: 3,
    name: 'Mercedes-Benz Actros',
    description: 'Colección de camiones Mercedes-Benz Actros',
    photoCount: 8,
    coverPhoto: 'https://images.unsplash.com/photo-1566473965997-3de9c817e938?w=400',
    createdDate: '2024-01-10',
    category: 'mercedesBenz'
  },
  {
    id: 4,
    name: 'Nuevas Adquisiciones',
    description: 'Últimos camiones añadidos a la flota',
    photoCount: 12,
    coverPhoto: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?w=400',
    createdDate: '2024-01-12',
    category: 'mixed'
  }
];