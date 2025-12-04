import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState } from 'react';
import { Header } from './components/Header';
import { Home } from './components/Home';
import { Properties } from './components/Properties';
import { PropertyDetails } from './components/PropertyDetails';
import { Contact } from './components/Contact';
import { AdminLogin } from './components/AdminLogin';
import { AdminDashboard } from './components/AdminDashboard';
import { WhatsAppButton } from './components/WhatsAppButton';
import { Footer } from './components/Footer';

export interface Property {
  id: string;
  name: string;
  type: 'Flat' | 'Bungalow' | 'Farmhouse' | 'Commercial Space';
  price: string;
  description: string;
  address: string;
  images: string[];
  sold: boolean;
}

function App() {
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [properties, setProperties] = useState<Property[]>([
    {
      id: '1',
      name: 'Luxury Apartment in Downtown',
      type: 'Flat',
      price: '$450,000',
      description: 'Beautiful 3-bedroom apartment with modern amenities and stunning city views.',
      address: '123 Main Street, Downtown, New York, NY 10001',
      images: [
        'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1638454668466-e8dbd5462f20?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
        'https://images.unsplash.com/photo-1614115863913-b04024ec4ed1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      ],
      sold: false,
    },
    {
      id: '2',
      name: 'Modern Villa with Pool',
      type: 'Bungalow',
      price: '$1,200,000',
      description: 'Spacious 5-bedroom villa with private pool, garden, and garage.',
      address: '456 Oak Avenue, Suburbia, CA 90210',
      images: [
        'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1668957065301-bc8cc8691c5f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
        'https://images.unsplash.com/photo-1587392568439-5d647cbaf6ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      ],
      sold: false,
    },
    {
      id: '3',
      name: 'Country Estate with Land',
      type: 'Farmhouse',
      price: '$850,000',
      description: 'Charming farmhouse on 10 acres with barn and fruit orchards.',
      address: '789 Country Road, Countryside, TX 75001',
      images: [
        'https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1760806699770-881125c36efd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      ],
      sold: false,
    },
    {
      id: '4',
      name: 'Prime Office Space',
      type: 'Commercial Space',
      price: '$2,500,000',
      description: 'Modern office building in business district, 10,000 sq ft.',
      address: '321 Business Blvd, Financial District, IL 60601',
      images: [
        'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      ],
      sold: false,
    },
    {
      id: '5',
      name: 'Penthouse Suite',
      type: 'Flat',
      price: '$950,000',
      description: 'Exclusive penthouse with panoramic views and luxury finishes.',
      address: '555 Sky Tower, Uptown, NY 10022',
      images: [
        'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1638454668466-e8dbd5462f20?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      ],
      sold: false,
    },
    {
      id: '6',
      name: 'Beachfront Bungalow',
      type: 'Bungalow',
      price: '$1,800,000',
      description: 'Stunning beachfront property with direct ocean access.',
      address: '888 Ocean Drive, Miami Beach, FL 33139',
      images: [
        'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1587392568439-5d647cbaf6ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      ],
      sold: false,
    },
  ]);

  const addProperty = (property: Property) => {
    setProperties([...properties, property]);
  };

  const updateProperty = (id: string, updatedProperty: Property) => {
    setProperties(properties.map(p => p.id === id ? updatedProperty : p));
  };

  const deleteProperty = (id: string) => {
    setProperties(properties.filter(p => p.id !== id));
  };

  const toggleSoldStatus = (id: string) => {
    setProperties(properties.map(p => 
      p.id === id ? { ...p, sold: !p.sold } : p
    ));
  };

  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Header isAdminLoggedIn={isAdminLoggedIn} setIsAdminLoggedIn={setIsAdminLoggedIn} />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home properties={properties} />} />
            <Route path="/properties" element={<Properties properties={properties} />} />
            <Route path="/properties/:id" element={<PropertyDetails properties={properties} />} />
            <Route path="/contact" element={<Contact />} />
            <Route 
              path="/admin/login" 
              element={<AdminLogin setIsAdminLoggedIn={setIsAdminLoggedIn} />} 
            />
            <Route 
              path="/admin/dashboard" 
              element={
                isAdminLoggedIn ? (
                  <AdminDashboard 
                    properties={properties}
                    addProperty={addProperty}
                    updateProperty={updateProperty}
                    deleteProperty={deleteProperty}
                    toggleSoldStatus={toggleSoldStatus}
                  />
                ) : (
                  <Navigate to="/admin/login" replace />
                )
              } 
            />
          </Routes>
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </Router>
  );
}

export default App;