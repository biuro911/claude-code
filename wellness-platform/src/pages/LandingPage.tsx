import { useApp } from '../context/AppContext';
import { Building2, Users, Sliders, TrendingUp, Shield, Star, ChevronRight, CheckCircle } from 'lucide-react';

export default function LandingPage() {
  const { setView } = useApp();

  const stats = [
    { value: '3x', label: 'wyższe zaangażowanie pracowników' },
    { value: '41%', label: 'redukcja absencji chorobowej' },
    { value: '67%', label: 'pracowników pozostaje dłużej w firmie' },
    { value: '120 PLN', label: 'zwrot z każdej złotówki inwestycji' },
  ];

  const features = [
    {
      icon: <Sliders className="w-6 h-6" />,
      title: 'Pełna personalizacja oferty',
      desc: 'Wybierz kategorie usług, ustal budżet na pracownika i zdecyduj co ma być obowiązkowe, a co do wyboru.',
      color: 'bg-blue-50 text-blue-600',
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: 'Portal pracownika',
      desc: 'Każdy pracownik samodzielnie dobiera usługi dopasowane do swoich potrzeb w ramach przyznanego budżetu.',
      color: 'bg-purple-50 text-purple-600',
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: 'Analityka i raporty',
      desc: 'Śledź wykorzystanie benefitów, popularność usług i ROI programu wellbeing w czasie rzeczywistym.',
      color: 'bg-green-50 text-green-600',
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: 'Bezpieczeństwo danych',
      desc: 'Zgodność z RODO, anonimizacja danych pracowników, szyfrowanie end-to-end.',
      color: 'bg-orange-50 text-orange-600',
    },
  ];

  const benefits = [
    'Siłownie i baseny (Multisport)',
    'Prywatna opieka medyczna',
    'Wsparcie psychologiczne',
    'Coaching i rozwój osobisty',
    'Catering dietetyczny',
    'Masaże i SPA',
    'Kursy online i e-learning',
    'Sporty ekstremalne',
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="border-b border-gray-100 px-6 py-4 flex items-center justify-between sticky top-0 bg-white/95 backdrop-blur z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">W</div>
          <span className="font-semibold text-gray-900 text-lg">WellBiz</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm text-gray-600">
          <a href="#features" className="hover:text-gray-900 transition-colors">Funkcje</a>
          <a href="#pricing" className="hover:text-gray-900 transition-colors">Cennik</a>
          <a href="#catalog" className="hover:text-gray-900 transition-colors">Usługi</a>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={() => setView('admin')} className="text-sm text-gray-600 hover:text-gray-900 px-4 py-2 transition-colors">
            Panel HR
          </button>
          <button onClick={() => setView('employee')} className="text-sm bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
            Portal pracownika
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section className="px-6 py-20 max-w-6xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-8">
          <Star className="w-4 h-4" />
          Platforma wellbeing #1 dla firm w Polsce
        </div>
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
          Wellbeing dopasowany<br />
          <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            do każdej firmy
          </span>
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-10 leading-relaxed">
          Twórz spersonalizowane pakiety benefitów dla pracowników.
          Ustal budżet, wybierz kategorie usług, a pracownicy sami dobiorą to, czego naprawdę potrzebują.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => setView('admin')}
            className="flex items-center justify-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 text-lg"
          >
            <Building2 className="w-5 h-5" />
            Skonfiguruj pakiet dla firmy
            <ChevronRight className="w-5 h-5" />
          </button>
          <button
            onClick={() => setView('employee')}
            className="flex items-center justify-center gap-2 border-2 border-gray-200 text-gray-700 px-8 py-4 rounded-xl font-semibold hover:border-gray-300 hover:bg-gray-50 transition-all text-lg"
          >
            <Users className="w-5 h-5" />
            Zobacz portal pracownika
          </button>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 py-16">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s, i) => (
            <div key={i} className="text-center text-white">
              <div className="text-4xl font-bold mb-2">{s.value}</div>
              <div className="text-blue-100 text-sm leading-tight">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Jak to działa?</h2>
          <p className="text-gray-600 text-lg">Trzy proste kroki do kompleksowego programu wellbeing</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              step: '01',
              title: 'HR konfiguruje pakiet',
              desc: 'Administrator wybiera dostępne kategorie usług, ustala budżet lub pulę punktów na pracownika oraz decyduje, które usługi są obowiązkowe.',
              action: () => setView('admin'),
              cta: 'Otwórz panel HR →',
              color: 'from-blue-500 to-blue-600',
            },
            {
              step: '02',
              title: 'Pracownik dobiera usługi',
              desc: 'Każdy pracownik loguje się do portalu i w ramach przyznanego budżetu samodzielnie wybiera usługi fitness, zdrowotne, psychologiczne czy edukacyjne.',
              action: () => setView('employee'),
              cta: 'Otwórz portal →',
              color: 'from-purple-500 to-purple-600',
            },
            {
              step: '03',
              title: 'Firma śledzi wyniki',
              desc: 'Raporty w czasie rzeczywistym pokazują wykorzystanie budżetu, najpopularniejsze usługi i wskaźniki wellbeing w całej organizacji.',
              action: () => setView('admin'),
              cta: 'Zobacz raporty →',
              color: 'from-green-500 to-green-600',
            },
          ].map((item) => (
            <div key={item.step} className="relative">
              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${item.color} text-white font-bold text-lg flex items-center justify-center mb-6`}>
                {item.step}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{item.title}</h3>
              <p className="text-gray-600 leading-relaxed mb-4">{item.desc}</p>
              <button onClick={item.action} className="text-blue-600 font-medium hover:text-blue-700 transition-colors">
                {item.cta}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="bg-gray-50 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Wszystko czego potrzebujesz</h2>
            <p className="text-gray-600 text-lg">Kompleksowa platforma zarządzania wellbeing w jednym miejscu</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {features.map((f, i) => (
              <div key={i} className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 flex gap-5">
                <div className={`w-12 h-12 rounded-xl ${f.color} flex items-center justify-center flex-shrink-0`}>
                  {f.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 text-lg mb-2">{f.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Catalog preview */}
      <section id="catalog" className="py-20 max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Ponad 16 usług w 7 kategoriach</h2>
          <p className="text-gray-600 text-lg">Wybieraj spośród sprawdzonych dostawców wellbeing</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {benefits.map((b, i) => (
            <div key={i} className="flex items-center gap-3 bg-white border border-gray-100 rounded-xl p-4 shadow-sm">
              <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
              <span className="text-gray-700 text-sm font-medium">{b}</span>
            </div>
          ))}
        </div>
        <div className="text-center">
          <button onClick={() => setView('admin')} className="bg-blue-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200">
            Skonfiguruj pakiet dla swojej firmy →
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 py-10 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-xs">W</div>
            <span className="font-semibold text-gray-900">WellBiz</span>
          </div>
          <p className="text-gray-500 text-sm">© 2026 WellBiz. Platforma wellbeing dla przedsiębiorstw.</p>
          <div className="flex gap-6 text-sm text-gray-500">
            <a href="#" className="hover:text-gray-900">Polityka prywatności</a>
            <a href="#" className="hover:text-gray-900">RODO</a>
            <a href="#" className="hover:text-gray-900">Kontakt</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
