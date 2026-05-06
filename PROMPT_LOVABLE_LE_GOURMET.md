━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PROMPT LOVABLE — LE GOURMET
L'adresse gastronomique qui change Lomé · Quartier de la Caisse, Togo
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

---

## — VISION GLOBALE —

Le visiteur arrive sur le site comme il arrive au restaurant : quelque chose dans l'air change. La lumière est différente. L'interface ne s'impose pas — elle s'ouvre, doucement, comme une salle dont les bougies s'allument une à une. Le noir de la calligraphie du logo — ce même noir absolu, élégant, intemporel — donne le ton : ici, on ne joue pas à être gastronomique, on l'est. Derrière chaque plat présenté, il y a une cuisine qui maîtrise. Derrière chaque photo, une lumière chaude qui rappelle les soirées à Lomé quand la nuit tombe sur la Caisse et que les tables commencent à se remplir. Le visiteur fait défiler, il sent le cuir des sièges, il entend presque le jazz du Garden, il voit la cave à vins. Avant même de passer commande, il a déjà réservé mentalement.

---

## — ARCHITECTURE GLOBALE — MÊME PROJET REACT, MÊME CODEBASE

```
PAGES DE L'APPLICATION

━ PUBLIC (navigation principale) ━
  /           → Home     : hero cinématique, ambiance, CTA vers /menu
  /about      → À propos : histoire, Le Garden, philosophie
  /contact    → Contact  : adresse, horaires, WhatsApp, réseaux
  /menu       → Menu     : catalogue complet, panier, commande WhatsApp

━ ACCÈS RESTREINT (aucun lien dans la navigation publique) ━
  /admin      → Dashboard admin : protégé par mot de passe hardcodé
  /menu/scan  → Menu sur place  : identique à /menu + modal table bloquant

NAVIGATION PUBLIQUE :
  Mobile  : bottom navigation bar fixe (Home | Menu | À propos | Contact)
  Desktop : top navbar horizontale, fond semi-transparent avec blur
  → NE PAS créer de lien vers /admin ni /menu/scan dans la navigation
  → Ces pages sont accessibles uniquement en tapant l'URL directement dans le navigateur
```

---

## — DIRECTION ESTHÉTIQUE —

**Nom de la direction** : "Gastronomique nocturne — élégance scripturale togolaise"

**Ce que le site N'EST PAS :**

- Pas un restaurant africain générique avec motifs kente, couleurs orange-rouge et fond clair criard
- Pas un template "fine dining" européen stérilisé, froid, sans âme ni ancrage
- Pas une page de livraison rapide avec fond blanc et photos produit sur fond neutre

**Ce que le site EST :**

- Un éditorial gastronomique nocturne : ambiance sombre et veloutée, lumières au tungstène, typographie scripturale qui rappelle le logo existant
- L'élégance d'un restaurant parisien haut de gamme — mais ancré à Lomé : chaleur humaine togolaise, matières naturelles (bois sombre, pierre, végétation du Garden), lumières de soirée équatoriale
- Une référence visuelle hybride : Noma Tokyo rencontre un palace d'Abidjan un soir de jazz

**Comportement de la grille** : éditorial, asymétrique, généreux en espaces négatifs — jamais surchargé

