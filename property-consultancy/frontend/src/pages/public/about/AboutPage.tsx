export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">About PropConsult</h1>
        <p className="text-gray-500 max-w-2xl mx-auto">
          We are a professional property consultancy helping buyers, sellers, landlords,
          tenants, and real estate agents manage property transactions with ease.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        {[
          { title: 'Our Mission', desc: 'To simplify property transactions and make real estate accessible to everyone through technology and expertise.', icon: '🎯' },
          { title: 'Our Vision', desc: 'To become the most trusted property consultancy platform connecting buyers, sellers, and agents across India.', icon: '🔭' },
          { title: 'Our Values', desc: 'Integrity, transparency, and professionalism in every property transaction we facilitate.', icon: '💎' },
        ].map(item => (
          <div key={item.title} className="text-center p-8 bg-white rounded-2xl shadow-sm">
            <div className="text-4xl mb-4">{item.icon}</div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">{item.title}</h3>
            <p className="text-gray-500 text-sm">{item.desc}</p>
          </div>
        ))}
      </div>
      <div className="bg-blue-700 rounded-2xl p-10 text-white text-center">
        <h2 className="text-2xl font-bold mb-4">Why Choose PropConsult?</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8">
          {[
            { label: 'Years Experience', value: '10+' },
            { label: 'Properties Listed', value: '500+' },
            { label: 'Happy Clients', value: '1200+' },
            { label: 'Expert Agents', value: '50+' },
          ].map(s => (
            <div key={s.label}>
              <p className="text-3xl font-bold">{s.value}</p>
              <p className="text-blue-200 text-sm mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
