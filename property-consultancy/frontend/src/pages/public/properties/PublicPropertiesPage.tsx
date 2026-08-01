import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import api from '../../../api/axios';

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
        <p className="text-gray-500 text-xs mb-3">{property.locality}, {property.city}</p>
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

export default function PublicPropertiesPage() {
  const [searchParams] = useSearchParams();
  const [filters, setFilters] = useState({
    city: searchParams.get('city') || '',
    type: searchParams.get('type') || '',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    bedrooms: searchParams.get('bedrooms') || '',
  });
  const [applied, setApplied] = useState(filters);

  const { data, isLoading } = useQuery({
    queryKey: ['publicProperties', applied],
    queryFn: () => {
      const params: any = { page: 0, size: 12 };
      if (applied.city) params.city = applied.city;
      if (applied.type) params.type = applied.type;
      if (applied.minPrice) params.minPrice = applied.minPrice;
      if (applied.maxPrice) params.maxPrice = applied.maxPrice;
      if (applied.bedrooms) params.bedrooms = applied.bedrooms;
      return api.get('/public/properties', { params }).then(r => r.data.data);
    },
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Search Properties</h1>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-3">
          <input type="text" placeholder="City"
            value={filters.city}
            onChange={e => setFilters(f => ({ ...f, city: e.target.value }))}
            className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <select value={filters.type}
            onChange={e => setFilters(f => ({ ...f, type: e.target.value }))}
            className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Types</option>
            {['APARTMENT','VILLA','PLOT','COMMERCIAL','HOUSE'].map(t => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
          <input type="number" placeholder="Min Price"
            value={filters.minPrice}
            onChange={e => setFilters(f => ({ ...f, minPrice: e.target.value }))}
            className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input type="number" placeholder="Max Price"
            value={filters.maxPrice}
            onChange={e => setFilters(f => ({ ...f, maxPrice: e.target.value }))}
            className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input type="number" placeholder="Bedrooms"
            value={filters.bedrooms}
            onChange={e => setFilters(f => ({ ...f, bedrooms: e.target.value }))}
            className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button onClick={() => setApplied(filters)}
            className="bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-800">
            Search
          </button>
        </div>
      </div>

      {/* Results */}
      {isLoading ? (
        <div className="flex justify-center py-20">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" />
        </div>
      ) : (
        <>
          <p className="text-gray-500 text-sm mb-4">
            {data?.totalElements ?? 0} properties found
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {data?.content?.map((p: any) => (
              <PropertyCard key={p.id} property={p} />
            ))}
            {data?.content?.length === 0 && (
              <p className="col-span-3 text-center py-20 text-gray-400">
                No properties found matching your criteria.
              </p>
            )}
          </div>
        </>
      )}
    </div>
  );
}
