import React, { useState, useEffect } from 'react';
import { 
  Package, 
  TrendingUp, 
  Shield, 
  Users, 
  FileSpreadsheet, 
  BarChart3, 
  CheckCircle2, 
  X, 
  Play,
  Zap,
  Database,
  CreditCard,
  RotateCcw,
  Star,
  ArrowRight,
  Menu,
} from 'lucide-react';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-gray-900 overflow-x-hidden">
<header className="fixed top-0 w-full bg-black z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
           <a href="#" className="flex items-center">
              <img src="/images/istockpro.png" alt="iStockPro Logo" className="h-[92px] w-auto" />
            </a>
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-gray-300 hover:text-white transition-colors">Fonctionnalités</a>
              <a href="#how-it-works" className="text-gray-300 hover:text-white transition-colors">Comment ça marche</a>
              <a href="#pricing" className="text-gray-300 hover:text-white transition-colors">Tarifs</a>
              <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg font-medium transition-all duration-300 transform hover:scale-105">
                Demander une démo
              </button>
            </nav>
            <button 
              className="md:hidden text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>
      
<section className="relative pt-40 pb-20 bg-black overflow-hidden">
  {/* Fond */}
  <div 
    className="absolute inset-0 z-0 opacity-40"
    style={{
      backgroundImage: 'linear-gradient(rgba(29, 78, 216, 0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(29, 78, 216, 0.4) 1px, transparent 1px)',
      backgroundSize: '40px 40px',
    }}
  ></div>
  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black z-0"></div>

  <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10">
    {/* Colonne de texte */}
    <div className="text-center lg:text-left text-white animate-element-fade-in" style={{animationDelay: '0.5s'}}>
      <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
        Analyse. Contrôle. <br/>
        <span className="text-blue-400">Maîtrise totale.</span>
      </h1>
      <p className="text-xl md:text-2xl text-gray-300 mb-10 max-w-xl mx-auto lg:mx-0">
        La plateforme SaaS qui révolutionne la gestion de stock pour les boutiques Apple. Import automatique, suivi IMEI, gestion des dettes.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center">
        <button className="bg-white hover:bg-gray-200 text-black px-8 py-4 rounded-xl font-medium text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-2xl">
          <Zap className="w-5 h-5 inline-block mr-2" />
          Démarrer maintenant
        </button>
        <button className="border-2 border-gray-600 hover:border-white text-gray-300 hover:text-white px-8 py-4 rounded-xl font-medium text-lg transition-all duration-300 flex items-center">
          <Play className="w-5 h-5 mr-2" />
          Voir la démo
        </button>
      </div>
    </div>

    {/* Colonne de l'animation - APPARENTS BIEN SÉPARÉS */}
    <div className="relative h-[500px] lg:h-[600px]">
      <p className="absolute top-0 left-0 text-blue-400 text-sm font-mono animate-element-fade-in" style={{animationDelay: '1s'}}>
        [SCAN SYSTÈME INITIÉ... ANALYSE DES ACTIFS...]
      </p>

      {/* Ligne de scan */}
      <div className="absolute left-0 w-full h-2 bg-blue-300/60 rounded-full shadow-[0_0_25px_8px_rgba(59,130,246,0.6)] z-20 animate-scan-line-effect opacity-0"></div>

      {/* iPhone - Positionné en haut à gauche */}
      <div className="absolute top-[15%] left-[10%] w-40 lg:w-56 h-auto animate-element-fade-in animate-float" style={{animationDelay: '0.5s'}}>
        <img src="/images/iphone-wireframe.png" alt="iPhone Wireframe" className="w-full h-full object-contain opacity-100 animate-wireframe-out" style={{ animationDelay: '3s' }}/>
        <img src="/images/iphone-final.png" alt="iPhone Final" className="absolute top-0 left-0 w-full h-full object-contain opacity-0 animate-final-in animate-pulse-slow" style={{ animationDelay: '3s' }}/>
      </div>

      {/* Watch - Positionné en haut à droite */}
      <div className="absolute top-[10%] right-[10%] w-24 lg:w-32 h-auto animate-element-fade-in animate-float-reverse" style={{animationDelay: '0.7s'}}>
        <img src="/images/watch-wireframe.png" alt="Watch Wireframe" className="w-full h-full object-contain opacity-100 animate-wireframe-out" style={{ animationDelay: '2.6s' }}/>
        <img src="/images/watch-final.png" alt="Watch Final" className="absolute top-0 left-0 w-full h-full object-contain opacity-0 animate-final-in animate-pulse-slow" style={{ animationDelay: '2.6s' }}/>
      </div>

      {/* iPad - Positionné en bas au centre */}
      <div className="absolute bottom-[10%] left-1/2 -translate-x-1/2 w-44 lg:w-60 h-auto animate-element-fade-in animate-float" style={{animationDelay: '0.9s'}}>
        <img src="/images/ipad-wireframe.png" alt="iPad Wireframe" className="w-full h-full object-contain opacity-100 animate-wireframe-out" style={{ animationDelay: '3.4s' }} />
        <img src="/images/ipad-final.png" alt="iPad Final" className="absolute top-0 left-0 w-full h-full object-contain opacity-0 animate-final-in animate-pulse-slow" style={{ animationDelay: '3.4s' }}/>
      </div>
    </div>
  </div>
