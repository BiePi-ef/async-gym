# 🐛 Erreurs Communes - Guide Formateur

**Async Gym - Patterns d'erreurs fréquents observés chez les étudiants**

Ce guide aide les formateurs à identifier rapidement les erreurs récurrentes et proposer des corrections ciblées.

---

## 🔍 L01-L08 : Bases & Parallélisme

### L01 - Destructuring & Spread

**❌ Erreur #1 : Confusion syntaxe destructuring**
```typescript
// INCORRECT
const title, year = item; // SyntaxError
const [title, year] = item; // TypeError - item n'est pas array

// CORRECT  
const {title, year} = item;
```

**❌ Erreur #2 : Mutation avec spread**
```typescript
// INCORRECT - mute l'objet original
const merged = Object.assign(item, update);

// CORRECT - crée nouvel objet
const merged = {...item, ...update};
```

**❌ Erreur #3 : Gestion tags vide oubliée**
```typescript
// INCORRECT - crash si tags vide
const firstTag = item.tags[0];

// CORRECT
const firstTag = item.tags.length > 0 ? item.tags[0] : 'unknown';
```

### L02 - Map/Set

**❌ Erreur #1 : Utiliser Array au lieu de Set**
```typescript
// INCORRECT - O(n²) complexity
const seen = [];
if (seen.includes(item.id)) { ... }

// CORRECT - O(1) complexity  
const seen = new Set();
if (seen.has(item.id)) { ... }
```

**❌ Erreur #2 : Retourner Object au lieu de Map**
```typescript
// INCORRECT selon l'énoncé
const index = {};
return index;

// CORRECT
const index = new Map();
return index;
```

### L03 - Template Literals & Closures

**❌ Erreur #1 : Utiliser eval() (dangereux)**
```typescript
// INCORRECT - faille de sécurité
return eval(`\`${template}\``);

// CORRECT - regex replace
return template.replace(/\${(\w+)}/g, (match, prop) => item[prop] || match);
```

**❌ Erreur #2 : Ne pas capturer les variables dans closure**
```typescript
// INCORRECT - baseUrl non accessible
const builder = (endpoint) => `${baseUrl}${endpoint}`; // ReferenceError

// CORRECT
const createBuilder = (baseUrl) => (endpoint) => `${baseUrl}${endpoint}`;
```

### L04 - This/Bind/Call/Apply

**❌ Erreur #1 : Perte de contexte this**
```typescript
// INCORRECT - this sera undefined
processMultiple(items: Item[]): string[] {
  return items.map(this.processTitle); // ❌
}

// CORRECT - arrow function ou bind
return items.map(item => this.processTitle(item)); // ✅
return items.map(this.processTitle.bind(this)); // ✅
```

**❌ Erreur #2 : Confusion bind/call/apply**
```typescript
// INCORRECT
const bound = func.call(obj); // exécute immédiatement
const bound = func.apply(obj); // exécute immédiatement

// CORRECT pour binding  
const bound = func.bind(obj); // retourne nouvelle fonction
```

### L05 - Event Loop

**❌ Erreur #1 : Mauvais ordre microtasks/macrotasks**
```typescript
// Ordre attendu: sync, micro1, micro2, macro
// ERREUR COMMUNE: attendre macro avant micro
console.log('sync');
setTimeout(() => console.log('macro'), 0);
Promise.resolve().then(() => console.log('micro'));
// Sortie: sync, micro, macro (pas sync, macro, micro)
```

**❌ Erreur #2 : Utiliser await dans orderOfExecution**
```typescript
// INCORRECT - casse l'ordre naturel
const result = await Promise.resolve('micro');

// CORRECT - laisser l'event loop faire son travail
Promise.resolve().then(() => /* ... */);
```

---

## 🔍 L09-L12 : Résilience & Cache

### L09 - Retry & Backoff

**❌ Erreur #1 : Retry sur toutes les erreurs**
```typescript
// INCORRECT - retry même sur 404/400
catch (error) {
  if (attempt < maxAttempts) retry();
}

// CORRECT - retry seulement sur erreurs temporaires
catch (error) {
  if (error.status === 503 && attempt < maxAttempts) retry();
}
```

**❌ Erreur #2 : Pas de jitter dans backoff**
```typescript
// INCORRECT - thundering herd
const delay = baseDelay * Math.pow(2, attempt);

// CORRECT - avec jitter
const delay = baseDelay * Math.pow(2, attempt) + Math.random() * 100;
```

### L10 - Timeout & AbortController

**❌ Erreur #1 : Ne pas cleanup AbortController**
```typescript
// INCORRECT - fuite mémoire potentielle
const controller = new AbortController();
// ... pas de cleanup

// CORRECT
try {
  const result = await fetch(url, { signal: controller.signal });
} finally {
  controller.abort(); // cleanup
}
```

**❌ Erreur #2 : Confondre timeout et abort**
```typescript
// INCORRECT - abort n'est pas un timeout automatique
const controller = new AbortController();
setTimeout(() => controller.abort(), 5000); // manuel

// CORRECT - utiliser Promise.race pour timeout automatique
Promise.race([
  fetch(url, { signal: controller.signal }),
  new Promise((_, reject) => 
    setTimeout(() => reject(new Error('Timeout')), 5000)
  )
]);
```

### L11 - Cache TTL

**❌ Erreur #1 : Ne pas vérifier expiration**
```typescript
// INCORRECT
get(key) {
  return this.cache.get(key)?.value; // peut être expiré
}

