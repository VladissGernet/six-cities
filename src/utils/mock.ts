import type { Offers } from '../types/offers';

const CITY_LOCATIONS = {
  Paris: {
    latitude: 48.8566,
    longitude: 2.3522,
    zoom: 8,
  },
  Cologne: {
    latitude: 50.9375,
    longitude: 6.9603,
    zoom: 8,
  },
  Brussels: {
    latitude: 50.8503,
    longitude: 4.3517,
    zoom: 8,
  },
  Amsterdam: {
    latitude: 52.3676,
    longitude: 4.9041,
    zoom: 8,
  },
  Hamburg: {
    latitude: 53.5511,
    longitude: 9.9937,
    zoom: 8,
  },
  Dusseldorf: {
    latitude: 51.2277,
    longitude: 6.7735,
    zoom: 8,
  },
};

const GOODS = [
  'Heating',
  'Kitchen',
  'Cable TV',
  'Washing machine',
  'Coffee machine',
  'Dishwasher',
  'Fridge',
  'Wi-Fi',
];

const MOCK_SELECTED_OFFER = {
  id: '47821abc-89de-4dda-9bd6-1734a7c18957',
  title: 'Perfectly located Castro',
  description:
    'Relax, rejuvenate and unplug in this ultimate rustic getaway experience in the country. In our beautiful screened Pondhouse, you can gaze at the stars and listen to the sounds of nature from your cozy warm bed.',
  type: 'apartment',
  price: 114,
  images: [
    'https://16.design.htmlacademy.pro/static/hotel/2.jpg',
    'https://16.design.htmlacademy.pro/static/hotel/1.jpg',
    'https://16.design.htmlacademy.pro/static/hotel/20.jpg',
    'https://16.design.htmlacademy.pro/static/hotel/3.jpg',
    'https://16.design.htmlacademy.pro/static/hotel/7.jpg',
    'https://16.design.htmlacademy.pro/static/hotel/6.jpg',
  ],
  city: {
    name: 'Paris',
    location: {
      latitude: 48.85661,
      longitude: 2.351499,
      zoom: 13,
    },
  },
  location: {
    latitude: 48.858610000000006,
    longitude: 2.330499,
    zoom: 16,
  },
  goods: [
    'Washing machine',
    'Fridge',
    'Towels',
    'Washer',
    'Coffee machine',
    'Laptop friendly workspace',
    'Baby seat',
    'Air conditioning',
  ],
  host: {
    isPro: true,
    name: 'Angelina',
    avatarUrl:
      'https://16.design.htmlacademy.pro/static/host/avatar-angelina.jpg',
  },
  isPremium: false,
  isFavorite: false,
  rating: 4.4,
  bedrooms: 3,
  maxAdults: 3,
};

const MOCK_OFFERS: Offers = [
  {
    id: 'e274188c-5005-43b3-82e6-032177e7261c',
    title: 'The Joshua Tree House',
    type: 'hotel',
    price: 145,
    previewImage: 'https://16.design.htmlacademy.pro/static/hotel/1.jpg',
    city: {
      name: 'Paris',
      location: {
        latitude: 48.85661,
        longitude: 2.351499,
        zoom: 13,
      },
    },
    location: {
      latitude: 48.868610000000004,
      longitude: 2.342499,
      zoom: 16,
    },
    isFavorite: false,
    isPremium: true,
    rating: 1.6,
  },
  {
    id: '9e50e35f-1bb1-4c3a-857b-ec1589f7dd41',
    title: 'Waterfront with extraordinary view',
    type: 'house',
    price: 804,
    previewImage: 'https://16.design.htmlacademy.pro/static/hotel/18.jpg',
    city: {
      name: 'Paris',
      location: {
        latitude: 48.85661,
        longitude: 2.351499,
        zoom: 13,
      },
    },
    location: {
      latitude: 48.85761,
      longitude: 2.358499,
      zoom: 16,
    },
    isFavorite: false,
    isPremium: false,
    rating: 2.6,
  },
  {
    id: 'd1684aa2-6039-4bdf-8da2-b4359a350ec0',
    title: 'Canal View',
    type: 'apartment',
    price: 308,
    previewImage: 'https://16.design.htmlacademy.pro/static/hotel/8.jpg',
    city: {
      name: 'Brussels',
      location: {
        latitude: 50.846557,
        longitude: 4.351697,
        zoom: 13,
      },
    },
    location: {
      latitude: 50.854557,
      longitude: 4.364697,
      zoom: 16,
    },
    isFavorite: false,
    isPremium: false,
    rating: 4.2,
  },
  {
    id: 'e66e4bc4-e081-48d4-ad37-59e33879529e',
    title: 'Beautiful & luxurious apartment at great location',
    type: 'house',
    price: 379,
    previewImage: 'https://16.design.htmlacademy.pro/static/hotel/15.jpg',
    city: {
      name: 'Brussels',
      location: {
        latitude: 50.846557,
        longitude: 4.351697,
        zoom: 13,
      },
    },
    location: {
      latitude: 50.852557,
      longitude: 4.3376969999999995,
      zoom: 16,
    },
    isFavorite: true,
    isPremium: false,
    rating: 4.2,
  },
  {
    id: '5e14be99-ce36-43d0-9ea9-d16ee18fcd26',
    title: 'Penthouse, 4-5 rooms + 5 balconies',
    type: 'house',
    price: 558,
    previewImage: 'https://16.design.htmlacademy.pro/static/hotel/19.jpg',
    city: {
      name: 'Hamburg',
      location: {
        latitude: 53.550341,
        longitude: 10.000654,
        zoom: 13,
      },
    },
    location: {
      latitude: 53.574341000000004,
      longitude: 10.022654000000001,
      zoom: 16,
    },
    isFavorite: false,
    isPremium: true,
    rating: 3.6,
  },
];