**Caractère général** : fond très sombre (#0D0D0D à #1A1208), textures subtiles, animations lentes et fluides, présence forte de la typographie

---

## — PALETTE —

```
Fond principal   | Noir profond, presque encré             | #0D0D0D  | Arrière-plan global, hero, sections
Fond secondaire  | Brun nuit, chaud, comme un cuir vieilli | #1A1208  | Cards, sections alternées, footer
Texte principal  | Ivoire doux, jamais blanc pur            | #F5EDD6  | Corps de texte, titres, labels
Accent or        | Or chaud Lomé, soleil couchant           | #C9A84C  | UNIQUEMENT : CTA, prix, bordures accent, badge panier — max 20% de l'interface
Vert WhatsApp    | Standard WhatsApp                        | #25D366  | UNIQUEMENT : bouton WhatsApp CTA, icône MessageCircle
```

---

## — TYPOGRAPHIE —

**Font 1 : Cormorant Garamond** (Google Fonts)
→ Police de caractère à empattement, haute gamme, qui évoque les menus imprimés des palaces. Élégance intemporelle.

- Hero (nom du restaurant) : 72px desktop / 48px mobile, weight 300, tracking 0.08em, MAJUSCULES
- Titres de section : 40px desktop / 28px mobile, weight 400, tracking 0.04em, casse naturelle
- Noms des plats : 20px, weight 500, tracking 0.02em
- Citation About : 32px, weight 300, italic, tracking 0.03em

**Font 2 : Inter** (Google Fonts)
→ Sans-serif neutre et lisible, pour tout ce qui est fonctionnel : descriptions, prix, navigation, boutons.

- Descriptions plats : 14px, weight 400, line-height 1.7, letter-spacing 0.01em
- Prix : 18px, weight 700, couleur #C9A84C
- Labels catégories : 11px, weight 600, MAJUSCULES, tracking 0.12em
- Navigation / Boutons : 13px, weight 500, MAJUSCULES, tracking 0.08em
- Corps About / Contact : 15px, weight 400, line-height 1.8

---

## — ICÔNES —

**Règle absolue : ZÉRO emoji dans l'interface. Partout, jamais, aucun.**
Toute représentation visuelle passe exclusivement par des icônes vectorielles `lucide-react`.

```
Stroke width global : 1.5 (élégant, premium)

Mapping obligatoire :
- Nav home       : Home              - Nav menu     : UtensilsCrossed
- Nav about      : Info              - Nav contact  : MapPin
- CartFab        : ShoppingCart      - Ajouter      : Plus
- Enlever        : Minus             - Supprimer    : Trash2
- WhatsApp CTA   : MessageCircle (#25D366)
- Table (modal)  : Hash
- Adresse        : MapPin            - Horaires     : Clock
- Téléphone      : Phone             - Instagram    : Instagram
- Admin logout   : LogOut            - Admin save   : Save
- Admin edit     : Pencil            - Admin delete : Trash2
- Admin export   : Copy              - Statut open  : CheckCircle
- Statut fermé   : XCircle           - Cave à vins  : Wine
- Réservation    : CalendarCheck
```

---

## — ÉCRAN DE CHARGEMENT —

Fond : #0D0D0D
Logo "Le Gourmet" en calligraphie scripturale apparaît en fade — opacity 0 → 1, 600ms ease-out
Sous le logo : "Restaurant Gastronomique" en Cormorant Garamond, 13px, tracking 0.2em, MAJUSCULES, ivoire #F5EDD6
Ligne dorée horizontale (#C9A84C) se dessine de gauche à droite en 400ms, delay 300ms, easing ease-in-out
Durée totale : 1.8s — disparition en fade global 400ms ease-in
Pas de spinner. Pas de barre de progression. Pas de texte "Chargement...".

---

## — NAVIGATION —

**Desktop :**

- Top navbar fixe, hauteur 72px, fond #0D0D0D90 avec backdrop-filter blur(20px)
- Logo calligraphie à gauche, liens centrés (Home · Menu · À propos · Contact), aucun lien vers /admin ou /menu/scan
- Liens : Inter 13px, MAJUSCULES, tracking 0.08em, couleur #F5EDD6, hover couleur #C9A84C avec transition 200ms ease
- CTA "Réserver" à droite : bordure #C9A84C 1px, padding 10px 24px, hover : fond #C9A84C, texte #0D0D0D, transition 250ms ease

**Mobile :**

- Bottom navigation bar fixe, hauteur 64px, fond #0D0D0D, bordure top 1px solid #2A2A2A
- 4 onglets : Home (Home) · Menu (UtensilsCrossed) · À propos (Info) · Contact (MapPin)
- Onglet actif : icône + label couleur #C9A84C, stroke 1.5
- Onglet inactif : couleur #666666

---

## — VOLET 1 : SITE VITRINE + COMMANDE (`/`, `/about`, `/contact`, `/menu`) —

### Page Home (`/`)

**Hero 100vh :**
Photo gastronomique plein écran — Unsplash query : "fine dining dark restaurant candlelight plated food". Overlay gradient : linear-gradient(to bottom, #0D0D0D20 0%, #0D0D0D90 60%, #0D0D0D 100%). Centré verticalement.

- Pré-titre : "RESTAURANT GASTRONOMIQUE · LOMÉ", Inter 11px, tracking 0.2em, #C9A84C, fade-in 0→1 en 600ms
- Titre principal : "Le Gourmet", Cormorant Garamond 80px desktop / 52px mobile, weight 300, #F5EDD6, fade-in + translateY(20px→0) en 800ms delay 200ms
- Sous-titre : "La gastronomie au cœur de la Caisse", Cormorant Garamond 22px italic, #F5EDD6 opacity 0.75, fade-in delay 400ms
- CTA "Découvrir le menu" : fond #C9A84C, texte #0D0D0D, Inter 13px MAJUSCULES, padding 16px 40px, border-radius 0 (pas de rounded), fade-in delay 600ms
- Scroll indicator : ligne verticale animée qui descend, 2px solid #C9A84C, 40px de hauteur, animation loop translateY(0→10px), durée 1.5s infinite ease-in-out

**Section "Trois promesses" :**
Fond #1A1208. Trois colonnes desktop / scroll horizontal mobile.
Icônes : Wine (cave à vins), UtensilsCrossed (cuisine raffinée), Music (jazz & ambiance Le Garden). Stroke 1.5, taille 32px, couleur #C9A84C.
Titre colonne : Cormorant Garamond 22px. Description : Inter 14px, #F5EDD6 opacity 0.7.
Séparateurs : lignes verticales 1px #C9A84C opacity 0.3.
Révélation scroll : translateY(30px→0) + opacity(0→1), 500ms ease-out, stagger 150ms entre colonnes.

**Section ambiance :**
Grille asymétrique : 1 grande image (2/3 largeur) + 2 petites empilées (1/3 largeur). Border-radius : 0. Traitement CSS uniforme : filter brightness(0.85) saturate(1.1).
Queries Unsplash : "restaurant garden tropical night lomé", "whisky bar dark wood elegant", "chef plating fine dining togo africa".
Overlay hover sur chaque image : fond #0D0D0D40, transition 300ms.

**Élément signature : Citation du restaurant**
Section fond #0D0D0D. Citation centrée Cormorant Garamond 36px italic weight 300, max-width 700px, centré, couleur #F5EDD6. Ligne dorée horizontale au-dessus et en-dessous, width 60px, centré, margin 24px auto.
Texte : "Une cuisine qui parle. Des produits qui racontent. Une salle qui retient."
Révélation : clip-path(inset(0 100% 0 0) → inset(0 0% 0 0)) sur la ligne, 600ms; puis fade-in texte delay 300ms.

**Section horaires + CTA contact :**
Fond #1A1208. Two columns : horaires à gauche, CTA WhatsApp à droite.
Horaires : Inter 14px, ligne par ligne. Statut ouvert/fermé en temps réel (CheckCircle vert / XCircle rouge selon heure actuelle et jours, calcul JS côté client).
CTA : "Réserver par WhatsApp", MessageCircle #25D366, pleine largeur mobile, border-radius 0.

---

### Page About (`/about`)

**Ouverture éditoriale :**
Image demi-écran gauche (photo du restaurant ou du Garden — Unsplash : "tropical garden restaurant lomé night") + texte demi-écran droite. Sur mobile : image plein écran 50vh puis texte.

**Histoire :**
Cormorant Garamond pour titres, Inter pour corps. Paragraphes aérés, line-height 1.8. Présenter : la vision gastronomique, le Garden (espace extérieur luxuriant et jazzy), la cave à vins & whiskies (200+ références). Chaque bloc révélé au scroll : translateY(20px→0) + opacity(0→1), 500ms ease-out.

**Élément signature : Le Garden en vedette**
Section pleine largeur — Unsplash : "tropical garden restaurant outdoor night". Overlay gradient diagonal #0D0D0D60. Titre Cormorant Garamond 48px centré. Sous-titre Inter 14px. Pas de bordure arrondie. Effet parallax léger sur l'image (transform translateY(0→-30px) sur scroll, vitesse 0.3x).

---

### Page Contact (`/contact`)

**Informations vérifiées :**

```
Adresse  : Quartier de la Caisse, à côté de la Poste — Lomé, Togo
Horaires : Mardi au Dimanche — 11h30–15h00 et 19h00–23h00
Téléphone: +228 90 43 43 35 / 91 92 93 83
Instagram: @legourmetlome
Lundi    : FERMÉ
```

**Indicateur ouvert/fermé en temps réel :**
Calculer côté JS : si heure actuelle (fuseau Africa/Lome, UTC+0) est dans 11h30-15h00 ou 19h00-23h00 et jour !== lundi → afficher "OUVERT" (CheckCircle #25D366) sinon "FERMÉ" (XCircle #C04E4E).

**Layout :**

- Colonne gauche : adresse (MapPin), horaires (Clock), téléphone (Phone)
- Bouton WhatsApp CTA pleine largeur : fond #25D366, texte #FFFFFF, icône MessageCircle, Inter 14px MAJUSCULES — lien `https://wa.me/22890434335`
- Icônes réseaux : Instagram, taille 18px, stroke 1.5, #F5EDD6, hover #C9A84C, transition 200ms
- Google Maps embed (iframe) : Quartier de la Caisse, Lomé, Togo — hauteur 280px desktop / 220px mobile, border 0, filtre CSS pour assombrir légèrement (filter: brightness(0.8) saturate(0.9))

---

### Page Menu (`/menu`) — composant partagé MenuPage(scanMode: false)

Voir section COMPOSANTS MENU PARTAGÉS ci-dessous.

Message WhatsApp — mode classique :

```javascript
const message = `Commande Le Gourmet :\n${items}\n\nTotal : ${total} FCFA`;
window.open(
  `https://wa.me/22890434335?text=${encodeURIComponent(message)}`,
  "_blank",
);
```

---

## — VOLET 2 : DASHBOARD ADMIN (`/admin`) —

### Architecture données

```
- Toutes les données (menu, catégories, infos restaurant) sont stockées dans
  localStorage["restaurantData"] par l'admin.
- Les pages /menu et /menu/scan LISENT depuis localStorage["restaurantData"]
  avec fallback sur DEFAULT_DATA hardcodé dans le code.
- L'admin écrit → le menu lit (fonctionne sur le même appareil/navigateur).

LIMITATION : localStorage est propre à chaque navigateur. Les modifications
via /admin ne se synchronisent PAS automatiquement sur les téléphones des clients.
Usage recommandé : le restaurateur utilise /admin pour construire son menu,
puis clique "Exporter la config" pour récupérer le JSON à transmettre
à son développeur qui met à jour DEFAULT_DATA dans le code source.
```

### Protection par mot de passe

```javascript
// Constante hardcodée — À CHANGER AVANT DÉPLOIEMENT
const ADMIN_PASSWORD = "gourmet2025";

function handleLogin(input) {
  if (input === ADMIN_PASSWORD) {
    localStorage.setItem("adminAuth", "true");
    // Rediriger vers le dashboard
  } else {
    // Afficher erreur "Mot de passe incorrect"
  }
}
// Guard /admin : si adminAuth !== "true" → afficher écran de login
// Logout : localStorage.removeItem("adminAuth")
```

### Structure DEFAULT_DATA

```javascript
const DEFAULT_DATA = {
  restaurant: {
    name: "Le Gourmet",
    whatsapp: "22890434335",
    address: "Quartier de la Caisse, à côté de la Poste, Lomé, Togo",
    hours: "Mar–Dim : 11h30–15h00 · 19h00–23h00 | Lundi : Fermé",
    tagline: "Restaurant Gastronomique à Lomé",
    instagram: "https://www.instagram.com/legourmetlome/",
    facebook: "",
  },
  categories: [
    { id: "cat_1", name: "Entrées", order: 0 },
    { id: "cat_2", name: "Poissons & Fruits de mer", order: 1 },
    { id: "cat_3", name: "Viandes & Grillades", order: 2 },
    { id: "cat_4", name: "Accompagnements", order: 3 },
    { id: "cat_5", name: "Desserts", order: 4 },
    { id: "cat_6", name: "Boissons", order: 5 },
    { id: "cat_7", name: "Bar Craft & Vins", order: 6 },
  ],
  items: [
    {
      id: "item_1",
      categoryId: "cat_1",
      name: "Carpaccio de thon",
      description: "Thon rouge, vinaigrette agrumes, herbes fraîches",
      price: 8500,
      imageUrl: "",
      available: true,
      order: 0,
    },
    {
      id: "item_2",
      categoryId: "cat_2",
      name: "Homard grillé",
      description: "Homard entier, beurre citronné, légumes de saison",
      price: 28000,
      imageUrl: "",
      available: true,
      order: 0,
    },
    {
      id: "item_3",
      categoryId: "cat_3",
      name: "Côte de bœuf",
      description: "300g, sauce au poivre, gratin dauphinois",
      price: 22000,
      imageUrl: "",
      available: true,
      order: 0,
    },
  ],
};

function getRestaurantData() {
  try {
    const stored = localStorage.getItem("restaurantData");
    return stored ? JSON.parse(stored) : DEFAULT_DATA;
  } catch {
    return DEFAULT_DATA;
  }
}

function saveRestaurantData(data) {
  localStorage.setItem("restaurantData", JSON.stringify(data));
}
```

### Sections du dashboard admin

```
/admin — Écran de login si non authentifié :
  Fond #F8F9FA, champ mot de passe centré verticalement, label "Mot de passe administrateur",
  bouton "Connexion", message d'erreur si incorrect. Logo Le Gourmet en petit.

/admin — Dashboard si authentifié, 4 onglets :

1. MENU (section par défaut)
   - Liste tous les plats groupés par catégorie
   - Toggle disponible/indisponible par plat (switch UI)
   - Bouton "Ajouter un plat" → formulaire : nom, description, prix (FCFA), catégorie, image URL
   - Bouton "Modifier" (Pencil lucide-react) par plat → formulaire pré-rempli
   - Bouton "Supprimer" (Trash2) avec confirmation modale

2. CATÉGORIES
   - Liste des catégories avec nombre de plats
   - Ajouter / renommer / supprimer une catégorie
   - Réordonner (boutons ChevronUp / ChevronDown lucide-react)

3. PARAMÈTRES DU RESTAURANT
   - Nom, tagline, numéro WhatsApp, adresse, horaires, Instagram
   - Bouton "Sauvegarder" (icône Save, lucide-react)

4. EXPORT / CONFIG
   - Bouton "Copier la config JSON" → presse-papier (icône Copy)
   - Instruction : "Partagez ce JSON avec votre développeur pour mettre à jour les données par défaut du site"
   - Bouton "Réinitialiser aux données par défaut" avec confirmation

En haut du dashboard : bouton "Déconnexion" (icône LogOut, lucide-react, top-right)
```

**Design du dashboard :**
Sobre et fonctionnel — distinct du style du site public. Fond #F8F9FA, accents bleu-gris sombres (#2D3748), typographie Inter lisible. Mobile-first : le restaurateur gère depuis son téléphone. Aucun style "restaurant" ici — look outil professionnel neutre.

---

## — VOLET 3 : MENU SUR PLACE (`/menu/scan`) —

```
COMPOSANT PARTAGÉ : MenuPage(scanMode: boolean)
  → /menu       : <MenuPage scanMode={false} />
  → /menu/scan  : <MenuPage scanMode={true}  />

COMPORTEMENT /menu/scan :
  1. Au chargement : lire localStorage["tableNumber"]
  2. Si vide → afficher TableModal bloquant
  3. Le client saisit son numéro de table → valide
  4. Stocker dans localStorage["tableNumber"] → déverrouiller le menu
  5. Aucune interaction avec le menu avant validation du numéro de table

TABLEMODAL — RÈGLES STRICTES :
  - Non-dismissable : pas de croix, overlay non-cliquable, pas d'Escape
  - Saisie TOUJOURS manuelle — NE PAS lire de paramètre ?table= dans l'URL
  - Input centré, grand (52px height), placeholder "ex : 12"
  - Bouton "Confirmer" : fond #C9A84C, texte #0D0D0D, pleine largeur, border-radius 0
  - Titre : "Votre numéro de table ?" (Cormorant Garamond 28px)
  - Sous-titre : "Entrez le numéro inscrit sur votre table" (Inter 14px)
  - Icône Hash (lucide-react, 40px, stroke 1.5, #C9A84C)
  - Fond modal : #1A1208, overlay #0D0D0D90
  - Entrée : fondu + scale(0.95→1), 300ms ease-out
```

Message WhatsApp — mode scan :

```javascript
const tableNumber = localStorage.getItem("tableNumber");
const message = `Commande Le Gourmet — Table ${tableNumber} :\n${items}\n\nTotal : ${total} FCFA`;
window.open(
  `https://wa.me/22890434335?text=${encodeURIComponent(message)}`,
  "_blank",
);
```

---

## — COMPOSANTS MENU PARTAGÉS (`/menu` et `/menu/scan`) —

```
CategoryNav (sticky top, en-dessous de la navbar ou tout en haut mobile)
  - Scroll horizontal, pills arrondies, fond #1A1208
  - Catégorie active : fond #C9A84C, texte #0D0D0D
  - Catégorie inactive : fond transparent, texte #F5EDD6 opacity 0.6, bordure 1px #2A2A2A
  - Clic → scroll fluide (behavior: smooth) vers la section correspondante
  - Données lues depuis getRestaurantData().categories

MenuItemCard
  - Fond #1A1208, bordure bottom 1px solid #2A2A2A
  - Image 4:3, border-radius 8px, filter brightness(0.9)
  - Nom : Cormorant Garamond 18px weight 500 #F5EDD6
  - Description : Inter 13px line-height 1.6 #F5EDD6 opacity 0.65, 2 lignes max (overflow ellipsis)
  - Prix : Inter 17px weight 700 #C9A84C (format "22 000 FCFA")
  - Bouton "+" : 36x36px, fond #C9A84C, texte #0D0D0D, border-radius 50%, icône Plus 18px stroke 2
  - Animation ajout : scale(1→1.2→1) 300ms spring (cubic-bezier(0.34,1.56,0.64,1))
  - Si dans panier : row [Minus | count | Plus] — count Inter 16px weight 600 #F5EDD6
  - Données : filtrer par available: true uniquement

CartFab
  - Fixed bottom-right (bottom: 80px desktop / 88px mobile — au-dessus bottom nav)
  - 56x56px, fond #C9A84C, ShoppingCart 22px #0D0D0D, border-radius 50%
  - Badge count : 20px, fond #0D0D0D, texte #C9A84C, Inter 11px weight 700
  - Animation badge : scale(1→1.3→1) 250ms spring à chaque changement
  - Visible UNIQUEMENT si panier non vide (animation entrée : scale(0→1) 200ms ease-out)
  - Clic → ouvre CartDrawer

CartDrawer
  - Mobile : bottom sheet — translateY(100%→0) 380ms cubic-bezier(0.32,0.72,0,1), hauteur max 80vh
  - Desktop : drawer droit 400px — translateX(100%→0) 350ms cubic-bezier(0.32,0.72,0,1)
  - Fond #1A1208, overlay fond #0D0D0D70
  - Header : "Ma commande" Cormorant Garamond 24px + icône X (XCircle) pour fermer
  - Liste articles : nom + prix + row [Minus | count | Plus | Trash2]
  - Champ note optionnelle : "Remarques pour la cuisine (allergies, cuisson...)"
  - Sous-total : Inter 16px weight 600 #C9A84C
  - Bouton WhatsApp CTA : fond #25D366, texte #FFFFFF, icône MessageCircle 20px, pleine largeur, Inter 14px MAJUSCULES
  - Panier persisté en localStorage["cart"]
  - État vide : ShoppingCart 56px opacity 0.25 centré + "Votre panier est vide" Inter 14px — aucun emoji
```

---

## — ANIMATIONS SYSTÈME —

```
Scroll reveals (toutes les sections) :
  Entrée : opacity(0→1) + translateY(24px→0)
  Durée : 500ms
  Easing : cubic-bezier(0.25, 0.46, 0.45, 0.94)
  Stagger entre éléments d'un même groupe : 100ms

Transitions entre pages :
  Sortie : opacity(1→0) 200ms ease-in
  Entrée : opacity(0→1) 300ms ease-out, delay 50ms
  Pas de translateX, pas de slide — fondu pur

Hover boutons CTA :
  Scale(1→1.02) + légère élévation (box-shadow 0 8px 24px #C9A84C20)
  Durée : 200ms ease

Hover cards plat :
  Légère élévation fond : background #1F1810
  Durée : 200ms ease

Liens navigation :
  Couleur #F5EDD6 → #C9A84C, 200ms ease

Bottom sheet CartDrawer :
  Entrée : translateY(100%→0) 380ms cubic-bezier(0.32,0.72,0,1)
  Sortie : translateY(0→100%) 300ms cubic-bezier(0.4,0,0.2,1)
  Overlay : opacity(0→0.7) 350ms ease

Badge panier :
  Scale(1→1.3→1) 250ms cubic-bezier(0.34,1.56,0.64,1) à chaque incrément

TableModal :
  Entrée : opacity(0→1) + scale(0.95→1) 300ms ease-out

INTERDIT : bounce excessif, élasticité visible, effets de parallax agressifs, transitions flash
```

---

## — IMAGES —

```
Traitement CSS global uniforme (appliquer via className sur toutes les images de contenu) :
  filter: brightness(0.88) saturate(1.15) contrast(1.05)

Clips : rectangles droits, 0 border-radius sur les images hero et sections éditoriales.
  Border-radius 8px uniquement sur les cards de plats.

Overlays hero : linear-gradient(to bottom, rgba(13,13,13,0.15) 0%, rgba(13,13,13,0.85) 70%, rgba(13,13,13,1) 100%)

Queries Unsplash par section (toujours 6-8 mots, ancrées dans la réalité du restaurant) :
  Hero home          : "fine dining dark restaurant candlelight plated food"
  Section ambiance 1 : "restaurant tropical garden night lomé west africa"
  Section ambiance 2 : "whisky bar dark wood shelves bottles elegant"
  Section ambiance 3 : "chef plating gourmet dish tongs elegant presentation"
  About — hero       : "restaurant outdoor garden tropical lush night candlelight"
  About — équipe     : "restaurant sommelier wine service elegant evening"
  Menu — fond        : "dark restaurant interior moody warm light bokeh"
  Contact            : "lomé togo city evening street lights urban"
```

---

## — FOOTER —

Fond : #0A0A0A (plus sombre que le fond principal).
Disposition 3 colonnes desktop / empilé mobile :

- Colonne 1 : Logo Le Gourmet calligraphie + tagline "Restaurant Gastronomique" + adresse (MapPin 14px)
- Colonne 2 : Liens rapides — Home · Menu · À propos · Contact (Inter 13px, hover #C9A84C)
- Colonne 3 : Horaires + Réseaux sociaux (Instagram 18px stroke 1.5, hover #C9A84C, 200ms)
  Ligne dorée horizontale (#C9A84C, 1px, opacity 0.3) en séparateur haut du footer.
  Ligne légale : "© 2025 Le Gourmet — Lomé, Togo. Tous droits réservés." Inter 11px, #666666, centré.
  Animation d'apparition : reveal au scroll, translateY(16px→0) + opacity(0→1), 500ms ease-out.
  Aucun emoji.

---

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
ADDENDUM — VOLET 4 : ÉCRAN CUISINE (`/cuisine`) + SUIVI CLIENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

> À ajouter dans l'architecture globale, section "ACCÈS RESTREINT" :
> /cuisine → Écran cuisine : reçoit les commandes de /menu/scan en temps réel

---

## — SYSTÈME DE COMMANDES EN TEMPS RÉEL —

### Moteur de synchronisation (localStorage + StorageEvent)

```javascript
// CLÉ COMMUNE — lue et écrite par /menu/scan et /cuisine
const ORDERS_KEY = "leGourmet_orders";

// Structure d'une commande
const ORDER_SCHEMA = {
  id: "order_" + Date.now(), // identifiant unique
  tableNumber: "5", // numéro de table saisi dans TableModal
  items: [
    // tableau des lignes de commande
    { name: "Homard grillé", qty: 2, price: 28000 },
    { name: "Côte de bœuf", qty: 1, price: 22000 },
  ],
  note: "Cuisson saignante SVP", // champ remarques optionnel (peut être "")
  total: 78000, // somme en FCFA
  status: "pending", // "pending" | "preparing" | "ready" | "served"
  createdAt: 1700000000000, // Date.now() à la validation du panier
  updatedAt: 1700000000000, // mis à jour à chaque changement de statut
};

// /menu/scan — envoi d'une commande (remplace le bouton WhatsApp en scanMode)
function submitOrder(cartItems, note, tableNumber) {
  const orders = JSON.parse(localStorage.getItem(ORDERS_KEY) || "[]");
  const newOrder = {
    id: "order_" + Date.now(),
    tableNumber,
    items: cartItems,
    note,
    total: cartItems.reduce((s, i) => s + i.price * i.qty, 0),
    status: "pending",
    createdAt: Date.now(),
    updatedAt: Date.now(),
  };
  orders.push(newOrder);
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  // Le StorageEvent déclenche le bip et l'affichage côté /cuisine
}

// /cuisine — mise à jour d'un statut
function updateOrderStatus(orderId, newStatus) {
  const orders = JSON.parse(localStorage.getItem(ORDERS_KEY) || "[]");
  const idx = orders.findIndex((o) => o.id === orderId);
  if (idx !== -1) {
    orders[idx].status = newStatus;
    orders[idx].updatedAt = Date.now();
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  }
}
```

**Écoute temps réel :** chaque page (`/cuisine` et `/menu/scan`) ajoute un listener
`window.addEventListener("storage", handler)` qui se déclenche dès que
`localStorage[ORDERS_KEY]` change — même depuis un autre onglet sur le même appareil.

---

## — VOLET 4 : PAGE `/cuisine` —

### Accès et protection

```
- URL directe uniquement : aucun lien public ni dans la nav vers /cuisine
- Protégée par le même mot de passe que /admin (ADMIN_PASSWORD = "gourmet2025")
- Session stockée dans localStorage["cuisineAuth"] = "true"
- Écran de login identique à /admin (fond sombre #0D0D0D, champ centré)
- Bouton "Déconnexion" top-right (icône LogOut, lucide-react)
```

### Design général

```
Fond global     : #0D0D0D (noir profond — identique au site)
Fond cards      : #1A1208 (brun nuit)
Texte           : #F5EDD6 (ivoire)
Accent          : #C9A84C (or)
Typographie     : Inter uniquement (écran opérationnel, pas éditorial)
Aucune image, aucun emoji, aucun ornement superflu
→ Interface fonctionnelle et lisible à distance (comptoir de cuisine)
```

### Layout principal — Colonnes Kanban

```
4 colonnes (scroll horizontal sur mobile, grille 4col sur desktop) :

┌─────────────┬─────────────┬─────────────┬─────────────┐
│  EN ATTENTE │  EN PRÉPA.  │    PRÊT     │   SERVI     │
│  (pending)  │ (preparing) │  (ready)    │  (served)   │
│  Badge or   │  Badge bleu │  Badge vert │  Badge gris │
└─────────────┴─────────────┴─────────────┴─────────────┘

Couleur badge statut :
  pending    → fond #C9A84C20, bordure #C9A84C, texte #C9A84C   (or)
  preparing  → fond #1E3A5F,   bordure #3B82F6, texte #93C5FD   (bleu)
  ready      → fond #14532D,   bordure #22C55E, texte #86EFAC   (vert)
  served     → fond #1C1C1C,   bordure #555555, texte #888888   (gris)

Header global :
  "Le Gourmet — Cuisine" Inter 18px weight 600 #F5EDD6 · logo minimal
  Indicateur live : point vert animé (pulse) + "En direct" Inter 12px #22C55E
  Bouton "Effacer servies" (Trash2, lucide-react) — supprime toutes les commandes "served"
```

### Carte de commande (OrderCard)

```
Fond #1A1208, bordure gauche 3px couleur du statut, border-radius 8px, padding 16px
Entrée animation : translateY(−20px→0) + opacity(0→1), 350ms ease-out

En-tête de card :
  Table N° : Inter 22px weight 700 #C9A84C — ex : "Table 5"
  Heure    : Inter 11px #F5EDD6 opacity 0.5 — ex : "il y a 3 min" (relatif, mis à jour chaque minute)
  Minuteur : Inter 12px weight 600 — temps écoulé depuis createdAt, format MM:SS, couleur :
             < 10 min → #22C55E (vert)  |  10–20 min → #F59E0B (orange)  |  > 20 min → #EF4444 (rouge)

Corps de card — liste des articles :
  Chaque ligne : [qty × nom] Inter 14px #F5EDD6  ·  prix Inter 13px #F5EDD6 opacity 0.5
  Note client (si non vide) : bloc fond #0D0D0D, Inter 12px italic #F5EDD6 opacity 0.65,
    icône MessageSquare (lucide-react 14px) à gauche

Total : Inter 15px weight 700 #C9A84C — aligné droite

Actions — boutons pleine largeur, empilés :
  pending    → [▶ Commencer la préparation]  fond #1E3A5F texte #93C5FD, icône ChefHat (lucide)
  preparing  → [✓ Commande prête]            fond #14532D texte #86EFAC, icône CheckCircle
  ready      → [⬆ Marquer comme servie]      fond #1C1C1C texte #888888, icône Check
  served     → [card grisée, non interactive, opacité 0.5]

Transition statut : la card se déplace visuellement vers la colonne suivante
  (opacity(1→0) 200ms dans colonne source → opacity(0→1) 300ms dans colonne cible)
```

### Système d'alerte sonore (bip)

```javascript
// Générateur de bip via Web Audio API — aucun fichier audio externe requis
function playOrderBeep() {
  const ctx = new (window.AudioContext || window.webkitAudioContext)()[
    // 3 bips courts successifs
    (0, 0.18, 0.36)
  ].forEach((delay) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = "sine";
    osc.frequency.value = 880; // La5 — son net, audible en cuisine
    gain.gain.setValueAtTime(0.6, ctx.currentTime + delay);
    gain.gain.exponentialRampToValueAtTime(
      0.001,
      ctx.currentTime + delay + 0.12,
    );
    osc.start(ctx.currentTime + delay);
    osc.stop(ctx.currentTime + delay + 0.15);
  });
}

// Déclenchement : à chaque nouvelle commande détectée (status === "pending" + id inconnu)
window.addEventListener("storage", (e) => {
  if (e.key !== ORDERS_KEY) return;
  const newOrders = JSON.parse(e.newValue || "[]");
  const oldOrders = JSON.parse(e.oldValue || "[]");
  const isNew = newOrders.some((o) => !oldOrders.find((p) => p.id === o.id));
  if (isNew) {
    playOrderBeep();
    // Flash visuel : fond de la colonne "EN ATTENTE" → #C9A84C20 pendant 600ms
  }
});
```

**Toast de notification :**
Lors d'une nouvelle commande → toast en haut de l'écran :
fond #C9A84C10, bordure #C9A84C, Inter 13px MAJUSCULES, tracking 0.08em :
`"NOUVELLE COMMANDE — TABLE [N]"` — disparaît après 4s, animation fade-in + slide-down 300ms.

---

## — MODIFICATION DE `/menu/scan` — SUIVI DE COMMANDE —

### Remplacement du bouton WhatsApp en mode scan

```
En scanMode={true}, le CartDrawer remplace le CTA WhatsApp par :

  [Bouton principal] "Envoyer la commande en cuisine"
    → fond #C9A84C, texte #0D0D0D, icône ChefHat (lucide-react 20px)
    → Inter 14px MAJUSCULES, pleine largeur, border-radius 0
    → Appelle submitOrder() — envoie dans localStorage[ORDERS_KEY]
    → Vide le panier, ferme le drawer

  [Bouton secondaire — optionnel, en-dessous]
  "Commander aussi par WhatsApp"
    → fond transparent, bordure 1px #25D366, texte #25D366, icône MessageCircle
    → Comporte le même message WhatsApp que l'existant (fallback)
```

### Widget de suivi de commande sur `/menu/scan`

```
Après soumission → afficher un bandeau fixe en bas de page (au-dessus de la bottom nav) :
  Hauteur : 56px, fond #1A1208, bordure top 1px #C9A84C30
  Format : [icône statut animée]  "Table [N] · [label statut]"  [timer]

Icône et label selon statut :
  pending    → Loader2 (spin animation)   · "Commande reçue"           · #C9A84C
  preparing  → ChefHat (pulse animation)  · "En cours de préparation"  · #3B82F6
  ready      → Bell (bounce animation)    · "Votre commande est prête !" · #22C55E  ← + bip côté client
  served     → CheckCircle (statique)     · "Bonne dégustation !"       · #888888

Synchronisation : window.addEventListener("storage", ...) sur ORDERS_KEY
  → Le client voit le statut changer en temps réel sans recharger la page

Bip côté client (statut "ready") :
  playOrderBeep() — version douce : 1 seul bip, fréquence 660Hz, gain 0.4
  + notification toast : "Votre commande est prête, bon appétit !" 5s

Persistance : lire l'order id stocké dans localStorage["lastOrderId"] (sauvegardé à submitOrder)
  → Si la commande est "served" depuis plus de 10 min → masquer le bandeau automatiquement
```

---

## — MAPPING ICÔNES ADDENDUM (lucide-react, stroke 1.5) —

```
ChefHat        → bouton "En cuisine" + statut preparing
Bell           → statut "ready" (commande prête)
Loader2        → statut "pending" (spinner CSS : animate-spin)
MessageSquare  → note client dans OrderCard
Timer          → minuteur de commande
```

---

## — DONNÉES INITIALES / ÉTAT VIDE —

```
/cuisine — état initial (aucune commande) :
  Icône UtensilsCrossed 64px, opacity 0.2, centré
  "En attente de commandes..." Inter 14px #F5EDD6 opacity 0.4
  Aucun emoji.

/menu/scan — avant toute commande :
  Bandeau de suivi masqué (ne s'affiche qu'après submitOrder)
```

---

## — NOTE TECHNIQUE —

```
IMPORTANT : La synchronisation temps réel via StorageEvent fonctionne
uniquement si /cuisine et /menu/scan sont ouverts dans le MÊME navigateur
(ou deux onglets/fenêtres du même navigateur, sur le même appareil ou réseau).

Cas d'usage recommandé :
  → Cuisine : tablette ou écran fixe avec /cuisine ouvert en permanence
  → Client  : téléphone personnel, scan du QR code → /menu/scan
  ⚠ StorageEvent ne traverse PAS le réseau local. Ce système est adapté
    à un usage mono-appareil (démonstration, test) ou multi-onglet.

Pour une vraie synchronisation réseau multi-appareil, il faudrait remplacer
localStorage par un backend temps réel (Supabase Realtime, Firebase, etc.)
— hors périmètre du présent brief Lovable sans backend.
```

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
