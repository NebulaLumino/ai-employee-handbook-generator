'use client';

import { useState } from 'react';

export default function Home() {
  const [form, setForm] = useState({
    companySize: '',
    industry: '',
    stateJurisdiction: '',
    remotePolicy: 'Standard in-office',
    benefitsTier: 'Standard benefits package',
    unionStatus: 'Non-union',
  });
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.companySize || !form.industry) {
      setError('Company size and industry are required.');
      return;
    }
    setLoading(true);
    setError('');
    setResult('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Generation failed');
      setResult(data.result);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="text-4xl">📋</span>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-400 to-pink-600 bg-clip-text text-transparent">
              AI Employee Handbook & HR Policy Generator
            </h1>
          </div>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Generate compliant employee handbooks with state-specific addenda, policy drafts, and compliance checklists.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-gray-900/60 border border-gray-800 rounded-2xl p-8 mb-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Company Size *</label>
              <select name="companySize" value={form.companySize} onChange={handleChange} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500" required>
                <option value="">Select company size...</option>
                <option value="Micro (1-10 employees)">Micro (1-10 employees)</option>
                <option value="Small (11-50 employees)">Small (11-50 employees)</option>
                <option value="Mid-size (51-500 employees)">Mid-size (51-500 employees)</option>
                <option value="Large (500+ employees)">Large (500+ employees)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Industry *</label>
              <select name="industry" value={form.industry} onChange={handleChange} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500" required>
                <option value="">Select industry...</option>
                <option value="Technology / Software">Technology / Software</option>
                <option value="Healthcare">Healthcare</option>
                <option value="Financial Services">Financial Services</option>
                <option value="Retail / E-commerce">Retail / E-commerce</option>
                <option value="Manufacturing">Manufacturing</option>
                <option value="Professional Services">Professional Services</option>
                <option value="Hospitality">Hospitality</option>
                <option value="Education">Education</option>
                <option value="Construction">Construction</option>
                <option value="Media / Entertainment">Media / Entertainment</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">State Jurisdiction</label>
              <select name="stateJurisdiction" value={form.stateJurisdiction} onChange={handleChange} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500">
                <option value="California">California</option>
                <option value="New York">New York</option>
                <option value="Texas">Texas</option>
                <option value="Florida">Florida</option>
                <option value="Washington">Washington</option>
                <option value="Illinois">Illinois</option>
                <option value="Massachusetts">Massachusetts</option>
                <option value="Colorado">Colorado</option>
                <option value="Multi-state">Multi-state (federal baseline)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Remote Policy</label>
              <select name="remotePolicy" value={form.remotePolicy} onChange={handleChange} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500">
                <option value="Standard in-office">Standard in-office</option>
                <option value="Hybrid (2-3 days remote)">Hybrid (2-3 days remote)</option>
                <option value="Fully remote">Fully remote</option>
                <option value="Flexible / Employee choice">Flexible / Employee choice</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Benefits Tier</label>
              <select name="benefitsTier" value={form.benefitsTier} onChange={handleChange} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500">
                <option value="Basic benefits package">Basic benefits package</option>
                <option value="Standard benefits package">Standard benefits package</option>
                <option value="Premium benefits package">Premium benefits package</option>
                <option value="Enterprise-grade benefits">Enterprise-grade benefits</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Union Status</label>
              <select name="unionStatus" value={form.unionStatus} onChange={handleChange} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500">
                <option value="Non-union">Non-union</option>
                <option value="Partially unionized">Partially unionized</option>
                <option value="Fully unionized">Fully unionized</option>
              </select>
            </div>
          </div>

          {error && <div className="bg-red-900/30 border border-red-800 rounded-lg px-4 py-3 text-red-300 text-sm">{error}</div>}

          <button type="submit" disabled={loading} className="w-full bg-gradient-to-r from-pink-600 to-pink-800 hover:from-pink-500 hover:to-pink-700 text-white font-semibold py-4 rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed">
            {loading ? 'Generating Handbook...' : 'Generate Employee Handbook'}
          </button>
        </form>

        {result && (
          <div className="bg-gray-900/60 border border-gray-800 rounded-2xl p-8">
            <h2 className="text-xl font-semibold text-pink-400 mb-4">Employee Handbook</h2>
            <div className="text-gray-300 whitespace-pre-wrap leading-relaxed">{result}</div>
          </div>
        )}
      </div>
    </main>
  );
}
