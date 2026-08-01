import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation } from '@tanstack/react-query';
import api from '../../../api/axios';
import { useAuthStore } from '../../../store/authStore';

export default function PropertyDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuthStore();
  const [showBooking, setShowBooking] = useState(false);
  const [showEnquiry, setShowEnquiry] = useState(false);
  const [feedback, setFeedback] = useState({ customerName: '', comment: '', rating: 5 });
  const [booking, setBooking] = useState({
    customerName: user?.firstName + ' ' + user?.lastName || '',
    customerEmail: user?.email || '',
    customerPhone: '',
    appointmentDate: '',
    appointmentTime: '',
    message: '',
  });
  const [enquiry, setEnquiry] = useState({
    customerName: '', customerEmail: '', customerPhone: '', message: '',
  });

  const { data: property, isLoading } = useQuery({
    queryKey: ['property', id],
    queryFn: () => api.get(`/public/properties/${id}`).then(r => r.data.data),
  });

  const { data: feedbacks } = useQuery({
    queryKey: ['feedback', id],
    queryFn: () => api.get(`/public/properties/${id}/feedback`).then(r => r.data.data),
  });

  const bookingMutation = useMutation({
    mutationFn: (data: object) => api.post('/appointments', data),
    onSuccess: () => {
      setShowBooking(false);
      alert('Appointment booked! Confirmation email sent.');
    },
  });

  const feedbackMutation = useMutation({
    mutationFn: (data: object) => api.post(`/public/properties/${id}/feedback`, data),
    onSuccess: () => setFeedback({ customerName: '', comment: '', rating: 5 }),
  });

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    bookingMutation.mutate({
      propertyId: parseInt(id!),
      customerId: user?.id || 'guest',
      ...booking,
    });
  };

  const handleFeedback = (e: React.FormEvent) => {
    e.preventDefault();
    feedbackMutation.mutate({
      propertyId: parseInt(id!),
      customerId: user?.id || null,
      ...feedback,
    });
  };

  if (isLoading) {
    return (
      <div className="flex justify-center py-20">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" />
      </div>
    );
  }

  if (!property) return <div className="text-center py-20">Property not found</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <button onClick={() => navigate(-1)}
        className="text-blue-700 text-sm mb-6 hover:underline">
        ← Back to Properties
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left — Property Details */}
        <div className="lg:col-span-2">
          {/* Image */}
          <div className="bg-gradient-to-br from-blue-100 to-blue-50 rounded-2xl h-72 flex items-center justify-center mb-6 overflow-hidden">
            {property.images?.[0] ? (
              <img src={property.images[0].imageUrl} alt={property.title}
                className="w-full h-full object-cover" />
            ) : (
              <span className="text-8xl">🏠</span>
            )}
          </div>

          {/* Info */}
          <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{property.title}</h1>
                <p className="text-gray-500 mt-1">{property.locality}, {property.city}</p>
              </div>
              <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                {property.status}
              </span>
            </div>
            <p className="text-3xl font-bold text-blue-700 mb-6">
              ₹{property.price?.toLocaleString()}
            </p>
            <div className="grid grid-cols-3 gap-4 mb-6">
              {property.bedrooms && (
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <p className="text-lg font-bold text-gray-900">{property.bedrooms}</p>
                  <p className="text-xs text-gray-500">Bedrooms</p>
                </div>
              )}
              {property.bathrooms && (
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <p className="text-lg font-bold text-gray-900">{property.bathrooms}</p>
                  <p className="text-xs text-gray-500">Bathrooms</p>
                </div>
              )}
              {property.areaSqft && (
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <p className="text-lg font-bold text-gray-900">{property.areaSqft}</p>
                  <p className="text-xs text-gray-500">Sq Ft</p>
                </div>
              )}
            </div>
            <div className="mb-4">
              <h3 className="font-semibold text-gray-900 mb-2">Description</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{property.description}</p>
            </div>
            <div>
              <span className="inline-block bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-medium">
                {property.type}
              </span>
            </div>
          </div>

          {/* Feedback Section */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="font-semibold text-gray-900 mb-4">
              Reviews & Feedback
            </h3>
            <form onSubmit={handleFeedback} className="mb-6 p-4 bg-gray-50 rounded-lg">
              <div className="grid grid-cols-2 gap-3 mb-3">
                <input type="text" placeholder="Your name"
                  value={feedback.customerName}
                  onChange={e => setFeedback(f => ({ ...f, customerName: e.target.value }))}
                  className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
                <select value={feedback.rating}
                  onChange={e => setFeedback(f => ({ ...f, rating: parseInt(e.target.value) }))}
                  className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {[5,4,3,2,1].map(r => (
                    <option key={r} value={r}>{'⭐'.repeat(r)} ({r})</option>
                  ))}
                </select>
              </div>
              <textarea placeholder="Write your review..."
                value={feedback.comment}
                onChange={e => setFeedback(f => ({ ...f, comment: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 mb-3"
                rows={3}
                required
              />
              <button type="submit"
                className="bg-blue-700 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-800">
                Submit Review
              </button>
            </form>
            <div className="space-y-4">
              {feedbacks?.content?.map((f: any) => (
                <div key={f.id} className="border-b border-gray-100 pb-4">
                  <div className="flex justify-between items-center mb-1">
                    <p className="font-medium text-gray-900 text-sm">{f.customerName}</p>
                    <p className="text-yellow-500 text-sm">{'⭐'.repeat(f.rating)}</p>
                  </div>
                  <p className="text-gray-600 text-sm">{f.comment}</p>
                  <p className="text-gray-400 text-xs mt-1">
                    {new Date(f.createdAt).toLocaleDateString()}
                  </p>
                </div>
              ))}
              {(!feedbacks?.content || feedbacks.content.length === 0) && (
                <p className="text-gray-400 text-sm">No reviews yet. Be the first!</p>
              )}
            </div>
          </div>
        </div>

        {/* Right — Contact/Book */}
        <div className="space-y-4">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Contact Agent</h3>
            <div className="space-y-3">
              <button
                onClick={() => {
                  if (!isAuthenticated) { navigate('/login'); return; }
                  setShowBooking(true);
                }}
                className="w-full bg-blue-700 text-white py-3 rounded-lg font-medium hover:bg-blue-800 transition-colors"
              >
                📅 Book Appointment
              </button>
              <button
                onClick={() => setShowEnquiry(true)}
                className="w-full border border-blue-700 text-blue-700 py-3 rounded-lg font-medium hover:bg-blue-50 transition-colors"
              >
                ✉️ Send Enquiry
              </button>
            </div>
          </div>

          {/* Booking Form */}
          {showBooking && (
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Book Appointment</h3>
              <form onSubmit={handleBooking} className="space-y-3">
                <input type="text" placeholder="Your name"
                  value={booking.customerName}
                  onChange={e => setBooking(b => ({ ...b, customerName: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
                <input type="email" placeholder="Your email"
                  value={booking.customerEmail}
                  onChange={e => setBooking(b => ({ ...b, customerEmail: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
                <input type="tel" placeholder="Your phone"
                  value={booking.customerPhone}
                  onChange={e => setBooking(b => ({ ...b, customerPhone: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input type="date"
                  value={booking.appointmentDate}
                  onChange={e => setBooking(b => ({ ...b, appointmentDate: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
                <input type="time"
                  value={booking.appointmentTime}
                  onChange={e => setBooking(b => ({ ...b, appointmentTime: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <textarea placeholder="Message (optional)"
                  value={booking.message}
                  onChange={e => setBooking(b => ({ ...b, message: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows={3}
                />
                <button type="submit"
                  className="w-full bg-blue-700 text-white py-2 rounded-lg text-sm font-medium hover:bg-blue-800">
                  Confirm Booking
                </button>
                <button type="button" onClick={() => setShowBooking(false)}
                  className="w-full border border-gray-200 text-gray-600 py-2 rounded-lg text-sm hover:bg-gray-50">
                  Cancel
                </button>
              </form>
            </div>
          )}

          {/* Enquiry Form */}
          {showEnquiry && (
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Send Enquiry</h3>
              <form className="space-y-3" onSubmit={e => {
                e.preventDefault();
                alert('Enquiry sent! Agent will contact you shortly.');
                setShowEnquiry(false);
              }}>
                <input type="text" placeholder="Your name"
                  value={enquiry.customerName}
                  onChange={e => setEnquiry(q => ({ ...q, customerName: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
                <input type="email" placeholder="Your email"
                  value={enquiry.customerEmail}
                  onChange={e => setEnquiry(q => ({ ...q, customerEmail: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
                <input type="tel" placeholder="Your phone"
                  value={enquiry.customerPhone}
                  onChange={e => setEnquiry(q => ({ ...q, customerPhone: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <textarea placeholder="Your message"
                  value={enquiry.message}
                  onChange={e => setEnquiry(q => ({ ...q, message: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows={3}
                  required
                />
                <button type="submit"
                  className="w-full bg-blue-700 text-white py-2 rounded-lg text-sm font-medium hover:bg-blue-800">
                  Send Enquiry
                </button>
                <button type="button" onClick={() => setShowEnquiry(false)}
                  className="w-full border border-gray-200 text-gray-600 py-2 rounded-lg text-sm hover:bg-gray-50">
                  Cancel
                </button>
              </form>
            </div>
          )}

          {/* Property Summary */}
          <div className="bg-blue-50 rounded-xl p-4">
            <h4 className="font-medium text-gray-900 mb-3 text-sm">Property Details</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Type</span>
                <span className="text-gray-900 font-medium">{property.type}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Status</span>
                <span className="text-green-700 font-medium">{property.status}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">City</span>
                <span className="text-gray-900 font-medium">{property.city}</span>
              </div>
              {property.areaSqft && (
                <div className="flex justify-between">
                  <span className="text-gray-500">Area</span>
                  <span className="text-gray-900 font-medium">{property.areaSqft} sqft</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
