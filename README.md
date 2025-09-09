# 🎓 Async Gym - JavaScript Moderne & TypeScript

**Version 1.0 | Atelier autonome avec validation automatique**

## 📋 Vue d'ensemble

Async Gym est un système d'entraînement autonome avec validation automatique pour enseigner JavaScript moderne et TypeScript par la pratique. L'atelier inclut un **système anti-IA intégré** et des **micro-livrables obligatoires** pour garantir l'authenticité du travail.

### Caractéristiques pédagogiques
- **25 niveaux progressifs** (~7-8h pour la base L01-L20)
- **Validation automatique** avec runner intégré
- **Interface démo interactive** pour visualiser les concepts
- **Système de seed personnalisé** anti-triche
- **Micro-livrables** pour preuves de compréhension

---

## 🚀 Installation - À Faire MAINTENANT

### 1. Récupération du code
```bash
# Télécharger depuis le repo fourni
cd async-gym
```

### 2. Configuration de votre SEED (OBLIGATOIRE)
```bash
# Remplacez par votre vrai prénom-nom
export STUDENT_SEED="prenom-nom-classe"
# Exemple : export STUDENT_SEED="jean-dupont-3a"

# Windows CMD :
set STUDENT_SEED=prenom-nom-classe
```

**⚠️ IMPORTANT :** Votre STUDENT_SEED doit être **unique** et **personnel**. Utilisez votre vrai nom.

### 3. Installation des dépendances
```bash
npm run setup
```

### 4. Test initial
```bash
npm run gym
```
→ Vous devriez voir "0 niveaux passés" - c'est normal !

---

## ⚠️ RÈGLES ANTI-IA - LECTURE OBLIGATOIRE

### 🚫 **STRICTEMENT INTERDIT**
L'utilisation d'IA générative (ChatGPT, Claude, Copilot, etc.) pour **générer du code de solution** est **FORMELLEMENT INTERDITE**.

