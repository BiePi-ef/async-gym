# 🏋️ Async Gym - Entraînement JavaScript Moderne & TypeScript

**Version 1.0 | Pour étudiants 3A | Niveau intermédiaire/avancé**

## 📋 Présentation

Bienvenue dans **Async Gym**, un atelier autonome conçu pour maîtriser JavaScript moderne et TypeScript à travers la **pratique intensive**. Cet atelier couvre 25 niveaux progressifs, de ES6+ jusqu'aux patterns avancés de programmation asynchrone.

**🎯 Objectif :** Développer une compréhension profonde des concepts async/await, concurrence, résilience et TypeScript avancé par la pratique.

---

## ⚠️ RÈGLES ANTI-IA STRICTES

### 🚫 Interdictions absolues

L'utilisation d'IA générative (ChatGPT, Claude, Copilot, etc.) pour **générer du code de solution** est **STRICTEMENT INTERDITE**.

### ✅ Utilisations tolérées

L'IA est tolérée **uniquement** pour :
- Expliquer un message d'erreur que vous ne comprenez pas
- Reformuler un énoncé si la consigne n'est pas claire
- Expliquer un concept théorique (pas d'implémentation)

### 🛡️ Système anti-triche technique

- **STUDENT_SEED obligatoire** : Votre environnement est personnalisé via `STUDENT_SEED=votre-nom`
- **Dataset perturbé** : Chaque étudiant a des IDs et ordres différents
- **Checks seedés** : Le runner logge un hash unique - impossible à contourner
- **Contre-exemples** : Certains niveaux incluent des tests négatifs spécifiques à votre seed

**⚖️ Conséquence :** Le code copié-collé d'IA ne passera pas les validations personnalisées.

---

## 🚀 Installation & Setup

### Prérequis
- Node.js 18+ 
- Git
- VS Code (recommandé)

### Installation
```bash
# 1. Cloner le repo (ou télécharger)
git clone <repo-url>
cd async-gym

# 2. Définir votre seed (OBLIGATOIRE)
export STUDENT_SEED="votre-nom-prenom"  # Linux/Mac
set STUDENT_SEED=votre-nom-prenom       # Windows CMD

# 3. Installation et build
npm run setup

# 4. Vérifier que tout fonctionne
npm run gym
```

### Démarrage développement
```bash
# Lance serveur + watch TypeScript + frontend
npm run dev

# Dans un autre terminal - tester le runner
STUDENT_SEED=votre-nom npm run gym
```

**🌐 Accès :**
- **Serveur API :** http://localhost:3000  
- **Interface démo :** http://localhost:3000 (frontend)
- **Runner validation :** `npm run gym`

---

## 📚 Structure des Niveaux

### 🏆 Barème (20 pts + 2 bonus)

| Catégorie | Niveaux | Points | Description |
|-----------|---------|---------|-------------|
| **Bases & Parallélisme** | L01-L08 | 8 pts | ES6+, closures, event loop, Promise.all, concurrence |
| **Résilience & Cache** | L09-L12 | 6 pts | Retry, timeout, AbortController, cache TTL, mémoïsation |  
| **TypeScript Avancé** | L13-L17 | 4 pts | Type guards, generics, Result<T,E>, unions, null-safety |
| **Fonctionnel & Metrics** | L18-L20 | 2 pts | Debounce/throttle, pipelines, métriques |
| **Concepts Avancés** | L21-L25 | Bonus | Iterators, LRU, circuit breaker, rate limiter, EventEmitter |
| **Micro-livrables** | Notes | +2 pts | Toutes les notes valides (format requis) |

### ⏱️ Tempo recommandée
- **~17 minutes par niveau** (temps d'effort, pas de blocage)
- **Environ 7-8 heures** pour L01-L20 (base)
- **2-3 heures supplémentaires** pour les bonus

### 📖 Format de chaque niveau

Chaque niveau contient :
1. **Mini-cours** (100-180 mots) avec exemples
2. **Objectifs techniques** (1-2 fonctions à implémenter)  
3. **Erreurs fréquentes** à éviter
4. **Tests automatiques** via le runner

---

## 🔄 Workflow Git Imposé

### Principe : Une branche par niveau

```bash
# Pour chaque niveau LXX :
git checkout -b lvlXX
# Exemple: git checkout -b lvl01

# Travailler sur le niveau...
# Implémenter dans src/gym/levels.ts
# Écrire la note dans notes/lvlXX.txt

# Commit avec note incluse
git add src/gym/levels.ts notes/lvl01.txt
git commit -m "L01: Destructuring et Spread - implémentation complète

IDEE: Le destructuring permet d'extraire proprement des valeurs d'objets/arrays
ERREUR_EVITEE: Ne pas oublier les accolades pour object destructuring  
CHOIX: Utiliser spread pour cloner au lieu de Object.assign pour lisibilité
CONTRE_EXEMPLE: Destructuring non applicable sur null/undefined sans optional chaining"

# Valider avec le runner
STUDENT_SEED=votre-nom npm run gym
```

### Structure des commits
- **Sujet :** `LXX: Titre du niveau - statut`
- **Corps :** Les 4 étiquettes obligatoires (voir section micro-livrables)

---

## 📝 Micro-livrables Obligatoires

### Format requis pour notes/lvlXX.txt

**OBLIGATOIRE :** Chaque niveau doit avoir un fichier `notes/lvl01.txt`, `notes/lvl02.txt`, etc. avec **exactement** ces 4 étiquettes :

```
IDEE: [L'idée clé du niveau en une phrase]

ERREUR_EVITEE: [Un piège que vous avez évité ou appris]

CHOIX: [Un choix d'implémentation que vous avez fait et pourquoi]  

CONTRE_EXEMPLE: [Un cas où cette solution ne s'applique pas ou a des limites]
```

### Exemple concret (notes/lvl01.txt)
```
IDEE: Le destructuring permet d'extraire facilement des propriétés spécifiques d'objets ou d'éléments de tableaux de manière déclarative et lisible.

ERREUR_EVITEE: Ne pas confondre destructuring d'objet {...} avec destructuring d'array [...], et oublier les accolades pour l'objet de retour.

CHOIX: J'ai utilisé l'opérateur spread pour créer de nouveaux objets plutôt que Object.assign car c'est plus concis et moderne, et ça évite les mutations accidentelles.

CONTRE_EXEMPLE: Le destructuring ne fonctionne pas sur null ou undefined - il faut utiliser optional chaining (?.) ou valeurs par défaut pour éviter les erreurs runtime.
```

### ✅ Validation automatique
Le runner vérifie :
- Présence du fichier `notes/lvlXX.txt`  
- Présence des 4 étiquettes exactes
- Contenu non vide après chaque étiquette (minimum 5 caractères)

**⚠️ Pas de validation sémantique** - on vérifie juste le format et la présence.

---

## 🏃‍♂️ Utilisation du Runner

### Lancement
```bash
# Avec votre seed (OBLIGATOIRE)
STUDENT_SEED=votre-nom npm run gym

# Ou définir la variable une fois
export STUDENT_SEED="john-doe"
npm run gym
```

### Interprétation des résultats

```
✅ L01 (145ms) 📝✅  # Niveau passé, note valide
❌ L02 (89ms) 📝❌   # Niveau échoué, note invalide  
✅ L03 (203ms) 📝❌  # Niveau passé, note manquante/invalide
```

**Légende :**
- ✅/❌ : Test fonctionnel du code
- 📝✅ : Note présente et format valide  
- 📝❌ : Note manquante ou format invalide
- (Xms) : Durée du test

### Score final
- **Base :** 20 pts selon les catégories  
- **Bonus notes :** +2 pts si toutes les notes sont valides
- **Total :** /22 pts

**🎯 Objectifs :**
- **≥18/22 :** Excellent (🎉)
- **≥14/22 :** Bon (👍)  
- **<14/22 :** À améliorer (💪)

---

## 🛠️ Développement

### Fichiers principaux
- **`src/gym/levels.ts`** - Vos implémentations (À MODIFIER)
- **`src/server.ts`** - API backend (NE PAS MODIFIER)
- **`src/client.ts`** - Frontend demo (NE PAS MODIFIER)
- **`data/items.json`** - Dataset (NE PAS MODIFIER)
- **`notes/lvlXX.txt`** - Vos micro-livrables (À CRÉER)

### Commandes utiles
```bash
npm run dev          # Développement avec watch
npm run build        # Build complet  
npm run gym          # Runner validation
npm run clean        # Nettoyage
npm test             # Alias pour npm run gym
```

### Debug
- **DevTools Network** : Observer les requêtes API
- **Console** : Logs des erreurs TypeScript  
- **Frontend** : http://localhost:3000 pour tests interactifs
- **Runner détaillé** : Erreurs spécifiques par niveau

---

## 📖 Concepts Couverts

### L01-L08 : Bases & Parallélisme
- Destructuring, spread operator, template literals
- Closures, this/bind/call/apply, IIFE
- Event loop (microtasks vs macrotasks)
- Promises, async/await, Promise.all/allSettled
- Concurrence bornée avec préservation d'ordre

### L09-L12 : Résilience & Cache  
- Retry avec exponential backoff + jitter
- Timeout et AbortController 
- Cache TTL avec closure + Map
- Mémoïsation de fonctions asynchrones

### L13-L17 : TypeScript Avancé
- Type guards et assertion functions
- Generics avec contraintes (extends keyof)
- Result<T,E> pour gestion d'erreur fonctionnelle
- Discriminated unions (state machines)
- Optional chaining et null safety

### L18-L20 : Fonctionnel & Metrics
- Debounce et throttle avec contrôle fin
- Pipelines fonctionnelles (composition)  
- Système de métriques et monitoring

### L21-L25 : Concepts Avancés (Bonus)
- Iterators et generators (pagination lazy)
- LRU Cache avec complexité O(1)
- Circuit breaker pattern
- Rate limiter (token bucket)
- Event emitter type-safe

---

## ❓ FAQ

### Q: Mon code fonctionne mais le runner dit "failed"
**R:** Vérifiez :
1. Votre `STUDENT_SEED` est-il défini ?
2. La signature de fonction est-elle exacte ?
3. Gérez-vous tous les cas d'erreur ?
4. Les micro-livrables sont-ils au bon format ?

### Q: Puis-je utiliser des librairies externes ?
**R:** Non. Seules les dépendances listées dans package.json sont autorisées. L'objectif est de comprendre les mécanismes internes.

### Q: Le serveur répond 503, est-ce normal ?
**R:** Oui ! C'est simulé pour tester la résilience. Implémentez retry/backoff.

### Q: Combien de temps dois-je passer par niveau ?
**R:** ~17 minutes d'effort actif. Si vous bloquez >30 min, passez au suivant et revenez plus tard.

### Q: Puis-je travailler en équipe ?
**R:** Non. Chaque étudiant doit avoir son propre STUDENT_SEED et faire son propre travail.

### Q: Où trouver de l'aide sans IA ?
**R:** 
- Documentation MDN JavaScript/TypeScript
- Votre cours et supports pédagogiques  
- Pair programming avec discussions (pas partage de code)
- Stack Overflow pour concepts généraux

---

## 🏁 Workflow Complet Résumé

```bash
# 1. Setup initial
export STUDENT_SEED="votre-nom"
npm run setup

# 2. Pour chaque niveau
git checkout -b lvl01
# → Lire le mini-cours dans src/gym/levels.ts
# → Implémenter les fonctions demandées  
# → Créer notes/lvl01.txt avec les 4 étiquettes
git add src/gym/levels.ts notes/lvl01.txt
git commit -m "L01: Destructuring - implémenté + note"

# 3. Validation
npm run gym  # ✅ ou ❌ ?

# 4. Répéter pour L02, L03, etc.

# 5. Score final
# ≥18/22 = 🎉 | ≥14/22 = 👍 | <14/22 = 💪
```

**🎯 Bon entraînement et que la force async soit avec vous ! 🚀**

---

*Async Gym v1.0 - Créé par votre Tech Lead TypeScript*  
*Pour toute question technique non liée aux solutions : [contact formateur]*#   T s L A B  
 