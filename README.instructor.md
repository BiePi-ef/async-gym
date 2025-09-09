# 🎓 Async Gym - Guide Formateur

**Version 1.0 | Atelier autonome JavaScript moderne & TypeScript**

## 📋 Vue d'ensemble

Async Gym est un système d'entraînement autonome avec validation automatique pour enseigner JavaScript moderne et TypeScript par la pratique. L'atelier inclut un **système anti-IA intégré** et des **micro-livrables obligatoires** pour garantir l'authenticité du travail.

### Caractéristiques pédagogiques
- **25 niveaux progressifs** (~7-8h pour la base L01-L20)
- **Validation automatique** avec runner intégré
- **Interface démo** pour visualiser les concepts
- **Système de seed personnalisé** anti-triche
- **Micro-livrables** pour preuves de compréhension

---

## 🛡️ Système Anti-IA - Fonctionnement

### Mécanisme technique

1. **STUDENT_SEED obligatoire**
   ```bash
   export STUDENT_SEED="nom-prenom-etudiant"
   npm run gym
   ```

2. **Perturbation du dataset** 
   - Le seed mélange l'ordre des items dans `data/items.json`
   - Chaque étudiant a des IDs "faciles" différents
   - Les tests utilisent des items spécifiques au seed

3. **Hash et métriques trackées**
   - Le runner génère un hash unique du seed
   - Durées moyennes, nb de retries, patterns détectés
   - Logs consultables pour détection d'anomalies

4. **Checks contre-exemples**
   - Tests négatifs sur certains niveaux (L05, L09, L12, etc.)
   - Vérifications comportementales seedées
   - Code copié-collé → échec garanti

### Validation manuelle côté formateur

```bash
# Voir les métriques d'un étudiant
STUDENT_SEED="jean-dupont" npm run gym

# Comparer les hashs/timings entre étudiants
# Détection : timings trop similaires, hashs identiques, patterns suspects
```

---

## 📊 Monitoring et Métriques

### Informations du runner

Le runner affiche :
- **Seed étudiant** et hash généré
- **Timings par niveau** (détection de copie si trop rapide)
- **Nombre d'erreurs** par catégorie
- **Statut des micro-livrables** (format + présence)
- **Score final** /22 pts

### Alertes à surveiller

🚨 **Indicateurs de triche potentielle :**
- Tous les niveaux passés en <5 min chacun
- Hash de seed identique entre étudiants différents
- Patterns de code identiques (vérification manuelle)
- Notes de compréhension trop similaires
- Score parfait sans effort apparent

### Logs détaillés

```bash
# Activer logs verbeux pour debugging
DEBUG=1 STUDENT_SEED="etudiant" npm run gym
```

---

## 🏃‍♂️ Utilisation en Cours

### Setup initial (à faire faire aux étudiants)

```bash
# 1. Distribution du code base (sans solutions)
git clone <repo-without-solutions>
cd async-gym

# 2. Chaque étudiant définit son seed UNIQUE
export STUDENT_SEED="prenom-nom-classe"  # ex: "john-doe-3a"

# 3. Installation
npm run setup

# 4. Test initial (doit montrer 0 niveaux passés)
npm run gym
```

### Pendant la séance

```bash
# Démarrer l'environnement de dev
npm run dev
# → http://localhost:3000 pour interface démo
# → Watch TypeScript + serveur API

# Tester un niveau spécifique
npm run gym
# → Voir progression en temps réel
```

### Workflow étudiant attendu

1. **Lire mini-cours** dans `src/gym/levels.ts`
2. **Implémenter fonctions** demandées 
3. **Créer note** `notes/lvlXX.txt` avec 4 étiquettes
4. **Commit sur branche** `lvlXX`
5. **Valider avec runner** → ✅/❌
6. **Répéter** pour niveau suivant

---

## 📝 Micro-livrables - Validation

### Format obligatoire (notes/lvlXX.txt)

Chaque niveau doit avoir **exactement** ces 4 étiquettes :
```
IDEE: [Concept clé compris]
ERREUR_EVITEE: [Piège évité]  
CHOIX: [Décision d'implémentation]
CONTRE_EXEMPLE: [Limitation identifiée]
```