### ✅ **AUTORISÉ UNIQUEMENT**
- Expliquer un message d'erreur incompris
- Reformuler un énoncé si la consigne n'est pas claire  
- Expliquer un concept théorique (sans code d'implémentation)

### 🛡️ **Détection Technique**

#### Mécanisme technique
1. **STUDENT_SEED obligatoire** - Le seed mélange l'ordre des items dans `data/items.json`
2. **Perturbation du dataset** - Chaque étudiant a des IDs "faciles" différents
3. **Hash et métriques trackées** - Durées moyennes, nb de retries, patterns détectés
4. **Checks contre-exemples** - Tests négatifs sur certains niveaux

**⚖️ Conséquence :** Échec automatique des validations + signalement

---

## 🎮 Comment ça fonctionne ?

### 🏃‍♂️ Workflow par niveau

**Pour chaque niveau LXX :**

1. **Créer une branche Git**
   ```bash
   git checkout -b lvl01  # Exemple pour niveau 1
   ```

2. **Lire le mini-cours**
   - Ouvrir `src/gym/levels.ts`
   - Lire la section `LXX_COURSE` (~2-3 min de lecture)

3. **Implémenter les fonctions**
   - Compléter les fonctions `LXX_...` demandées
   - Remplacer les `throw new Error('not implemented')`

4. **Créer votre micro-livrable**
   - Créer le fichier `notes/lvl01.txt` (adapté au niveau)
   - **Format OBLIGATOIRE :**
   ```
   IDEE: [L'idée clé du niveau en une phrase]
   
   ERREUR_EVITEE: [Un piège que vous avez évité/appris]
   
   CHOIX: [Un choix d'implémentation et pourquoi]
   
   CONTRE_EXEMPLE: [Un cas où cette solution ne s'applique pas]
   ```

5. **Commit avec votre note**
   ```bash
   git add src/gym/levels.ts notes/lvl01.txt
   git commit -m "L01: Destructuring - implémentation + note"
   ```

6. **Valider votre niveau**
   ```bash
   npm run gym
   ```
   → ✅ = niveau passé, ❌ = à corriger

7. **Répéter** pour le niveau suivant

### ⏱️ Tempo recommandée
- **~17 minutes par niveau** d'effort actif
- Si vous bloquez >30 min → passez au suivant, revenez plus tard
- **Total base (L01-L20) :** ~6-7 heures
- **Bonus (L21-L25) :** ~2 heures supplémentaires

---

## 🖥️ Environnement de Développement

### Démarrage
```bash
npm run dev
```
→ Lance serveur + watch TypeScript + interface

**Accès :**
- **API :** http://localhost:3000/api/health
- **Interface démo :** http://localhost:3000 
- **Runner :** `npm run gym` (dans autre terminal)

### Interface Interactive
L'interface web vous permet de **voir les concepts en action** :
- 🔍 Recherche avec debounce/throttle
- ⚡ Tests de concurrence  
- 💾 Cache TTL + métriques
- 🚫 AbortController + timeout

**💡 Conseil :** Ouvrez les DevTools (F12) → onglet Network pour observer les requêtes !

---

## 📚 Structure des Niveaux

### 🏆 **Barème (20 pts + 2 bonus)**

| **Catégorie** | **Niveaux** | **Points** | **Concepts** |
|---------------|-------------|------------|--------------|
| **Bases & Parallélisme** | L01-L08 | **8 pts** | ES6+, closures, event loop, Promise.all |
| **Résilience & Cache** | L09-L12 | **6 pts** | Retry, timeout, AbortController, TTL |
| **TypeScript Avancé** | L13-L17 | **4 pts** | Type guards, generics, unions |
| **Fonctionnel & Metrics** | L18-L20 | **2 pts** | Debounce, pipelines, monitoring |
| **Concepts Avancés** | L21-L25 | **Bonus** | Iterators, LRU, circuit breaker |
| **Micro-livrables** | Notes | **+2 pts** | Toutes les notes au bon format |

### 🎯 **Objectifs de score :**
- **≥18/22 :** Excellent (🎉)
- **≥16/22 :** Très bien (👍)
- **≥14/22 :** Bon (👌)
- **<14/22 :** À améliorer (💪)

---

## 📝 Micro-livrables - TRÈS IMPORTANT

### Format strict requis
Chaque fichier `notes/lvlXX.txt` **DOIT** contenir exactement ces 4 étiquettes :

```
IDEE: [Votre compréhension du concept principal]

ERREUR_EVITEE: [Une erreur technique que vous avez évitée ou comprise]

CHOIX: [Une décision d'implémentation que vous avez prise et pourquoi]

CONTRE_EXEMPLE: [Un cas où cette technique ne s'applique pas ou a des limites]
```

### ✅ Exemple de bonne note (notes/lvl01.txt)
```
IDEE: Le destructuring permet d'extraire facilement des propriétés spécifiques d'objets de manière déclarative, évitant les accès répétés comme item.title, item.year.

ERREUR_EVITEE: Ne pas confondre destructuring d'objet {title, year} avec destructuring d'array [first, second], et oublier les accolades pour l'objet de retour.

CHOIX: J'ai utilisé l'opérateur spread {...item, ...update} plutôt qu'Object.assign car il crée un nouvel objet sans muter l'original et la syntaxe est plus moderne.

CONTRE_EXEMPLE: Le destructuring ne fonctionne pas sur null ou undefined - il faut utiliser optional chaining (?.) ou des valeurs par défaut pour éviter les erreurs runtime.
```

### Validation automatique
Le runner vérifie **uniquement** :
- ✅ Présence du fichier
- ✅ Présence des 4 étiquettes exactes 
- ✅ Contenu non-vide (>5 caractères après étiquette)

**⚠️ Pas de validation sémantique** → Évaluation manuelle nécessaire pour qualité.

**🚨 Sans ces notes au bon format = -2 pts de bonus**

---

## 🛠️ Commandes Utiles

```bash
# Développement
npm run dev              # Serveur + watch + interface
npm run gym              # Validation de votre progression
npm run build            # Build complet
npm run clean            # Nettoyage

# Debug
npm run gym              # Voir erreurs détaillées
DEBUG=1 npm run gym      # Mode verbose (si problème)
```

### Variables d'environnement
```bash
# Seed étudiant (obligatoire)
STUDENT_SEED="nom-etudiant"

# Port serveur (optionnel)
PORT=3000

# Debug verbose (optionnel) 
DEBUG=1

# Mode formateur - bypass certains checks
INSTRUCTOR_MODE=1
```

---

## ❓ Questions Fréquentes

**Q: Mon code fonctionne mais le runner dit "failed"**
R: Vérifiez votre STUDENT_SEED, la signature exacte des fonctions et la gestion des cas d'erreur.

**Q: Le serveur répond 503, c'est normal ?**
R: Oui ! C'est simulé pour tester la résilience. Implémentez retry/backoff.

**Q: Puis-je utiliser des librairies externes ?**
R: Non. Seules les dépendances du package.json sont autorisées.

**Q: Combien de temps par niveau ?**
R: ~17 min d'effort. Si ça bloque, passez au suivant.

**Q: Où trouver de l'aide SANS IA ?**
R: Documentation MDN, vos cours, pair programming (discussion, pas partage de code).

---

## 🎯 Conseils pour Réussir

### 🚀 **Stratégie recommandée :**
1. **Lisez bien** chaque mini-cours avant de coder
2. **Commencez simple** - implémentez le cas de base d'abord  
3. **Gérez les erreurs** - toujours penser aux cas null/undefined
4. **Testez régulièrement** avec `npm run gym`
5. **Utilisez l'interface** démo pour comprendre visuellement
6. **Rédigez vos notes** pendant que c'est frais dans votre tête

### 💡 **Si vous bloquez :**
- Relisez le mini-cours et les "erreurs fréquentes"
- Testez votre code dans l'interface web
- Vérifiez les logs d'erreur du runner
- Discutez avec vos collègues (concepts, pas code)
- Passez au niveau suivant, revenez plus tard

### 🎨 **Qualité du code :**
- Noms de variables descriptifs
- Gestion propre des cas d'erreur  
- Code lisible et idiomatique
- Pas de copier-coller entre niveaux

---

## ⏰ Planning Suggéré

**Si vous avez 8h réparties :**
- **2h :** L01-L08 (bases)
- **1h30 :** L09-L12 (résilience)  
- **1h30 :** L13-L17 (TypeScript)
- **1h :** L18-L20 (fonctionnel)
- **2h :** L21-L25 (bonus si temps)

**Pauses recommandées :**
- 10 min toutes les heures
- 30 min après L08 et L12

---

## 🎯 Objectifs Pédagogiques

### Niveau technique attendu

**À l'issue de L01-L20, les étudiants maîtrisent :**
- ✅ Syntaxe ES6+ moderne (destructuring, spread, template literals)
- ✅ Programmation asynchrone (Promise, async/await, concurrence)
- ✅ Gestion d'erreurs robuste (retry, timeout, AbortController)
- ✅ Patterns de résilience (cache, mémoïsation, backoff)
- ✅ TypeScript avancé (generics, unions, type guards)
- ✅ Patterns fonctionnels (composition, pipelines)

### Compétences transversales

- **Lecture de documentation** (mini-cours intégrés)
- **Debug méthodique** (runner avec feedback détaillé)
- **Workflow Git** (branches par niveau, commits structurés)
- **Rédaction technique** (micro-livrables de compréhension)
- **Autonomie** (validation automatique, progression libre)

---

## 🏁 C'est Parti !

**Étapes immédiates :**
1. ✅ Définir votre STUDENT_SEED unique
2. ✅ Lancer `npm run setup`  
3. ✅ Tester avec `npm run gym` → 0 niveaux passés
4. ✅ Lancer `npm run dev`
5. ✅ Aller sur http://localhost:3000
6. ✅ Commencer par L01 dans `src/gym/levels.ts`

**🎯 Bon entraînement et que la force async soit avec vous ! 🚀**

N'hésitez pas à poser des questions **techniques non liées aux solutions** pendant l'atelier.

---

## 👨‍🏫 Section Formateur

### 📊 Monitoring et Métriques

#### Informations du runner
Le runner affiche :
- **Seed étudiant** et hash généré
- **Timings par niveau** (détection de copie si trop rapide)
- **Nombre d'erreurs** par catégorie
- **Statut des micro-livrables** (format + présence)
- **Score final** /22 pts

#### Alertes à surveiller
🚨 **Indicateurs de triche potentielle :**
- Tous les niveaux passés en <5 min chacun
- Hash de seed identique entre étudiants différents
- Patterns de code identiques (vérification manuelle)
- Notes de compréhension trop similaires
- Score parfait sans effort apparent

#### Logs détaillés
```bash
# Activer logs verbeux pour debugging
DEBUG=1 STUDENT_SEED="etudiant" npm run gym
```

### 🔧 Administration Technique

#### Structure des fichiers
```
async-gym/
├── src/
│   ├── gym/
│   │   ├── levels.ts      # ⚠️  Code étudiant (à modifier)
│   │   └── runner.ts      # ✅ Validation (NE PAS modifier)  
│   ├── server.ts          # ✅ API (NE PAS modifier)
│   └── client.ts          # ✅ Frontend (NE PAS modifier)
├── data/
│   └── items.json         # ✅ Dataset (NE PAS modifier)
├── notes/
│   └── lvlXX.txt          # ⚠️  Notes étudiant (à créer)
├── solutions/             # 👨‍🏫 Corrections formateur 
└── public/                # ✅ Assets (générés)
```

#### Commandes d'administration
```bash
# Reset complet d'un étudiant
npm run clean
rm -rf notes/
git reset --hard HEAD

# Test avec seed formateur
STUDENT_SEED="instructor" npm run gym

# Build distribution pour étudiants
npm run build
tar --exclude='solutions' --exclude='.git' -czf async-gym-student.tar.gz .
```

### 📈 Résultats et Statistiques

#### Métriques à collecter
Pour évaluer l'efficacité de l'atelier :
- **Temps moyen par niveau** (objectif: ~17 min)
- **Taux de réussite par catégorie** (identifier concepts difficiles)
- **Qualité des notes** (évaluation manuelle sur échantillon)
- **Progression autonome** (% d'étudiants arrivant à L20+)

#### Format de reporting
```
Étudiant: jean-dupont
Seed: jean-dupont-3a2024
Hash: a7b2f9e1...
Score: 18/22 (Excellent)
Durée totale: 6h 23min
Niveaux bonus: L21, L22
Notes valides: 20/20
Patterns détectés: Aucun suspect
```

### 🆘 Support et Dépannage

#### Problèmes fréquents
**"Le runner dit failed mais mon code fonctionne"**
- Vérifier STUDENT_SEED défini
- Signature de fonction exacte
- Gestion des cas d'erreur (null, undefined, réseau)

**"Les tests passent trop facilement"**  
- Seed mal configuré → tests non personnalisés
- Vérifier hash unique dans les logs

**"L'interface ne charge pas"**
- `npm run build` pour recompiler le client
- Vérifier que le serveur tourne sur port 3000

#### Assistance technique
En cas de problème technique non résolu :
1. Vérifier les logs détaillés avec `DEBUG=1`
2. Tester avec `STUDENT_SEED="instructor"` 
3. Consulter les solutions de référence
4. Réinstaller si nécessaire (`npm run clean && npm run setup`)

---

*Async Gym v1.0 - Atelier autonome JavaScript moderne & TypeScript*  
*Temps total estimé : 8h | Score objectif : ≥14/22*