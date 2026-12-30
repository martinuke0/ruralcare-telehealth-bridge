'use client';
import { useState } from 'react';

const providers = [
  { id: 1, name: 'Dr. Sarah Chen, NP', specialty: 'Primary Care', states: 'TX, OK, AR', rating: 4.9, next: 'Today 3pm' },
  { id: 2, name: 'James Rivera, LCSW', specialty: 'Mental Health', states: 'Nationwide (audio)', rating: 4.8, next: 'Tomorrow' },
  { id: 3, name: 'ClinicLink Partners', specialty: 'Chronic Care', states: 'MS, AL, GA', rating: 4.7, next: 'This week' },
];

export default function Home() {
  const [selected, setSelected] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="min-h-screen">
      <header className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <h1 className="text-2xl font-bold text-emerald-700">RuralCare Bridge</h1>
          <p className="text-sm text-gray-500">Connecting rural patients to care that\'s actually available</p>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-10">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold mb-3">Care without the drive</h2>
          <p className="text-lg text-gray-600">Rural areas face massive provider shortages. Book a virtual visit with licensed providers who serve your state.</p>
        </div>

        <div className="space-y-4">
          {providers.map(p => (
            <div key={p.id} className="bg-white rounded-xl shadow p-6 flex flex-col md:flex-row md:items-center justify-between">
              <div>
                <h3 className="text-xl font-semibold">{p.name}</h3>
                <p className="text-emerald-600">{p.specialty}</p>
                <p className="text-sm text-gray-500">Licensed in: {p.states}</p>
                <p className="text-sm">Next available: {p.next}</p>
              </div>
              <div className="mt-4 md:mt-0 text-right">
                <div className="text-yellow-500 font-bold mb-2">{p.rating} ★</div>
                <button
                  onClick={() => setSelected(p)}
                  className="bg-emerald-600 text-white px-5 py-2 rounded-lg hover:bg-emerald-700"
                >
                  Request Visit
                </button>
              </div>
            </div>
          ))}
        </div>

        {selected && !submitted && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4">
            <div className="bg-white rounded-xl p-8 max-w-md w-full">
              <h3 className="text-2xl font-bold mb-4">Request visit with {selected.name}</h3>
              <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}>
                <input required placeholder="Full name" className="w-full border rounded px-3 py-2 mb-3" />
                <input required type="tel" placeholder="Phone" className="w-full border rounded px-3 py-2 mb-3" />
                <input required placeholder="ZIP code" className="w-full border rounded px-3 py-2 mb-3" />
                <select className="w-full border rounded px-3 py-2 mb-4">
                  <option>Primary care</option>
                  <option>Mental health</option>
                  <option>Chronic condition follow-up</option>
                </select>
                <div className="flex gap-3">
                  <button type="submit" className="flex-1 bg-emerald-600 text-white py-2 rounded-lg">Submit</button>
                  <button type="button" onClick={() => setSelected(null)} className="flex-1 border py-2 rounded-lg">Cancel</button>
                </div>
              </form>
            </div>
          </div>
        )}

        {submitted && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4">
            <div className="bg-white rounded-xl p-8 max-w-md w-full text-center">
              <h3 className="text-2xl font-bold mb-2 text-emerald-700">Request received</h3>
              <p className="mb-6">A coordinator will confirm your appointment within 24 hours.</p>
              <button onClick={() => { setSubmitted(false); setSelected(null); }} className="bg-emerald-600 text-white px-6 py-2 rounded-lg">Done</button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