### Validation automatique

Le runner vérifie **uniquement** :
- ✅ Présence du fichier
- ✅ Présence des 4 étiquettes exactes 
- ✅ Contenu non-vide (>5 caractères après étiquette)

**⚠️ Pas de validation sémantique** → Évaluation manuelle nécessaire pour qualité.

### Exemples d'évaluation qualitative

**✅ Bonne note :**
```
IDEE: Le destructuring évite les accès répétés à obj.prop et rend le code plus déclaratif
ERREUR_EVITEE: Ne pas oublier les accolades pour destructuring d'objet vs tableau
CHOIX: Spread operator plutôt qu'Object.assign car plus lisible et évite mutations
CONTRE_EXEMPLE: Destructuring échoue sur null/undefined sans optional chaining
```

**❌ Note insuffisante :**  
```
IDEE: C'est bien
ERREUR_EVITEE: Pas d'erreur  
CHOIX: J'ai fait comme ça
CONTRE_EXEMPLE: Ça marche pas toujours
```

---

## 📊 Barème et Évaluation

### Répartition des points (Base: 20 pts)

| Catégorie | Niveaux | Points | Critères |
|-----------|---------|--------|----------|
| **Bases & Parallélisme** | L01-L08 | 8 pts | Syntaxe ES6+, async/await, concurrence |
| **Résilience & Cache** | L09-L12 | 6 pts | Patterns production (retry, timeout, cache) |
| **TypeScript Avancé** | L13-L17 | 4 pts | Type safety, generics, unions |
| **Fonctionnel & Metrics** | L18-L20 | 2 pts | Patterns avancés |

### Bonus (+2 pts)

- **Toutes les notes valides** (format + contenu minimal) : +2 pts
- **Score final** : /22 pts

### Niveaux bonus (L21-L25)

Points supplémentaires selon appréciation :
- L21-L25 : Concepts avancés (iterators, LRU, circuit breaker, etc.)
- Évaluation qualitative plutôt que quantitative

### Seuils recommandés

- **≥18/22** : Excellent (A)  
- **≥16/22** : Très bien (B+)
- **≥14/22** : Bien (B)
- **≥12/22** : Assez bien (C+)
- **<12/22** : Insuffisant (à reprendre)

---

## 🔧 Administration Technique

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

### Structure des fichiers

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

### Commandes d'administration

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

## 📚 Solutions et Corrections

### Accès aux solutions

Les corrections complètes se trouvent dans le dossier `solutions/` :
- `solutions/levels-complete.ts` - Implémentations complètes
- `solutions/notes-examples/` - Exemples de bonnes notes
- `solutions/common-mistakes.md` - Erreurs fréquentes observées

### Utilisation des solutions

**⚠️ Attention :** Les solutions ne doivent être **jamais partagées** avec les étudiants avant la fin de l'atelier.

```bash
# Tester les solutions avec différents seeds
cd solutions/
STUDENT_SEED="test-1" npm run gym-solutions
STUDENT_SEED="test-2" npm run gym-solutions
```

---

## 🆘 Support et Dépannage

### Problèmes fréquents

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

### Assistance technique

En cas de problème technique non résolu :
1. Vérifier les logs détaillés avec `DEBUG=1`
2. Tester avec `STUDENT_SEED="instructor"` 
3. Consulter les solutions de référence
4. Réinstaller si nécessaire (`npm run clean && npm run setup`)

---

## 📈 Résultats et Statistiques

### Métriques à collecter

Pour évaluer l'efficacité de l'atelier :
- **Temps moyen par niveau** (objectif: ~17 min)
- **Taux de réussite par catégorie** (identifier concepts difficiles)
- **Qualité des notes** (évaluation manuelle sur échantillon)
- **Progression autonome** (% d'étudiants arrivant à L20+)

### Format de reporting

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

---

*Guide Formateur v1.0 - Async Gym*  
*Pour questions ou améliorations : [contact tech lead]*