import { http, HttpResponse } from 'msw';

export const userHandlers = [
  // GET /api/me - Récupérer le profil utilisateur
  http.get('/api/me', () => {
    return HttpResponse.json({
      id: '1',
      username: 'demo_user',
      email: 'demo@myshop.com',
      fullName: 'Jean Dupont',
      defaultAddress: {
        street: '123 Rue de la Paix',
        city: 'Paris',
        postalCode: '75001',
        country: 'France'
      },
      preferences: {
        newsletter: true,
        defaultMinRating: 3
      }
    });
  }),

  // PATCH /api/me - Mettre à jour le profil/préférences
  http.patch('/api/me', async ({ request }) => {
    const updates = await request.json();
    console.log('🔄 Mise à jour du profil:', updates);
    
    return HttpResponse.json({
      success: true,
      message: 'Profil mis à jour avec succès'
    });
  }),

  // GET /api/me/orders - Liste des commandes de l'utilisateur
  http.get('/api/me/orders', () => {
    return HttpResponse.json([
      {
        id: 'ORD-001',
        date: '2024-12-10T10:30:00Z',
        total: 1548.99,
        status: 'livree',
        itemCount: 3
      },
      {
        id: 'ORD-002',
        date: '2024-11-28T15:20:00Z',
        total: 299.99,
        status: 'en_cours',
        itemCount: 2
      },
      {
        id: 'ORD-003',
        date: '2024-11-15T08:45:00Z',
        total: 89.99,
        status: 'expediee',
        itemCount: 1
      }
    ]);
  }),

  // GET /api/orders/:id - Détail complet d'une commande
  http.get('/api/orders/:id', ({ params }) => {
    const { id } = params;
    
    // Simuler différentes commandes
    const orderDetails: Record<string, any> = {
      'ORD-001': {
        id: 'ORD-001',
        date: '2024-12-10T10:30:00Z',
        status: 'livree',
        user: {
          name: 'Jean Dupont',
          email: 'demo@myshop.com'
        },
        items: [
          {
            productId: '1',
            name: 'Laptop Pro 15"',
            quantity: 1,
            price: 1299,
            image: 'laptop.jpg'
          },
          {
            productId: '2',
            name: 'Wireless Mouse',
            quantity: 2,
            price: 49,
            image: 'mouse.jpg'
          },
          {
            productId: '4',
            name: 'USB-C Hub',
            quantity: 1,
            price: 79,
            image: 'hub.jpg'
          }
        ],
        address: {
          street: '123 Rue de la Paix',
          city: 'Paris',
          postalCode: '75001',
          country: 'France'
        },
        subtotal: 1476,
        shipping: 15,
        taxes: 295.2,
        discount: 0,
        total: 1786.2
      },
      'ORD-002': {
        id: 'ORD-002',
        date: '2024-11-28T15:20:00Z',
        status: 'en_cours',
        user: {
          name: 'Jean Dupont',
          email: 'demo@myshop.com'
        },
        items: [
          {
            productId: '5',
            name: 'Webcam HD',
            quantity: 1,
            price: 89,
            image: 'webcam.jpg'
          },
          {
            productId: '3',
            name: 'Mechanical Keyboard',
            quantity: 1,
            price: 129,
            image: 'keyboard.jpg'
          }
        ],
        address: {
          street: '123 Rue de la Paix',
          city: 'Paris',
          postalCode: '75001',
          country: 'France'
        },
        subtotal: 218,
        shipping: 15,
        taxes: 43.6,
        discount: 0,
        total: 276.6
      }
    };

    const order = orderDetails[id as string] || {
      id,
      error: 'Commande non trouvée'
    };

    return HttpResponse.json(order);
  })
];