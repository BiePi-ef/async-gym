# 📢 Instructions Atelier "Async Gym" - JavaScript Moderne & TypeScript

**Bonjour à tous !**

Nous démarrons aujourd'hui l'atelier **"Async Gym"** - un entraînement intensif de 8h pour maîtriser JavaScript moderne et TypeScript par la **pratique pure**.

## 🎯 Objectif

Développer une expertise solide en programmation asynchrone, concurrence, résilience et TypeScript avancé à travers **25 niveaux progressifs** de difficulté croissante.

---

## ⚠️ RÈGLES ANTI-IA - LECTURE OBLIGATOIRE

### 🚫 **STRICTEMENT INTERDIT**
L'utilisation d'IA générative (ChatGPT, Claude, Copilot, etc.) pour **générer du code de solution** est **FORMELLEMENT INTERDITE**.

### ✅ **AUTORISÉ UNIQUEMENT**
- Expliquer un message d'erreur incompris
- Reformuler un énoncé si la consigne n'est pas claire  
- Expliquer un concept théorique (sans code d'implémentation)

### 🛡️ **Détection Technique**
- Votre environnement est **personnalisé** via un STUDENT_SEED unique
- Le système de validation détecte automatiquement le code copié-collé
- **Conséquence :** Échec automatique des validations + signalement

**⚖️ Soyez fair-play : l'objectif est d'apprendre, pas de tricher !**

---

## 🚀 Installation - À Faire MAINTENANT

### 1. Récupération du code
```bash
# Télécharger depuis [plateforme/repo fourni par le formateur]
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
- **≥14/22 :** Bon (👍)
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

*Async Gym v1.0 - Atelier autonome JavaScript moderne & TypeScript*  
*Temps total estimé : 8h | Score objectif : ≥14/22*