import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import api from '../../../api/axios';

export default function HomePage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState({
    city: '', type: '', minPrice: '', maxPrice: '', bedrooms: '',
  });

  const { data: featured } = useQuery({
    queryKey: ['featuredProperties'],
    queryFn: () => api.get('/public/properties/featured').then(r => r.data.data),
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (search.city) params.set('city', search.city);
    if (search.type) params.set('type', search.type);
    if (search.minPrice) params.set('minPrice', search.minPrice);
    if (search.maxPrice) params.set('maxPrice', search.maxPrice);
    if (search.bedrooms) params.set('bedrooms', search.bedrooms);
    navigate(`/properties?${params.toString()}`);
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white py-24">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Find Your Perfect Property
          </h1>
          <p className="text-blue-200 text-lg mb-10">
            Professional property consultancy — buy, sell, rent with confidence
          </p>

          {/* Search Form */}
          <form onSubmit={handleSearch}
            className="bg-white rounded-2xl p-6 max-w-4xl mx-auto shadow-xl">
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              <input
                type="text"
                placeholder="City / Location"
                value={search.city}
                onChange={e => setSearch(s => ({ ...s, city: e.target.value }))}
                className="col-span-2 md:col-span-1 px-4 py-3 border border-gray-200 rounded-lg text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <select
                value={search.type}
                onChange={e => setSearch(s => ({ ...s, type: e.target.value }))}
                className="px-4 py-3 border border-gray-200 rounded-lg text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">All Types</option>
                {['APARTMENT','VILLA','PLOT','COMMERCIAL','HOUSE'].map(t => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
              <input
                type="number"
                placeholder="Min Price"
                value={search.minPrice}
                onChange={e => setSearch(s => ({ ...s, minPrice: e.target.value }))}
                className="px-4 py-3 border border-gray-200 rounded-lg text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="number"
                placeholder="Max Price"
                value={search.maxPrice}
                onChange={e => setSearch(s => ({ ...s, maxPrice: e.target.value }))}
                className="px-4 py-3 border border-gray-200 rounded-lg text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button type="submit"
                className="bg-blue-700 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-800 transition-colors">
                Search
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { label: 'Properties Listed', value: '500+' },
              { label: 'Happy Clients', value: '1200+' },
              { label: 'Cities Covered', value: '25+' },
              { label: 'Deals Closed', value: '800+' },
            ].map(s => (
              <div key={s.label}>
                <p className="text-3xl font-bold text-blue-700">{s.value}</p>
                <p className="text-gray-500 text-sm mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Featured Properties</h2>
              <p className="text-gray-500 mt-1">Handpicked properties for you</p>
            </div>
            <Link to="/properties"
              className="text-blue-700 font-medium text-sm hover:underline">
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured?.map((p: any) => (
              <PropertyCard key={p.id} property={p} />
            ))}
            {(!featured || featured.length === 0) && (
              <p className="text-gray-400 col-span-3 text-center py-12">
                No properties listed yet.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Our Services</h2>
          <p className="text-gray-500 mb-10">Everything you need for property transactions</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Buy Property', desc: 'Find your dream home from our curated listings with expert guidance', icon: '🏠' },
              { title: 'Sell Property', desc: 'Get the best price for your property with our wide network of buyers', icon: '💰' },
              { title: 'Rent Property', desc: 'Find the perfect rental or list your property for tenants', icon: '🔑' },
            ].map(s => (
              <div key={s.title} className="p-8 rounded-2xl border border-gray-100 hover:shadow-md transition-shadow">
                <div className="text-4xl mb-4">{s.icon}</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{s.title}</h3>
                <p className="text-gray-500 text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold mb-4">Ready to find your property?</h2>
          <p className="text-blue-200 mb-8">Join thousands of happy customers who found their dream property with PropConsult</p>
          <div className="flex gap-4 justify-center">
            <Link to="/properties"
              className="bg-white text-blue-700 px-6 py-3 rounded-lg font-medium hover:bg-blue-50">
              Browse Properties
            </Link>
            <Link to="/register"
              className="border border-white text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-600">
              Register Free
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function PropertyCard({ property }: { property: any }) {
  const navigate = useNavigate();
  return (
    <div
      onClick={() => navigate(`/properties/${property.id}`)}
      className="bg-white rounded-xl shadow-sm overflow-hidden cursor-pointer hover:shadow-md transition-shadow"
    >
      <div className="bg-gradient-to-br from-blue-100 to-blue-50 h-48 flex items-center justify-center">
        {property.images?.[0] ? (
          <img src={property.images[0].imageUrl} alt={property.title}
            className="w-full h-full object-cover" />
        ) : (
          <span className="text-5xl">🏠</span>
        )}
      </div>
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-semibold text-gray-900 text-sm">{property.title}</h3>
          <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
            {property.status}
          </span>
        </div>
        <p className="text-gray-500 text-xs mb-3">
          {property.locality}, {property.city}
        </p>
        <div className="flex justify-between items-center">
          <p className="text-blue-700 font-bold">₹{property.price?.toLocaleString()}</p>
          <div className="flex gap-3 text-xs text-gray-500">
            {property.bedrooms && <span>{property.bedrooms} BHK</span>}
            {property.areaSqft && <span>{property.areaSqft} sqft</span>}
          </div>
        </div>
        <p className="text-xs text-gray-400 mt-2">{property.type}</p>
      </div>
    </div>
  );
}