const MOCK_GROUPED_OFFERS_RESULT = {
  Paris: [
    {
      id: 'e274188c-5005-43b3-82e6-032177e7261c',
      title: 'The Joshua Tree House',
      type: 'hotel',
      price: 145,
      previewImage: 'https://16.design.htmlacademy.pro/static/hotel/1.jpg',
      city: {
        name: 'Paris',
        location: {
          latitude: 48.85661,
          longitude: 2.351499,
          zoom: 13,
        },
      },
      location: {
        latitude: 48.868610000000004,
        longitude: 2.342499,
        zoom: 16,
      },
      isFavorite: false,
      isPremium: true,
      rating: 1.6,
    },
    {
      id: '9e50e35f-1bb1-4c3a-857b-ec1589f7dd41',
      title: 'Waterfront with extraordinary view',
      type: 'house',
      price: 804,
      previewImage: 'https://16.design.htmlacademy.pro/static/hotel/18.jpg',
      city: {
        name: 'Paris',
        location: {
          latitude: 48.85661,
          longitude: 2.351499,
          zoom: 13,
        },
      },
      location: {
        latitude: 48.85761,
        longitude: 2.358499,
        zoom: 16,
      },
      isFavorite: false,
      isPremium: false,
      rating: 2.6,
    },
  ],
  Brussels: [
    {
      id: 'd1684aa2-6039-4bdf-8da2-b4359a350ec0',
      title: 'Canal View',
      type: 'apartment',
      price: 308,
      previewImage: 'https://16.design.htmlacademy.pro/static/hotel/8.jpg',
      city: {
        name: 'Brussels',
        location: {
          latitude: 50.846557,
          longitude: 4.351697,
          zoom: 13,
        },
      },
      location: {
        latitude: 50.854557,
        longitude: 4.364697,
        zoom: 16,
      },
      isFavorite: false,
      isPremium: false,
      rating: 4.2,
    },
    {
      id: 'e66e4bc4-e081-48d4-ad37-59e33879529e',
      title: 'Beautiful & luxurious apartment at great location',
      type: 'house',
      price: 379,
      previewImage: 'https://16.design.htmlacademy.pro/static/hotel/15.jpg',
      city: {
        name: 'Brussels',
        location: {
          latitude: 50.846557,
          longitude: 4.351697,
          zoom: 13,
        },
      },
      location: {
        latitude: 50.852557,
        longitude: 4.3376969999999995,
        zoom: 16,
      },
      isFavorite: true,
      isPremium: false,
      rating: 4.2,
    },
  ],
  Hamburg: [
    {
      id: '5e14be99-ce36-43d0-9ea9-d16ee18fcd26',
      title: 'Penthouse, 4-5 rooms + 5 balconies',
      type: 'house',
      price: 558,
      previewImage: 'https://16.design.htmlacademy.pro/static/hotel/19.jpg',
      city: {
        name: 'Hamburg',
        location: {
          latitude: 53.550341,
          longitude: 10.000654,
          zoom: 13,
        },
      },
      location: {
        latitude: 53.574341000000004,
        longitude: 10.022654000000001,
        zoom: 16,
      },
      isFavorite: false,
      isPremium: true,
      rating: 3.6,
    },
  ],
};

const MOCK_FAVORITE_OFFERS = [
  {
    id: 'e66e4bc4-e081-48d4-ad37-59e33879529e',
    title: 'Beautiful & luxurious apartment at great location',
    type: 'house',
    price: 379,
    previewImage: 'https://16.design.htmlacademy.pro/static/hotel/15.jpg',
    city: {
      name: 'Brussels',
      location: {
        latitude: 50.846557,
        longitude: 4.351697,
        zoom: 13,
      },
    },
    location: {
      latitude: 50.852557,
      longitude: 4.3376969999999995,
      zoom: 16,
    },
    isFavorite: true,
    isPremium: false,
    rating: 4.2,
  },
];

export {
  CITY_LOCATIONS,
  GOODS,
  MOCK_OFFERS,
  MOCK_GROUPED_OFFERS_RESULT,
  MOCK_FAVORITE_OFFERS,
  MOCK_SELECTED_OFFER,
};