// CORRECT
get(key) {
  const entry = this.cache.get(key);
  if (entry && Date.now() < entry.expires) {
    return entry.value;
  }
  this.cache.delete(key); // cleanup
  return undefined;
}
```

**❌ Erreur #2 : Clock drift sur TTL**
```typescript
// INCORRECT - peut causer expiration immédiate
const expires = Date.now() + ttlMs;

// CORRECT - s'assurer que TTL > 0
const expires = Date.now() + Math.max(ttlMs, 0);
```

---

## 🔍 L13-L17 : TypeScript Avancé

### L13 - Type Guards

**❌ Erreur #1 : Type guard qui ne match pas runtime**
```typescript
// INCORRECT - dit que c'est string mais ne vérifie pas
const isString = (x: unknown): x is string => true;

// CORRECT
const isString = (x: unknown): x is string => typeof x === 'string';
```

**❌ Erreur #2 : Utiliser 'as' au lieu de type guard**
```typescript
// INCORRECT - pas de vérification runtime
const item = data as Item;

// CORRECT
if (isValidItem(data)) {
  // TypeScript sait maintenant que data est Item
  console.log(data.title);
}
```

### L14 - Generics

**❌ Erreur #1 : Generic trop permissif**
```typescript
// INCORRECT - accepte n'importe quoi
const filterItems = <T>(items: T[]) => items.filter(/* ... */);

// CORRECT - constraint appropriée
const filterItems = <T extends {id: string}>(items: T[]) => /* ... */;
```

**❌ Erreur #2 : Inférence de type incorrecte**
```typescript
// INCORRECT - T inféré comme unknown
const result = createMapper(x => x.toString());

// CORRECT - aide l'inférence
const result = createMapper<Item, string>(item => item.title);
```

### L15 - Result Type

**❌ Erreur #1 : Mixing Result et exceptions**
```typescript
// INCORRECT - incohérent
const processItem = (item: Item): Result<string, Error> => {
  if (!item.title) throw new Error('No title'); // ❌
  return { success: true, value: item.title };
};

// CORRECT - tout en Result
if (!item.title) return { success: false, error: 'No title' };
```

**❌ Erreur #2 : Ne pas vérifier success**
```typescript
// INCORRECT - peut crash si error
const result = processItem(item);
console.log(result.value); // peut être undefined

// CORRECT
if (result.success) {
  console.log(result.value); // type-safe
}
```

---

## 🔍 L18-L20 : Fonctionnel & Metrics

### L18 - Debounce/Throttle

**❌ Erreur #1 : Confondre debounce et throttle**
```typescript
// Debounce = attendre silence de X ms
// Throttle = max 1 fois par X ms

// INCORRECT - throttle implémenté comme debounce
const throttle = (fn, delay) => {
  let timer;
  return (...args) => {
    clearTimeout(timer); // ❌ annule previous
    timer = setTimeout(() => fn(...args), delay);
  };
}

// CORRECT throttle
const throttle = (fn, delay) => {
  let lastCall = 0;
  return (...args) => {
    const now = Date.now();
    if (now - lastCall >= delay) {
      lastCall = now;
      fn(...args);
    }
  };
};
```

**❌ Erreur #2 : Fuites avec timers**
```typescript
// INCORRECT - timer pas nettoyé
const debouncer = createDebouncer(fn, 300);
// ... debouncer abandonné sans cleanup

// CORRECT - cleanup method
debouncer.cancel(); // nettoie le timer
```

---

## 🚨 Indicateurs de Triche

### Patterns suspects dans le code

**🔍 Code trop parfait d'un coup**
- Étudiant en difficulté sur L01-L03, puis parfait sur L04+
- Pas d'évolution graduelle du style de code
- Solutions optimales sans itération visible

**🔍 Vocabulaire technique incohérent**  
- Comments avec termes avancés non enseignés
- Noms de variables soudainement très descriptifs
- Patterns non expliqués en cours

**🔍 Erreurs typiques absentes**
- Aucune des erreurs communes ci-dessus
- Code fonctionne du premier coup sur concepts difficiles
- Gestion d'edge cases avancés non enseignés

**🔍 Similarités entre étudiants**
- Même nom de variables privées/internes
- Même commentaires ou même absence de commentaires
- Même ordre d'implémentation des fonctions

### Vérifications recommandées

1. **Code review détaillé** des niveaux complexes (L09+)
2. **Questions orales** sur les choix d'implémentation
3. **Comparaison cross-étudiants** des patterns utilisés
4. **Vérifier cohérence** timing/qualité via runner metrics

---

## 💡 Stratégies de Remédiation

### Pour étudiants en difficulté

**🎯 Niveaux bloquants courants :**
- **L05 (Event Loop)** : Organiser session explicative avec schémas
- **L09 (Retry)** : Démonstration live avec serveur qui fail
- **L13 (Type Guards)** : Exemples concrets de runtime vs compile-time

**🛠️ Outils d'aide :**
- Logs détaillés du runner avec `DEBUG=1`
- Interface démo pour observer comportements
- Pair programming avec étudiants avancés

### Pour étudiants avancés

**🚀 Extensions possibles :**
- Niveaux bonus L21-L25
- Optimisations de performance sur solutions
- Code review constructive d'autres étudiants
- Présentation de concepts à la classe

---

*Guide d'erreurs communes v1.0 - Async Gym*