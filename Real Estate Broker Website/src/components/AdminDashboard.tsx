import { useState } from 'react';
import { Plus, Edit, Trash2, X, Upload, CheckCircle } from 'lucide-react';
import { Property } from '../App';
import { ImageSlider } from './ImageSlider';

interface AdminDashboardProps {
  properties: Property[];
  addProperty: (property: Property) => void;
  updateProperty: (id: string, property: Property) => void;
  deleteProperty: (id: string) => void;
  toggleSoldStatus: (id: string) => void;
}

export function AdminDashboard({
  properties,
  addProperty,
  updateProperty,
  deleteProperty,
  toggleSoldStatus,
}: AdminDashboardProps) {
  const [activeView, setActiveView] = useState<'list' | 'add' | 'edit'>('list');
  const [editingProperty, setEditingProperty] = useState<Property | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    type: 'Flat' as Property['type'],
    price: '',
    description: '',
    address: '',
    images: [] as string[],
  });

  const resetForm = () => {
    setFormData({
      name: '',
      type: 'Flat',
      price: '',
      description: '',
      address: '',
      images: [],
    });
    setEditingProperty(null);
  };

  const handleAddProperty = () => {
    setActiveView('add');
    resetForm();
  };

  const handleEditProperty = (property: Property) => {
    setEditingProperty(property);
    setFormData({
      name: property.name,
      type: property.type,
      price: property.price,
      description: property.description,
      address: property.address,
      images: property.images,
    });
    setActiveView('edit');
  };

  const handleDeleteProperty = (id: string) => {
    if (window.confirm('Are you sure you want to delete this property?')) {
      deleteProperty(id);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.images.length === 0) {
      alert('Please upload at least one image');
      return;
    }

    const propertyData: Property = {
      id: editingProperty?.id || Date.now().toString(),
      name: formData.name,
      type: formData.type,
      price: formData.price,
      description: formData.description,
      address: formData.address,
      images: formData.images,
      sold: editingProperty?.sold || false,
    };

    if (editingProperty) {
      updateProperty(editingProperty.id, propertyData);
    } else {
      addProperty(propertyData);
    }

    setActiveView('list');
    resetForm();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const fileArray = Array.from(files);
    
    // Validate files
    for (const file of fileArray) {
      if (file.size > 5 * 1024 * 1024) {
        alert(`${file.name} is too large. Max file size is 5MB`);
        return;
      }
      if (!file.type.startsWith('image/')) {
        alert(`${file.name} is not an image file`);
        return;
      }
    }

    // Convert all files to base64
    const promises = fileArray.map(file => {
      return new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          resolve(reader.result as string);
        };
        reader.readAsDataURL(file);
      });
    });

    Promise.all(promises).then(results => {
      setFormData({
        ...formData,
        images: [...formData.images, ...results],
      });
    });
  };

  const removeImage = (index: number) => {
    setFormData({
      ...formData,
      images: formData.images.filter((_, i) => i !== index),
    });
  };

  return (
    <div className="max-w-[1440px] mx-auto px-4 md:px-8 py-8 md:py-12">
      <h1 className="text-gray-900 mb-6 md:mb-8">Admin Dashboard</h1>

      {/* Action Buttons */}
      {activeView === 'list' && (
        <div className="flex flex-col sm:flex-row gap-3 md:gap-4 mb-6 md:mb-8">
          <button
            onClick={handleAddProperty}
            className="flex items-center justify-center gap-2 bg-[#3A57E8] text-white px-4 md:px-6 py-3 rounded-lg hover:bg-[#2d45c7] transition-colors"
          >
            <Plus className="w-5 h-5" />
            Add Property
          </button>
          <button
            className="flex items-center justify-center gap-2 bg-white text-gray-700 border border-gray-300 px-4 md:px-6 py-3 rounded-lg hover:border-[#3A57E8] hover:text-[#3A57E8] transition-colors"
            disabled
          >
            <Edit className="w-5 h-5" />
            Edit Property
          </button>
          <button
            className="flex items-center justify-center gap-2 bg-white text-gray-700 border border-gray-300 px-4 md:px-6 py-3 rounded-lg hover:border-red-500 hover:text-red-500 transition-colors"
            disabled
          >
            <Trash2 className="w-5 h-5" />
            Delete Property
          </button>
        </div>
      )}

      {/* Property List View */}
      {activeView === 'list' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
          {properties.map((property) => (
            <div key={property.id} className="bg-white rounded-lg shadow-md overflow-hidden">
              <ImageSlider
                images={property.images}
                alt={property.name}
                height="h-[150px]"
              />
              <div className="p-4">
                <h3 className="text-gray-900 text-sm mb-1 truncate">{property.name}</h3>
                <p className="text-[#3A57E8] text-sm mb-2">{property.price}</p>
                <p className="text-gray-600 text-xs mb-3 truncate">{property.type}</p>
                {property.sold && (
                  <div className="mb-3">
                    <span className="inline-block bg-green-100 text-green-700 px-2 py-1 rounded text-xs">
                      Sold
                    </span>
                  </div>
                )}
                <div className="flex flex-col gap-2">
                  <button
                    onClick={() => handleEditProperty(property)}
                    className="flex items-center justify-center gap-1 bg-gray-100 text-gray-700 px-3 py-2 rounded text-xs hover:bg-gray-200 transition-colors"
                  >
                    <Edit className="w-3 h-3" />
                    Edit
                  </button>
                  <button
                    onClick={() => toggleSoldStatus(property.id)}
                    className={`flex items-center justify-center gap-1 px-3 py-2 rounded text-xs transition-colors ${
                      property.sold
                        ? 'bg-yellow-50 text-yellow-700 hover:bg-yellow-100'
                        : 'bg-green-50 text-green-700 hover:bg-green-100'
                    }`}
                  >
                    <CheckCircle className="w-3 h-3" />
                    {property.sold ? 'Mark Available' : 'Mark as Sold'}
                  </button>
                  <button
                    onClick={() => handleDeleteProperty(property.id)}
                    className="flex items-center justify-center gap-1 bg-red-50 text-red-600 px-3 py-2 rounded text-xs hover:bg-red-100 transition-colors"
                  >
                    <Trash2 className="w-3 h-3" />
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}

          {properties.length === 0 && (
            <div className="col-span-1 sm:col-span-2 lg:col-span-3 xl:col-span-4 text-center py-12 text-gray-500">
              No properties yet. Add your first property!
            </div>
          )}
        </div>
      )}

      {/* Add/Edit Property Form */}
      {(activeView === 'add' || activeView === 'edit') && (
        <div className="bg-white rounded-lg shadow-md p-6 md:p-8 max-w-3xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-gray-900">
              {activeView === 'add' ? 'Add New Property' : 'Edit Property'}
            </h2>
            <button
              onClick={() => {
                setActiveView('list');
                resetForm();
              }}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-gray-700 mb-2">
                Property Name *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3A57E8] focus:border-transparent"
                placeholder="e.g., Luxury Apartment in Downtown"
              />
            </div>

            <div>
              <label htmlFor="type" className="block text-gray-700 mb-2">
                Property Type *
              </label>
              <select
                id="type"
                name="type"
                value={formData.type}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3A57E8] focus:border-transparent"
              >
                <option value="Flat">Flat</option>
                <option value="Bungalow">Bungalow</option>
                <option value="Farmhouse">Farmhouse</option>
                <option value="Commercial Space">Commercial Space</option>
              </select>
            </div>

            <div>
              <label htmlFor="price" className="block text-gray-700 mb-2">
                Price *
              </label>
              <input
                type="text"
                id="price"
                name="price"
                value={formData.price}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3A57E8] focus:border-transparent"
                placeholder="e.g., $450,000"
              />
            </div>

            <div>
              <label htmlFor="description" className="block text-gray-700 mb-2">
                Description *
              </label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                required
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3A57E8] focus:border-transparent resize-none"
                placeholder="Describe the property..."
              />
            </div>

            <div>
              <label htmlFor="address" className="block text-gray-700 mb-2">
                Address *
              </label>
              <input
                type="text"
                id="address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3A57E8] focus:border-transparent"
                placeholder="Full address including city and state"
              />
            </div>

            <div>
              <label htmlFor="image" className="block text-gray-700 mb-2">
                Upload Images *
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 hover:border-[#3A57E8] transition-colors">
                <input
                  type="file"
                  id="image"
                  accept="image/*"
                  onChange={handleImageUpload}
                  required={activeView === 'add' && formData.images.length === 0}
                  className="hidden"
                  multiple
                />
                <label
                  htmlFor="image"
                  className="cursor-pointer block"
                >
                  {formData.images.length > 0 ? (
                    <div className="relative">
                      <ImageSlider
                        images={formData.images}
                        alt="Property preview"
                        height="h-[200px]"
                      />
                      <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-20 transition-all rounded-lg flex items-center justify-center">
                        <Upload className="w-8 h-8 text-white opacity-0 hover:opacity-100 transition-opacity" />
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center py-12">
                      <Upload className="w-12 h-12 text-gray-400 mb-3" />
                      <p className="text-gray-600 mb-1">Click to upload images</p>
                      <p className="text-gray-400 text-sm">PNG, JPG, JPEG (Max 5MB each)</p>
                      <p className="text-gray-400 text-xs mt-1">You can select multiple images at once</p>
                    </div>
                  )}
                </label>
              </div>
              {formData.images.length > 0 && (
                <div className="mt-4">
                  <h3 className="text-gray-700 mb-2">Uploaded Images:</h3>
                  <div className="flex gap-4 flex-wrap">
                    {formData.images.map((image, index) => (
                      <div key={index} className="relative">
                        <img
                          src={image}
                          alt={`Uploaded ${index + 1}`}
                          className="w-20 h-20 object-cover rounded-lg"
                        />
                        <button
                          type="button"
                          onClick={() => removeImage(index)}
                          className="absolute -top-2 -right-2 bg-red-500 text-white p-1 rounded-full hover:bg-red-600 transition-colors"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="flex gap-4 pt-4">
              <button
                type="submit"
                className="flex-1 bg-[#3A57E8] text-white px-6 py-3 rounded-lg hover:bg-[#2d45c7] transition-colors"
              >
                {activeView === 'add' ? 'Add Property' : 'Update Property'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveView('list');
                  resetForm();
                }}
                className="flex-1 bg-white text-gray-700 border border-gray-300 px-6 py-3 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}