</section>

      {/* ... Le reste du contenu de la page reste inchangé ... */}
       <section className="py-20 bg-gradient-to-r from-gray-50 to-blue-50">
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Transformez votre <span className="text-blue-500">gestion</span>
        </h2>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Découvrez la différence entre une gestion traditionnelle et iStockPro
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-start">
        <div className="bg-white rounded-2xl p-8 shadow-xl border-l-4 border-red-500">
          <h3 className="text-2xl font-bold text-red-600 mb-8 flex items-center">
             <X className="w-8 h-8 mr-3 bg-red-100 p-1 rounded-full" />
            Sans iStockPro
          </h3>
          <div className="space-y-4">
            {[
              "Fichiers Excel perdus et non synchronisés",
              "Erreurs de stock fréquentes",
               "Suivi des dettes sur papier",
              "Pas de vision globale en temps réel",
              "Import manuel chronophage",
              "Risque de vols et pertes non détectées"
            ].map((item, index) => (
               <div key={index} className="flex items-start group">
                <X className="w-5 h-5 text-red-500 mr-3 mt-0.5 group-hover:scale-110 transition-transform" />
                <span className="text-gray-700">{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-xl border-l-4 border-green-500">
          <h3 className="text-2xl font-bold text-green-600 mb-8 flex items-center">
            <CheckCircle2 className="w-8 h-8 mr-3 bg-green-100 p-1 rounded-full" />
            Avec iStockPro
          </h3>
          <div className="space-y-4">
            {[
              "Stock centralisé en temps réel",
              "Import CSV/PDF en un clic",
              "Dashboard des dettes automatisé",
              "Suivi précis par numéro IMEI",
              "Historique complet de chaque appareil",
              "Sécurité et traçabilité totale"
            ].map((item, index) => (
              <div key={index} className="flex items-start group">
                <CheckCircle2 className="w-5 h-5 text-green-500 mr-3 mt-0.5 group-hover:scale-110 transition-transform" />
                <span className="text-gray-700">{item}</span>
              </div>
            ))}
           </div>
        </div>
      </div>
    </div>
  </section>
   

      <section id="how-it-works" className="py-20 bg-black text-white relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
               Comment ça <span className="text-blue-400">marche</span> ?
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Trois étapes simples pour révolutionner votre gestion de stock
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
               { step: "01", title: "Importez vos lots", description: "Glissez-déposez vos fichiers CSV ou PDF. Notre IA extrait automatiquement tous les numéros IMEI et références produits.", icon: <FileSpreadsheet className="w-12 h-12" />, color: "blue" },
              { step: "02", title: "Gérez votre inventaire", description: "Tableau de bord temps réel avec filtres avancés, alertes de stock, et suivi précis de chaque appareil.", icon: <Database className="w-12 h-12" />, color: "blue" },
              { step: "03", title: "Suivez vos ventes", description: "Enregistrez les ventes, gérez les paiements partiels, suivez les dettes clients avec notifications automatiques.", icon: <CreditCard className="w-12 h-12" />, color: "blue" }
            ].map((step, index) => (
              <div key={index} className="relative group">
                <div className="bg-gray-900 hover:bg-gray-800 p-8 rounded-2xl transition-all duration-300 transform group-hover:scale-105 border border-gray-800 hover:border-blue-500/50">
                   <div className="text-6xl font-bold text-blue-500/20 mb-4">{step.step}</div>
                  <div className={`text-blue-400 mb-6`}>{step.icon}</div>
                  <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
                  <p className="text-gray-300 leading-relaxed">{step.description}</p>
                </div>
                {index < 2 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <ArrowRight className="w-8 h-8 text-blue-400" />
                  </div>
                )}
               </div>
            ))}
          </div>
        </div>
      </section>

      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Fonctionnalités <span className="text-blue-500">avancées</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Tout ce dont vous avez besoin pour gérer vos boutiques Apple comme un pro
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
             {[
              { icon: <Package className="w-8 h-8" />, title: "Gestion de Stock", description: "Suivi IMEI, alertes de stock, catégories produits" },
              { icon: <TrendingUp className="w-8 h-8" />, title: "Analytics Ventes", description: "Tableaux de bord, rapports détaillés, prévisions" },
              { icon: <RotateCcw className="w-8 h-8" />, title: "Gestion Retours", description: "Traçabilité complète, échanges, remboursements" },
               { icon: <Shield className="w-8 h-8" />, title: "Sécurité", description: "Chiffrement, accès multi-niveaux, sauvegardes" },
              { icon: <Users className="w-8 h-8" />, title: "Multi-boutiques", description: "Gestion centralisée de plusieurs points de vente" },
              { icon: <BarChart3 className="w-8 h-8" />, title: "Reporting", description: "Exports automatiques, analyses personnalisées" },
              { icon: <CreditCard className="w-8 h-8" />, title: "Gestion Dettes", description: "Suivi paiements, relances automatiques" },
              { icon: <Star className="w-8 h-8" />, title: "Support Premium", description: "Assistance dédiée, formation incluse" }
            ].map((feature, index) => (
              <div key={index} className="group">
                <div className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-2xl border border-gray-100 hover:border-blue-200 transition-all duration-300 transform group-hover:scale-105 hover:shadow-xl">
                   <div className="text-blue-500 mb-4 group-hover:scale-110 transition-transform">{feature.icon}</div>
                  <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              </div>
            ))}
           </div>
        </div>
      </section>

      <section id="pricing" className="py-20 bg-gradient-to-br from-gray-900 to-black text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Tarifs <span className="text-blue-400">transparents</span>
             </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Choisissez le plan qui correspond à la taille de votre boutique
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
               { name: "Starter", price: "50 000 ", period: "FCFA/mois", description: "Parfait pour débuter", features: [ "Jusqu'à 1000 produits", "1 boutique", "Import CSV/PDF", "Dashboard basique", "Support email" ], popular: false },
              { name: "Business", price: "100 000 ", period: "FCFA/mois", description: "Le plus populaire", features: [ "Jusqu'à 10000 produits", "3 boutiques", "Analytics avancées", "Gestion des dettes", "Support prioritaire", "API access" ], popular: true },
              { name: "Enterprise", price: "Sur mesure", period: "", description: "Pour les gros volumes", features: [ "Produits illimités", "Boutiques illimitées", "Intégrations personnalisées", "Formation sur site", "Support dédié 24/7", "SLA garantie" ], popular: false }
            ].map((plan, index) => (
              <div key={index} className={`relative ${plan.popular ? 'transform scale-105' : ''}`}>
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-blue-500 text-white px-6 py-2 rounded-full text-sm font-medium">Plus Populaire</span>
                  </div>
                 )}
                <div className={`bg-gray-800 hover:bg-gray-700 p-8 rounded-2xl border transition-all duration-300 ${plan.popular ? 'border-blue-500 shadow-2xl shadow-blue-500/20' : 'border-gray-700 hover:border-gray-600'}`}>
                  <div className="text-center mb-8">
                    <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                    <p className="text-gray-400 mb-4">{plan.description}</p>
                    <div className="text-4xl font-bold">{plan.price}<span className="text-lg text-gray-400">{plan.period}</span></div>
                   </div>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center">
                         <CheckCircle2 className="w-5 h-5 text-green-400 mr-3" />
                        <span className="text-gray-300">{feature}</span>
                      </li>
                    ))}
                  </ul>
                   <button className={`w-full py-3 rounded-xl font-medium transition-all duration-300 ${plan.popular ? 'bg-blue-500 hover:bg-blue-600 text-white' : 'bg-gray-700 hover:bg-gray-600 text-gray-200'}`}>
                    Choisir ce plan
                  </button>
                </div>
              </div>
            ))}
          </div>
         </div>
      </section>

      <footer className="bg-black text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                   <Package className="w-5 h-5 text-black" />
                </div>
                <span className="text-2xl font-bold text-white">iStockPro</span>
              </div>
              <p className="text-gray-400 leading-relaxed">
                 La solution SaaS qui révolutionne la gestion de stock pour les boutiques Apple.
               </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Produit</h4>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-white transition-colors">Fonctionnalités</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Tarifs</a></li>
                 <li><a href="#" className="hover:text-white transition-colors">Démo</a></li>
                <li><a href="#" className="hover:text-white transition-colors">API</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Support</h4>
               <ul className="space-y-2">
                <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Formation</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
              </ul>
             </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Entreprise</h4>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-white transition-colors">À propos</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Carrières</a></li>
                 <li><a href="#" className="hover:text-white transition-colors">Mentions légales</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Confidentialité</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-12 pt-8 text-center">
            <p>&copy; 2025 iStockPro. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;