// Moroccan-market packages. Prices: per person, MAD, "from" — indicative, based on published rates of Moroccan agencies (Dec 2026).
export const destinations = [
  { id: 'omra', name: 'Omra', photo: 'mecca' },
  { id: 'dubai', name: 'Dubaï', photo: 'dubai' },
  { id: 'turquie', name: 'Turquie & Égypte', photo: 'istanbul' },
  { id: 'espagne', name: 'Espagne', photo: 'barcelona' },
  { id: 'malaisie', name: 'Malaisie', photo: 'kl' },
  { id: 'maroc', name: 'Désert du Maroc', photo: 'merzouga' },
];
export const packages = [
  { id: 'p1', dest: 'omra', title: 'Omra Confort', photo: 'mecca', duration: 'Selon dates de départ', price: 12500, tags: ['Vols depuis le Maroc', 'Hôtels Makkah & Madinah', 'Visa et encadrement inclus'], note: 'Départs réguliers toute l’année.' },
  { id: 'p2', dest: 'omra', title: 'Omra VIP 5★', photo: 'medina', duration: 'Selon dates de départ', price: 19900, tags: ['Hébergement 5★', 'Hôtels face au Haram', 'Accompagnateur dédié'], note: 'Formule premium.' },
  { id: 'p3', dest: 'dubai', title: 'Dubaï — 7 jours', photo: 'dubai', duration: '7 jours / 5 nuits', price: 12900, tags: ['Vols + hôtel', 'Transferts aéroport', 'Visite de la ville'], note: 'Idéal en famille ou en couple.' },
  { id: 'p4', dest: 'dubai', title: 'Istanbul & Dubaï', photo: 'dubai2', duration: 'Combiné 2 villes', price: 12500, tags: ['Istanbul et Dubaï', 'Vols + hôtels', 'Excursions optionnelles'], note: 'Tarif d’appel, selon dates.' },
  { id: 'p5', dest: 'turquie', title: 'Istanbul & Charm El-Cheikh', photo: 'istanbul', duration: '11 jours', price: 13950, tags: ['Istanbul puis mer Rouge', 'Vols + hôtels', 'Formule demi-pension'], note: 'Combiné culture et détente.' },
  { id: 'p6', dest: 'espagne', title: 'Barcelone – Valence – Madrid', photo: 'barcelona', duration: 'Circuit 3 villes', price: 13500, tags: ['3 grandes villes', 'Vols + hôtels', 'Visa Schengen : accompagnement'], note: 'Visa à prévoir.' },
  { id: 'p7', dest: 'malaisie', title: 'Malaisie', photo: 'kl', duration: '12 jours', price: 28500, tags: ['Kuala Lumpur et plus', 'Vols + hôtels', 'Circuit guidé'], note: 'Long-courrier.' },
  { id: 'p8', dest: 'maroc', title: 'Merzouga — essentiel', photo: 'merzouga', duration: '3 jours depuis Marrakech', price: 800, tags: ['4×4 climatisé', 'Nuit en bivouac', 'Repas principaux inclus'], note: 'Tarif d’appel, selon date et options.' },
  { id: 'p9', dest: 'maroc', title: 'Merzouga — camp de luxe', photo: 'merzouga2', duration: '3 jours depuis Marrakech', price: 1303, tags: ['Camp de luxe', 'Option dromadaire & quad', 'Dîner sous les étoiles'], note: 'Circuit privé dès 5 865 MAD / pers.' },
];
export const faq = [
  ['Quels documents faut-il pour voyager ?', 'Un passeport valide (généralement 6 mois après le retour) et, selon la destination, un visa. Notre équipe vous accompagne dans les démarches (Schengen, Émirats, Malaisie…).'],
  ['Comment réserver l’Omra ?', 'Choisissez une formule, envoyez votre demande : nous vous confirmons les dates, les hôtels et les documents nécessaires, puis nous gérons le visa et l’encadrement.'],
  ['Les prix sont-ils définitifs ?', 'Les prix « dès » sont des tarifs d’appel par personne qui varient selon la date, la saison et la chambre. Vous recevez un devis écrit précis avant tout paiement.'],
  ['Puis-je payer en plusieurs fois ?', 'Oui, un acompte confirme la réservation et le solde est réglé avant le départ (modalités sur devis).'],
  ['Que comprennent les circuits dans le désert ?', 'Transport en 4×4 climatisé, hébergement en bivouac ou camp, et repas principaux. Chameau, quad et privatisation sont en option.'],
];
