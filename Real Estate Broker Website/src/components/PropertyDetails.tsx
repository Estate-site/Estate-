import { useParams, Link } from 'react-router-dom';
import { Property } from '../App';
import { ArrowLeft, MapPin, Phone, MessageCircle, ExternalLink } from 'lucide-react';
import { ImageSlider } from './ImageSlider';

interface PropertyDetailsProps {
  properties: Property[];
}

export function PropertyDetails({ properties }: PropertyDetailsProps) {
  const { id } = useParams();
  const property = properties.find(p => p.id === id);

  if (!property) {
    return (
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 py-8 md:py-12">
        <p className="text-gray-600">Property not found.</p>
      </div>
    );
  }

  const whatsappNumber = '1234567890';
  const phoneNumber = '+1234567890';
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(property.address)}`;

  return (
    <div className="max-w-[1440px] mx-auto px-4 md:px-8 py-8 md:py-12">
      <Link 
        to="/properties" 
        className="inline-flex items-center gap-2 text-gray-600 hover:text-[#3A57E8] mb-4 md:mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Properties
      </Link>

      {/* Banner Image Slider */}
      <div className="mb-6 md:mb-8 rounded-lg overflow-hidden relative">
        {property.sold && (
          <div className="absolute top-6 right-6 z-10 bg-red-600 text-white px-6 py-3 rounded-lg shadow-lg text-lg">
            SOLD
          </div>
        )}
        <ImageSlider images={property.images} alt={property.name} height="h-[250px] md:h-[500px]" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-md p-6 md:p-8">
            <div className="mb-6">
              <span className="inline-block bg-[#3A57E8] text-white px-3 py-1 rounded text-sm mb-3">
                {property.type}
              </span>
              <h1 className="text-gray-900 mb-2">{property.name}</h1>
              <p className="text-[#3A57E8]">{property.price}</p>
            </div>

            <div className="mb-8">
              <h2 className="text-gray-900 mb-3">Description</h2>
              <p className="text-gray-600 leading-relaxed">
                {property.description}
              </p>
            </div>

            <div className="mb-8">
              <h2 className="text-gray-900 mb-3">Location</h2>
              <div className="flex items-start gap-2 mb-3">
                <MapPin className="w-5 h-5 text-gray-400 mt-0.5" />
                <span className="text-gray-600">{property.address}</span>
              </div>
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#3A57E8] hover:underline"
              >
                <ExternalLink className="w-4 h-4" />
                View on Google Maps
              </a>
            </div>
          </div>
        </div>

        {/* Sidebar - Contact Actions */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-md p-6 lg:sticky lg:top-8">
            <h3 className="text-gray-900 mb-4">Contact Us</h3>
            <p className="text-gray-600 text-sm mb-6">
              Interested in this property? Get in touch with us today!
            </p>
            
            <div className="space-y-3">
              <a
                href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`Hi, I'm interested in ${property.name}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full bg-[#25D366] text-white px-6 py-3 rounded-lg hover:bg-[#1fb855] transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp
              </a>

              <a
                href={`tel:${phoneNumber}`}
                className="flex items-center justify-center gap-2 w-full bg-[#3A57E8] text-white px-6 py-3 rounded-lg hover:bg-[#2d45c7] transition-colors"
              >
                <Phone className="w-5 h-5" />
                Call Now
              </a>

              <Link
                to="/contact"
                className="flex items-center justify-center gap-2 w-full bg-white text-[#3A57E8] border-2 border-[#3A57E8] px-6 py-3 rounded-lg hover:bg-[#3A57E8] hover:text-white transition-colors"
              >
                Send Message
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}