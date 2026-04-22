import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { WELLNESS_SERVICES, CATEGORY_LABELS, CATEGORY_ICONS, CATEGORY_COLORS } from '../data/services';
import type { ServiceCategory } from '../types';
import { ChevronLeft, CheckCircle, Lock, Star, Filter, Search, ShoppingCart, X } from 'lucide-react';

export default function EmployeePortal() {
  const { setView, company, employee, toggleEmployeeService } = useApp();
  const [activeCategory, setActiveCategory] = useState<ServiceCategory | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showCart, setShowCart] = useState(false);

  const budget = company.budgetPerEmployee;
  const used = employee.pointsUsed;
  const remaining = budget - used;
  const usagePercent = Math.min((used / budget) * 100, 100);

  const filteredServices = WELLNESS_SERVICES.filter(s => {
    if (!company.enabledCategories.includes(s.category)) return false;
    if (activeCategory !== 'all' && s.category !== activeCategory) return false;
    if (searchQuery && !s.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const selectedServices = WELLNESS_SERVICES.filter(s => employee.selectedServices.includes(s.id));
  const mandatoryServices = WELLNESS_SERVICES.filter(s => company.mandatoryServices.includes(s.id));

  const canAdd = (cost: number) => remaining >= cost;

  const barColor = usagePercent > 90 ? 'bg-red-500' : usagePercent > 70 ? 'bg-amber-500' : 'bg-blue-500';

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={() => setView('landing')} className="flex items-center gap-1 text-gray-500 hover:text-gray-700 text-sm transition-colors">
              <ChevronLeft className="w-4 h-4" />
              Strona główna
            </button>
            <div className="h-5 w-px bg-gray-200" />
            <div>
              <div className="font-semibold text-gray-900 text-sm">Witaj, {employee.name} 👋</div>
              <div className="text-xs text-gray-500">{company.name} · {employee.department}</div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            {/* Budget pill */}
            <div className="hidden sm:flex items-center gap-3 bg-blue-50 px-4 py-2 rounded-xl border border-blue-100">
              <div className="text-right">
                <div className="text-xs text-gray-500">Pozostały budżet</div>
                <div className={`font-bold text-sm ${remaining < 50 ? 'text-red-600' : 'text-blue-700'}`}>{remaining} / {budget} PLN</div>
              </div>
              <div className="w-16 bg-blue-200 rounded-full h-2">
                <div className={`${barColor} h-2 rounded-full transition-all`} style={{ width: `${usagePercent}%` }} />
              </div>
            </div>
            <button
              onClick={() => setShowCart(!showCart)}
              className="relative flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
            >
              <ShoppingCart className="w-4 h-4" />
              Moje usługi
              {employee.selectedServices.length > 0 && (
                <span className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                  {employee.selectedServices.length}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-6">
        {/* Mobile budget */}
        <div className="sm:hidden bg-white rounded-xl border border-gray-100 p-4 mb-6">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-gray-600">Wykorzystany budżet</span>
            <span className="font-semibold">{used} / {budget} PLN</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div className={`${barColor} h-3 rounded-full transition-all`} style={{ width: `${usagePercent}%` }} />
          </div>
        </div>

        {/* Mandatory services banner */}
        {mandatoryServices.length > 0 && (
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6 flex items-start gap-3">
            <Lock className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-medium text-blue-900">Usługi obowiązkowe (opłacone przez pracodawcę)</div>
              <div className="flex gap-2 mt-2 flex-wrap">
                {mandatoryServices.map(s => (
                  <span key={s.id} className="inline-flex items-center gap-1.5 bg-white border border-blue-200 text-blue-700 text-xs px-3 py-1.5 rounded-lg font-medium">
                    {s.logo} {s.name} — {s.monthlyPrice} PLN/mies.
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar filters */}
          <aside className="lg:w-56 flex-shrink-0">
            <div className="bg-white rounded-2xl border border-gray-100 p-4 shadow-sm sticky top-24">
              <div className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-3">
                <Filter className="w-4 h-4" />
                Kategorie
              </div>
              <div className="space-y-1">
                <button
                  onClick={() => setActiveCategory('all')}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${activeCategory === 'all' ? 'bg-blue-50 text-blue-700 font-medium' : 'text-gray-600 hover:bg-gray-50'}`}
                >
                  Wszystkie usługi
                </button>
                {company.enabledCategories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm flex items-center gap-2 transition-colors ${activeCategory === cat ? 'bg-blue-50 text-blue-700 font-medium' : 'text-gray-600 hover:bg-gray-50'}`}
                  >
                    <span>{CATEGORY_ICONS[cat]}</span>
                    {CATEGORY_LABELS[cat]}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* Main content */}
          <div className="flex-1 min-w-0">
            {/* Search */}
            <div className="relative mb-6">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Szukaj usługi..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Services grid */}
            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {filteredServices.map(service => {
                const isSelected = employee.selectedServices.includes(service.id);
                const isMandatory = company.mandatoryServices.includes(service.id);
                const affordable = canAdd(service.pointsCost);

                return (
                  <div
                    key={service.id}
                    className={`bg-white rounded-2xl border-2 p-5 shadow-sm flex flex-col transition-all ${
                      isSelected ? 'border-blue-500 bg-blue-50/30' :
                      isMandatory ? 'border-blue-200' :
                      !affordable && !isSelected ? 'border-gray-100 opacity-60' :
                      'border-gray-100 hover:border-gray-200 hover:shadow-md'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <span className="text-3xl">{service.logo}</span>
                      <div className="flex items-center gap-2">
                        {service.popular && (
                          <span className="inline-flex items-center gap-1 text-xs bg-amber-50 text-amber-700 border border-amber-200 px-2 py-0.5 rounded-full">
                            <Star className="w-3 h-3" />
                            Popularne
                          </span>
                        )}
                        {isMandatory && (
                          <span className="inline-flex items-center gap-1 text-xs bg-blue-50 text-blue-700 border border-blue-200 px-2 py-0.5 rounded-full">
                            <Lock className="w-3 h-3" />
                            Obowiązkowe
                          </span>
                        )}
                      </div>
                    </div>

                    <div className={`inline-flex text-xs px-2 py-0.5 rounded-full border w-fit mb-2 ${CATEGORY_COLORS[service.category]}`}>
                      {CATEGORY_LABELS[service.category]}
                    </div>

                    <h3 className="font-semibold text-gray-900 mb-1">{service.name}</h3>
                    <p className="text-xs text-gray-500 mb-3 leading-relaxed flex-1">{service.description}</p>

                    <div className="space-y-1 mb-4">
                      {service.features.slice(0, 3).map((f, i) => (
                        <div key={i} className="flex items-center gap-1.5 text-xs text-gray-600">
                          <CheckCircle className="w-3 h-3 text-green-500 flex-shrink-0" />
                          {f}
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center justify-between mt-auto">
                      <div>
                        <div className="text-lg font-bold text-gray-900">{service.monthlyPrice} PLN</div>
                        <div className="text-xs text-gray-400">/miesiąc · {service.provider}</div>
                      </div>

                      {isMandatory ? (
                        <span className="text-xs text-blue-600 font-medium bg-blue-50 px-3 py-2 rounded-lg">Aktywne</span>
                      ) : (
                        <button
                          onClick={() => toggleEmployeeService(service.id, service.pointsCost)}
                          disabled={!isSelected && !affordable}
                          className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                            isSelected
                              ? 'bg-blue-600 text-white hover:bg-red-500'
                              : affordable
                              ? 'bg-gray-900 text-white hover:bg-gray-700'
                              : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                          }`}
                        >
                          {isSelected ? 'Usuń' : affordable ? 'Dodaj' : 'Za drogi'}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {filteredServices.length === 0 && (
              <div className="text-center py-16 text-gray-500">
                <div className="text-4xl mb-3">🔍</div>
                <div className="font-medium text-gray-700">Nie znaleziono usług</div>
                <div className="text-sm">Spróbuj zmienić kryteria wyszukiwania</div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Cart drawer */}
      {showCart && (
        <div className="fixed inset-0 z-50 flex">
          <div className="flex-1 bg-black/40" onClick={() => setShowCart(false)} />
          <div className="w-full max-w-md bg-white h-full flex flex-col shadow-2xl overflow-y-auto">
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <h2 className="font-bold text-gray-900 text-lg">Moje usługi wellbeing</h2>
              <button onClick={() => setShowCart(false)} className="text-gray-400 hover:text-gray-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 flex-1">
              {selectedServices.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  <ShoppingCart className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                  <div>Nie wybrano żadnych usług</div>
                </div>
              ) : (
                <div className="space-y-3">
                  {selectedServices.map(s => {
                    const isMandatory = company.mandatoryServices.includes(s.id);
                    return (
                      <div key={s.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                        <span className="text-2xl">{s.logo}</span>
                        <div className="flex-1 min-w-0">
                          <div className="font-medium text-gray-900 text-sm">{s.name}</div>
                          <div className="text-xs text-gray-500">{s.monthlyPrice} PLN/mies.</div>
                        </div>
                        {isMandatory ? (
                          <Lock className="w-4 h-4 text-blue-400" />
                        ) : (
                          <button onClick={() => toggleEmployeeService(s.id, s.pointsCost)} className="text-gray-400 hover:text-red-500 transition-colors">
                            <X className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
            <div className="p-6 border-t border-gray-100 bg-white">
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Suma miesięczna</span>
                  <span className="font-semibold">{used} PLN</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Budżet firmy</span>
                  <span className="font-semibold">{budget} PLN</span>
                </div>
                <div className="flex justify-between text-sm border-t pt-2">
                  <span className="text-gray-600">Pozostałe środki</span>
                  <span className={`font-bold ${remaining < 0 ? 'text-red-600' : 'text-green-600'}`}>{remaining} PLN</span>
                </div>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
                <div className={`${barColor} h-2 rounded-full transition-all`} style={{ width: `${usagePercent}%` }} />
              </div>
              <button className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors">
                Zapisz wybór ✓
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
