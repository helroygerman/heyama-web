# Heyama Objects - Documentation

## Vue d'ensemble du projet

Heyama Objects est une application web de gestion d'objets développée avec Next.js. Cette plateforme permet aux utilisateurs de créer, visualiser et supprimer des objets avec images dans une interface moderne et réactive en temps réel grâce à Socket.IO.

## Architecture technique

### Technologies utilisées

- **Frontend**: Next.js 16 (React 19)
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI primitives avec shadcn/ui
- **Icons**: Lucide React
- **Communication temps réel**: Socket.IO Client
- **Langage**: TypeScript

### Structure des fichiers

```
src/
├── app/
│   ├── globals.css          # Styles globaux Tailwind
│   ├── layout.tsx           # Layout racine de l'application
│   ├── page.tsx             # Page principale (liste des objets)
│   └── objects/
│       └── [id]/
│           └── page.tsx     # Page de détail d'un objet
├── components/
│   ├── ui/                  # Composants UI réutilisables
│   │   ├── button.tsx       # Bouton stylisé
│   │   ├── card.tsx         # Carte conteneur
│   │   ├── dialog.tsx       # Modal/dialogue
│   │   ├── input.tsx        # Champ de saisie
│   │   ├── textarea.tsx     # Zone de texte
│   │   ├── separator.tsx    # Séparateur visuel
│   │   └── badge.tsx        # Badge/étiquette
│   ├── object-card.tsx      # Carte d'affichage d'un objet
│   ├── object-form.tsx      # Formulaire de création d'objet
│   └── loading-spinner.tsx  # Indicateur de chargement
└── lib/
    ├── api.ts               # Fonctions API et types
    └── utils.ts             # Utilitaires (formatage, styles)
```

## Composants principaux

### 1. ObjectCard (`src/components/object-card.tsx`)

Carte d'affichage d'un objet dans la liste principale.

**Fonctionnalités:**
- Affichage d'image avec fallback si absente
- Boutons "Voir" et "Supprimer"
- Modal de confirmation avant suppression
- Intégration avec le système de navigation

**État local:**
```typescript
const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
```

### 2. ObjectForm (`src/components/object-form.tsx`)

Formulaire de création d'un nouvel objet.

**Fonctionnalités:**
- Champs requis: titre, description, image
- Prévisualisation d'image
- Upload de fichier image
- Gestion d'erreurs et états de chargement
- Validation côté client

**Gestion d'état:**
```typescript
const [title, setTitle] = useState("");
const [description, setDescription] = useState("");
const [imageFile, setImageFile] = useState<File | null>(null);
const [preview, setPreview] = useState<string | null>(null);
const [loading, setLoading] = useState(false);
const [error, setError] = useState<string | null>(null);
```

### 3. LoadingSpinner (`src/components/loading-spinner.tsx`)

Indicateur de chargement simple avec animation CSS.

### 4. Pages

#### Page principale (`src/app/page.tsx`)
- Liste paginée des objets
- Statistiques en temps réel
- Création d'objets via modal
- Connexion WebSocket pour mises à jour temps réel
- Gestion des suppressions avec confirmation

#### Page détaillé (`src/app/objects/[id]/page.tsx`)
- Affichage complet d'un objet sélectionné
- Navigation de retour

## API et Types

### Types TypeScript

```typescript
export type ObjectItem = {
  _id: string;
  title: string;
  description: string;
  imageUrl?: string;
  createdAt: string;
  updatedAt?: string;
};
```

### Fonctions API (`src/lib/api.ts`)

```typescript
// Configuration
API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:3000";

// Fonctions CRUD
fetchObjects(): Promise<ObjectItem[]>           // GET /objects
fetchObjectById(id: string): Promise<ObjectItem> // GET /objects/:id
createObject(formData: FormData): Promise<ObjectItem> // POST /objects
deleteObject(id: string): Promise<void>          // DELETE /objects/:id
```

Toutes les fonctions utilisent `fetch()` avec gestion d'erreurs appropriée.

## Fonctionnalités clés

### 1. Création d'objets
- Formulaire avec upload d'images
- Validation côté client
- Envoi au backend via FormData
- Mise à jour temps réel via WebSocket

### 2. Suppression avec confirmation
- Modal de confirmation avant chaque suppression
- Interface bilingue français
- Annulation possible
- Feedback visuel via les boutons

### 3. Affichage détaillé
- Page dédiée pour chaque objet
- Navigation fluide
- Mise en page responsive

### 4. Mise à jour en temps réel
- Connexion Socket.IO persistante
- Mise à jour automatique de la liste après création
- Indicateur de statut de connexion

### 5. Interface responsive
- Design adaptatif (mobile/desktop)
- Utilisation de Tailwind CSS
- Animations fluides

## Utilitaires

### formatDate (`src/lib/utils.ts`)
Formate les dates en français avec date et heure:
```typescript
formatDate("2023-01-01T12:00:00Z") // "1 janv. 2025, 13:00"
```

### cn (`src/lib/utils.ts`)
Fonction utilitaire pour combiner classes Tailwind:
```typescript
cn("base-class", "conditional-class", { "active-class": isActive })
```

## Variables d'environnement

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:3000
```

## Installation et développement

### Prérequis
- Node.js 18+
- npm/yarn/pnpm

### Installation
```bash
npm install
```

### Développement
```bash
npm run dev
```
Ouvre [http://localhost:3000](http://localhost:3000)

### Build de production
```bash
npm run build
npm start
```

### Linting
```bash
npm run lint
```

## Déploiement

Le projet peut être déployé sur Vercel, Netlify ou tout autre service supportant Next.js. Assurez-vous de configurer les variables d'environnement dans votre plateforme de déploiement.

## Fonctionnement détaillé

### Flux de création d'objet
1. Clic sur "Nouvel Object" → ouverture modal
2. Remplissage des champs (titre, description, image)
3. Prévisualisation temps réel de l'image
4. Soumission → appel API `createObject()`
5. WebSocket notifie tous les clients connectés
6. Liste mise à jour automatiquement

### Flux de suppression
1. Clic sur bouton "Supprimer" → ouverture modal de confirmation
2. Confirmation → appel API `deleteObject()`
3. Mise à jour optimiste de l'état local
4. Gestion d'erreur si échec

### Gestion du temps réel
- Connexion automatique à Socket.IO au montage
- Écoute de l'événement `objectCreated`
- Mise à jour de l'état React
- Indicateur visuel de connexion
