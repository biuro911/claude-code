import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { WELLNESS_SERVICES, PRICING_TIERS, CATEGORY_LABELS, CATEGORY_ICONS, CATEGORY_COLORS } from '../data/services';
import type { ServiceCategory } from '../types';
import {
  Users, TrendingUp, Settings, ChevronLeft,
  PieChart, BarChart2, CheckCircle, AlertCircle, Sliders
} from 'lucide-react';
import {
  PieChart as RechartsPie, Pie, Cell, Tooltip, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend
} from 'recharts';

type AdminTab = 'overview' | 'config' | 'catalog' | 'reports';

export default function AdminDashboard() {
  const { setView, company, setCompany, toggleCategory } = useApp();
  const [tab, setTab] = useState<AdminTab>('overview');

  const monthlyCost = company.budgetPerEmployee * company.employeeCount;

  const usageData = [
    { name: 'Fitness', value: 38, color: '#f97316' },
    { name: 'Medyczna', value: 28, color: '#ef4444' },
    { name: 'Psych.', value: 18, color: '#8b5cf6' },
    { name: 'Żywienie', value: 8, color: '#22c55e' },
    { name: 'Inne', value: 8, color: '#6b7280' },
  ];

  const monthlyTrend = [
    { month: 'Sty', budżet: 36000, wykorzystanie: 28000 },
    { month: 'Lut', budżet: 36000, wykorzystanie: 30500 },
    { month: 'Mar', budżet: 36000, wykorzystanie: 32000 },
    { month: 'Kwi', budżet: 36000, wykorzystanie: 33600 },
    { month: 'Maj', budżet: 36000, wykorzystanie: 34200 },
    { month: 'Cze', budżet: 36000, wykorzystanie: 35100 },
  ];

  const topServices = WELLNESS_SERVICES
    .filter(s => company.enabledCategories.includes(s.category))
    .slice(0, 5)
    .map((s, i) => ({ ...s, usage: [89, 76, 71, 64, 58][i] }));

  const tabs: { id: AdminTab; label: string; icon: React.ReactNode }[] = [
    { id: 'overview', label: 'Przegląd', icon: <PieChart className="w-4 h-4" /> },
    { id: 'config', label: 'Konfiguracja', icon: <Sliders className="w-4 h-4" /> },
    { id: 'catalog', label: 'Katalog usług', icon: <Settings className="w-4 h-4" /> },
    { id: 'reports', label: 'Raporty', icon: <BarChart2 className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={() => setView('landing')} className="flex items-center gap-1 text-gray-500 hover:text-gray-700 text-sm transition-colors">
              <ChevronLeft className="w-4 h-4" />
              Strona główna
            </button>
            <div className="h-5 w-px bg-gray-200" />
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center text-lg">{company.logo}</div>
              <div>
                <div className="font-semibold text-gray-900 text-sm">{company.name}</div>
                <div className="text-xs text-gray-500">Panel HR · {company.employeeCount} pracowników</div>
              </div>
            </div>
          </div>
          <button
            onClick={() => setView('employee')}
            className="flex items-center gap-2 text-sm bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Users className="w-4 h-4" />
            Podgląd portalu pracownika
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-6">
        {/* Tabs */}
        <div className="flex gap-1 bg-white border border-gray-200 rounded-xl p-1 mb-8 w-fit">
          {tabs.map(t => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${tab === t.id ? 'bg-blue-600 text-white shadow-sm' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'}`}
            >
              {t.icon}
              {t.label}
            </button>
          ))}
        </div>

        {/* OVERVIEW */}
        {tab === 'overview' && (
          <div className="space-y-6">
            {/* KPI Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'Koszt miesięczny', value: `${monthlyCost.toLocaleString('pl')} PLN`, sub: `${company.budgetPerEmployee} PLN/os.`, icon: <TrendingUp className="w-5 h-5 text-blue-600" />, bg: 'bg-blue-50' },
                { label: 'Pracownicy', value: company.employeeCount, sub: '87% aktywnych', icon: <Users className="w-5 h-5 text-green-600" />, bg: 'bg-green-50' },
                { label: 'Kategorie', value: company.enabledCategories.length, sub: 'z 7 dostępnych', icon: <Settings className="w-5 h-5 text-purple-600" />, bg: 'bg-purple-50' },
                { label: 'Satysfakcja', value: '4.7/5', sub: '↑ 0.3 vs poprzedni kw.', icon: <CheckCircle className="w-5 h-5 text-orange-600" />, bg: 'bg-orange-50' },
              ].map((kpi, i) => (
                <div key={i} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
                  <div className={`w-10 h-10 ${kpi.bg} rounded-xl flex items-center justify-center mb-3`}>{kpi.icon}</div>
                  <div className="text-2xl font-bold text-gray-900">{kpi.value}</div>
                  <div className="text-xs text-gray-500 mt-1">{kpi.sub}</div>
                  <div className="text-sm text-gray-600 mt-1 font-medium">{kpi.label}</div>
                </div>
              ))}
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Pie chart */}
              <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                <h3 className="font-semibold text-gray-900 mb-4">Wykorzystanie wg kategorii</h3>
                <div className="flex items-center gap-6">
                  <ResponsiveContainer width={160} height={160}>
                    <RechartsPie>
                      <Pie data={usageData} cx={75} cy={75} innerRadius={40} outerRadius={70} paddingAngle={3} dataKey="value">
                        {usageData.map((entry, index) => (
                          <Cell key={index} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(v) => `${v}%`} />
                    </RechartsPie>
                  </ResponsiveContainer>
                  <div className="space-y-2">
                    {usageData.map((d, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm">
                        <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: d.color }} />
                        <span className="text-gray-600">{d.name}</span>
                        <span className="font-semibold text-gray-900 ml-auto">{d.value}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bar chart */}
              <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                <h3 className="font-semibold text-gray-900 mb-4">Budżet vs. wykorzystanie (PLN)</h3>
                <ResponsiveContainer width="100%" height={180}>
                  <BarChart data={monthlyTrend} barSize={14}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} tickFormatter={v => `${v / 1000}k`} />
                    <Tooltip formatter={(v) => `${Number(v).toLocaleString('pl')} PLN`} />
                    <Legend wrapperStyle={{ fontSize: 12 }} />
                    <Bar dataKey="budżet" fill="#e0e7ff" name="Budżet" />
                    <Bar dataKey="wykorzystanie" fill="#3b82f6" name="Wykorzystanie" radius={[3, 3, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Top services */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
              <h3 className="font-semibold text-gray-900 mb-4">Top 5 najczęściej wybieranych usług</h3>
              <div className="space-y-3">
                {topServices.map((s, i) => (
                  <div key={s.id} className="flex items-center gap-4">
                    <span className="text-gray-400 text-sm w-5 text-center">{i + 1}</span>
                    <span className="text-xl">{s.logo}</span>
                    <div className="flex-1">
                      <div className="text-sm font-medium text-gray-900">{s.name}</div>
                      <div className="w-full bg-gray-100 rounded-full h-1.5 mt-1.5">
                        <div className="bg-blue-500 h-1.5 rounded-full transition-all" style={{ width: `${s.usage}%` }} />
                      </div>
                    </div>
                    <span className="text-sm font-semibold text-gray-700">{s.usage}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* CONFIG */}
        {tab === 'config' && (
          <div className="space-y-6">
            {/* Pricing model */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
              <h3 className="font-semibold text-gray-900 text-lg mb-1">Model rozliczeniowy</h3>
              <p className="text-gray-500 text-sm mb-6">Wybierz sposób przyznawania budżetu pracownikom</p>
              <div className="grid md:grid-cols-3 gap-4">
                {[
                  { id: 'points', label: 'System punktowy', desc: 'Pracownik dysponuje pulą punktów = PLN. Maksymalna elastyczność.' },
                  { id: 'per_employee', label: 'Budżet miesięczny', desc: 'Stała kwota PLN do wydania każdego miesiąca na dowolne usługi.' },
                  { id: 'tiered', label: 'Pakiety poziomowe', desc: 'Zdefiniuj pakiety Starter/Standard/Premium i przypisz pracowników.' },
                ].map(m => (
                  <button
                    key={m.id}
                    onClick={() => setCompany({ ...company, pricingModel: m.id as 'per_employee' | 'points' | 'tiered' })}
                    className={`text-left p-4 rounded-xl border-2 transition-all ${company.pricingModel === m.id ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'}`}
                  >
                    <div className={`text-sm font-semibold mb-1 ${company.pricingModel === m.id ? 'text-blue-700' : 'text-gray-900'}`}>{m.label}</div>
                    <div className="text-xs text-gray-500">{m.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Budget slider */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
              <h3 className="font-semibold text-gray-900 text-lg mb-1">Budżet na pracownika</h3>
              <p className="text-gray-500 text-sm mb-6">Miesięczna kwota dostępna dla każdego pracownika</p>
              <div className="flex items-center gap-6 mb-4">
                <div className="flex-1">
                  <input
                    type="range"
                    min={50}
                    max={1000}
                    step={25}
                    value={company.budgetPerEmployee}
                    onChange={e => setCompany({ ...company, budgetPerEmployee: Number(e.target.value), pointsPerEmployee: Number(e.target.value) })}
                    className="w-full accent-blue-600"
                  />
                  <div className="flex justify-between text-xs text-gray-400 mt-1">
                    <span>50 PLN</span>
                    <span>1000 PLN</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-blue-600">{company.budgetPerEmployee}</div>
                  <div className="text-sm text-gray-500">PLN / osoba</div>
                </div>
              </div>

              {/* Tier suggestions */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6">
                {PRICING_TIERS.map(tier => (
                  <button
                    key={tier.id}
                    onClick={() => setCompany({ ...company, budgetPerEmployee: tier.monthlyBudget, pointsPerEmployee: tier.pointsAllocation })}
                    className={`p-3 rounded-xl border-2 text-left transition-all ${company.budgetPerEmployee === tier.monthlyBudget ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'}`}
                  >
                    <div className="font-semibold text-gray-900 text-sm">{tier.name}</div>
                    <div className="text-blue-600 font-bold">{tier.monthlyBudget} PLN</div>
                    <div className="text-xs text-gray-500 mt-0.5">{tier.recommendedFor}</div>
                  </button>
                ))}
              </div>

              <div className="mt-6 p-4 bg-gray-50 rounded-xl flex items-center justify-between">
                <div>
                  <div className="text-sm text-gray-600">Całkowity koszt miesięczny</div>
                  <div className="text-2xl font-bold text-gray-900">{(company.budgetPerEmployee * company.employeeCount).toLocaleString('pl')} PLN</div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-600">Rocznie</div>
                  <div className="text-xl font-semibold text-gray-700">{(company.budgetPerEmployee * company.employeeCount * 12).toLocaleString('pl')} PLN</div>
                </div>
              </div>
            </div>

            {/* Categories */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
              <h3 className="font-semibold text-gray-900 text-lg mb-1">Dostępne kategorie usług</h3>
              <p className="text-gray-500 text-sm mb-6">Wybierz, z których kategorii pracownicy mogą korzystać</p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {(Object.keys(CATEGORY_LABELS) as ServiceCategory[]).map(cat => {
                  const enabled = company.enabledCategories.includes(cat);
                  return (
                    <button
                      key={cat}
                      onClick={() => toggleCategory(cat)}
                      className={`flex items-center gap-3 p-4 rounded-xl border-2 transition-all ${enabled ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300 bg-white'}`}
                    >
                      <span className="text-2xl">{CATEGORY_ICONS[cat]}</span>
                      <span className={`text-sm font-medium ${enabled ? 'text-blue-700' : 'text-gray-700'}`}>{CATEGORY_LABELS[cat]}</span>
                      {enabled && <CheckCircle className="w-4 h-4 text-blue-500 ml-auto" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Options */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
              <h3 className="font-semibold text-gray-900 text-lg mb-4">Opcje zaawansowane</h3>
              <div className="space-y-4">
                {[
                  { key: 'allowEmployeeChoice', label: 'Pracownicy wybierają samodzielnie', desc: 'Każdy pracownik dobiera usługi samemu w ramach budżetu' },
                ].map(opt => (
                  <div key={opt.key} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
                    <div>
                      <div className="font-medium text-gray-900">{opt.label}</div>
                      <div className="text-sm text-gray-500">{opt.desc}</div>
                    </div>
                    <button
                      onClick={() => setCompany({ ...company, [opt.key]: !company[opt.key as keyof typeof company] })}
                      className={`w-12 h-6 rounded-full transition-colors relative ${company[opt.key as keyof typeof company] ? 'bg-blue-600' : 'bg-gray-300'}`}
                    >
                      <div className={`w-5 h-5 bg-white rounded-full shadow absolute top-0.5 transition-transform ${company[opt.key as keyof typeof company] ? 'translate-x-6' : 'translate-x-0.5'}`} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* CATALOG */}
        {tab === 'catalog' && (
          <div className="space-y-6">
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex gap-3">
              <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-amber-800">
                Poniżej wszystkie dostępne usługi. Usługi z kategorii wyłączonych w konfiguracji (<strong>szare</strong>) nie są widoczne dla pracowników.
              </div>
            </div>
            {(Object.keys(CATEGORY_LABELS) as ServiceCategory[]).map(cat => {
              const services = WELLNESS_SERVICES.filter(s => s.category === cat);
              const enabled = company.enabledCategories.includes(cat);
              return (
                <div key={cat} className={`rounded-2xl border p-6 shadow-sm transition-all ${enabled ? 'bg-white border-gray-100' : 'bg-gray-50 border-gray-200 opacity-60'}`}>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-2xl">{CATEGORY_ICONS[cat]}</span>
                    <h3 className="font-semibold text-gray-900 text-lg">{CATEGORY_LABELS[cat]}</h3>
                    <span className={`ml-auto text-xs px-3 py-1 rounded-full border font-medium ${CATEGORY_COLORS[cat]}`}>
                      {enabled ? 'Aktywna' : 'Wyłączona'}
                    </span>
                  </div>
                  <div className="grid md:grid-cols-2 gap-3">
                    {services.map(s => (
                      <div key={s.id} className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
                        <span className="text-xl mt-0.5">{s.logo}</span>
                        <div className="flex-1 min-w-0">
                          <div className="font-medium text-gray-900 text-sm">{s.name}</div>
                          <div className="text-xs text-gray-500 truncate">{s.provider}</div>
                        </div>
                        <div className="text-right flex-shrink-0">
                          <div className="font-bold text-gray-900 text-sm">{s.monthlyPrice} PLN</div>
                          <div className="text-xs text-gray-400">/mies.</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* REPORTS */}
        {tab === 'reports' && (
          <div className="space-y-6">
            <div className="grid md:grid-cols-3 gap-4">
              {[
                { label: 'Budżet przyznany YTD', value: `${(monthlyCost * 6).toLocaleString('pl')} PLN`, change: '+12% vs rok ubiegły', up: true },
                { label: 'Budżet wykorzystany YTD', value: `${Math.round(monthlyCost * 6 * 0.91).toLocaleString('pl')} PLN`, change: '91% wskaźnik wykorzystania', up: true },
                { label: 'NPS wellbeing', value: '72', change: '↑ 8 pkt vs Q1', up: true },
              ].map((r, i) => (
                <div key={i} className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                  <div className="text-sm text-gray-500 mb-1">{r.label}</div>
                  <div className="text-2xl font-bold text-gray-900">{r.value}</div>
                  <div className={`text-sm mt-1 ${r.up ? 'text-green-600' : 'text-red-600'}`}>{r.change}</div>
                </div>
              ))}
            </div>
            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
              <h3 className="font-semibold text-gray-900 mb-4">Trend wykorzystania budżetu H1 2026</h3>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={monthlyTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" />
                  <YAxis tickFormatter={v => `${v / 1000}k`} />
                  <Tooltip formatter={(v) => `${Number(v).toLocaleString('pl')} PLN`} />
                  <Legend />
                  <Bar dataKey="budżet" fill="#dbeafe" name="Budżet całkowity" />
                  <Bar dataKey="wykorzystanie" fill="#3b82f6" name="Wykorzystanie" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
              <h3 className="font-semibold text-gray-900 mb-4">Wskaźniki HR</h3>
              <div className="grid md:grid-cols-2 gap-6">
                {[
                  { label: 'Retencja pracowników', before: '71%', after: '88%', delta: '+17pp' },
                  { label: 'Absencja chorobowa', before: '6.2 dni/rok', after: '3.7 dni/rok', delta: '-40%' },
                  { label: 'eNPS (satysfakcja)', before: '28', after: '54', delta: '+26 pkt' },
                  { label: 'Rekrutacja (time-to-fill)', before: '42 dni', after: '28 dni', delta: '-33%' },
                ].map((m, i) => (
                  <div key={i} className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                    <div className="flex-1">
                      <div className="text-sm font-medium text-gray-900">{m.label}</div>
                      <div className="text-xs text-gray-500 mt-1">Przed: {m.before} → Po: {m.after}</div>
                    </div>
                    <div className="text-green-600 font-bold text-sm">{m.delta}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
