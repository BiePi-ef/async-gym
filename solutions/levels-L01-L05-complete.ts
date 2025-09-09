/**
 * SOLUTIONS ASYNC GYM - Niveaux L01-L05
 * 
 * ⚠️  FORMATEUR UNIQUEMENT - NE PAS PARTAGER AVEC ÉTUDIANTS
 * 
 * Ces solutions sont commentées pour aider à l'évaluation
 * et comprendre les attentes techniques de chaque niveau.
 */

// =============================================================================
// NIVEAU 01 : DESTRUCTURING ET SPREAD - SOLUTIONS
// =============================================================================

export interface Item {
  id: string;
  title: string;
  type: string;
  category: string;
  year: number;
  rating: number;
  tags: string[];
  related: string[];
}

/**
 * L01 - SOLUTION extractItemInfo
 * 
 * Points clés à évaluer :
 * ✅ Utilisation correcte du destructuring d'objet
 * ✅ Gestion du cas où tags est vide (firstTag = 'unknown')
 * ✅ Retour d'objet avec noms de propriétés corrects
 * 
 * Erreurs courantes :
 * ❌ Oublier les accolades : const {title, year} = item
 * ❌ Ne pas gérer le cas tags vide
 * ❌ Mauvais nom de propriété dans le retour
 */
export const L01_extractItemInfo = (item: Item): { title: string; year: number; firstTag: string } => {
  // Destructuring de l'objet item pour extraire les propriétés nécessaires
  const { title, year, tags } = item;
  
  // Gestion du cas où le tableau tags est vide - utilise 'unknown' par défaut
  const firstTag = tags.length > 0 ? tags[0] : 'unknown';
  
  // Retour d'un nouvel objet avec les valeurs extraites
  return { title, year, firstTag };
};

/**
 * L01 - SOLUTION mergeItemsData
 * 
 * Points clés à évaluer :
 * ✅ Utilisation du spread operator pour éviter mutations
 * ✅ Gestion du cas où updates[i] n'existe pas
 * ✅ Préservation des propriétés non modifiées
 * 
 * Erreurs courantes :
 * ❌ Mutation directe : items[i].rating = updates[i].rating
 * ❌ Ne pas vérifier si updates[i] existe
 * ❌ Utiliser Object.assign au lieu de spread (acceptable mais moins moderne)
 */
export const L01_mergeItemsData = (items: Item[], updates: Partial<Item>[]): Item[] => {
  return items.map((item, index) => {
    // Vérifier si une update existe pour cet index
    const update = updates[index];
    
    if (update) {
      // Utiliser spread operator pour créer un nouvel objet
      // L'ordre est important : item d'abord, puis update pour écraser
      return { ...item, ...update };
    }
    
    // Pas d'update pour cet index, retourner item original
    return item;
  });
};

// =============================================================================
// NIVEAU 02 : MAP/SET ET IMMUTABILITÉ - SOLUTIONS
// =============================================================================

/**
 * L02 - SOLUTION deduplicateItems
 * 
 * Points clés à évaluer :
 * ✅ Utilisation de Set pour tracker les IDs vus
 * ✅ Préservation de l'ordre original (filter)
 * ✅ Retour d'un nouveau tableau (immutabilité)
 * 
 * Erreurs courantes :
 * ❌ Utiliser Array pour seen au lieu de Set (O(n²) vs O(n))
 * ❌ Ne pas préserver l'ordre
 * ❌ Muter le tableau original
 */
export const L02_deduplicateItems = (items: Item[]): Item[] => {
  const seenIds = new Set<string>();
  
  return items.filter(item => {
    // Si l'ID n'a pas encore été vu
    if (!seenIds.has(item.id)) {
      seenIds.add(item.id);
      return true; // Garder cet item
    }
    return false; // Ignorer ce doublon
  });
};

/**
 * L02 - SOLUTION createItemIndex  
 * 
 * Points clés à évaluer :
 * ✅ Retour d'une Map (pas Object)
 * ✅ Regroupement correct par catégorie
 * ✅ Accumulation dans arrays par catégorie
 * 
 * Erreurs courantes :
 * ❌ Retourner un Object au lieu de Map
 * ❌ Écraser au lieu d'accumuler : map.set(category, [item])
 * ❌ Ne pas initialiser le array s'il n'existe pas
 */
export const L02_createItemIndex = (items: Item[]): Map<string, Item[]> => {
  const index = new Map<string, Item[]>();
  
  items.forEach(item => {
    const { category } = item;
    
    // Récupérer le tableau existant ou créer un nouveau
    const existingItems = index.get(category) || [];
    
    // Ajouter l'item au tableau et mettre à jour la Map
    index.set(category, [...existingItems, item]);
    
    // Alternative plus concise :
    // index.set(category, (index.get(category) || []).concat(item));
  });
  
  return index;
};

// =============================================================================
// NIVEAU 03 : TEMPLATE LITERALS ET CLOSURES - SOLUTIONS
// =============================================================================

/**
 * L03 - SOLUTION createUrlBuilder
 * 
 * Points clés à évaluer :
 * ✅ Retour d'une fonction (closure)
 * ✅ Capture de baseUrl dans la closure  
 * ✅ Construction URL avec template literals
 * ✅ Gestion des query parameters optionnels
 * 
 * Erreurs courantes :
 * ❌ Ne pas retourner de fonction
 * ❌ Utiliser + au lieu de template literals
 * ❌ Mauvaise construction des query params
 */
export const L03_createUrlBuilder = (baseUrl: string) => {
  // Retourner une fonction qui capture baseUrl dans sa closure
  return (endpoint: string, params?: Record<string, string>) => {
    // Construction de l'URL de base avec template literal
    let url = `${baseUrl}${endpoint}`;
    
    // Si des paramètres sont fournis, les ajouter en query string
    if (params && Object.keys(params).length > 0) {
      const searchParams = new URLSearchParams(params);
      url += `?${searchParams.toString()}`;
    }
    
    return url;
  };
};

/**
 * L03 - SOLUTION createItemFormatter
 * 
 * Points clés à évaluer :
 * ✅ Retour d'une fonction (closure) 
 * ✅ Capture du template dans la closure
 * ✅ Interpolation avec propriétés de l'item
 * ✅ Gestion de tous les placeholders possibles
 * 
 * Erreurs courantes :
 * ❌ Ne pas échapper les $ dans le template
 * ❌ Utiliser eval() (dangereux et interdit)
 * ❌ Ne pas gérer les propriétés manquantes
 */
export const L03_createItemFormatter = (template: string) => {
  return (item: Item) => {
    // Remplacer chaque placeholder ${property} par la valeur correspondante
    return template.replace(/\${(\w+)}/g, (match, property) => {
      // Vérifier si la propriété existe sur l'item
      const value = (item as any)[property];
      return value !== undefined ? String(value) : match;
    });
  };
};

// =============================================================================
// NIVEAU 04 : THIS, BIND, CALL, APPLY - SOLUTIONS
// =============================================================================

/**
 * L04 - SOLUTION ItemProcessor class
 * 
 * Points clés à évaluer :
 * ✅ Utilisation correcte de this dans les méthodes
 * ✅ Préservation du contexte dans processMultiple
 * ✅ Gestion du binding pour éviter la perte de contexte
 */
export class L04_ItemProcessor {
  constructor(private prefix: string) {}
  
  processTitle(item: Item): string {
    // Utilisation de this pour accéder à la propriété privée
    return `${this.prefix}: ${item.title}`;
  }
  
  processMultiple(items: Item[]): string[] {
    // IMPORTANT : Utiliser arrow function ou bind pour préserver this
    // Option 1 - Arrow function (recommandée) :
    return items.map(item => this.processTitle(item));
    
    // Option 2 - Bind explicite :
    // return items.map(this.processTitle.bind(this));
    
    // ❌ ERREUR COURANTE - perte de contexte this :
    // return items.map(this.processTitle); // this sera undefined
  }
}

/**
 * L04 - SOLUTION bindMethods
 * 
 * Points clés à évaluer :
 * ✅ Binding correct des méthodes spécifiées
 * ✅ Retour d'un objet avec méthodes liées
 * ✅ Utilisation de bind() correctement
 */
export const L04_bindMethods = (processor: L04_ItemProcessor, methodNames: string[]): Record<string, Function> => {
  const boundMethods: Record<string, Function> = {};
  
  methodNames.forEach(methodName => {
    // Récupérer la méthode depuis l'instance
    const method = (processor as any)[methodName];
    
    if (typeof method === 'function') {
      // Binder la méthode au processor pour préserver this
      boundMethods[methodName] = method.bind(processor);
    }
  });
  
  return boundMethods;
};

// =============================================================================
// NIVEAU 05 : EVENT LOOP ET MICROTASKS - SOLUTIONS
// =============================================================================

/**
 * L05 - SOLUTION orderOfExecution
 * 
 * Points clés à évaluer :
 * ✅ Compréhension de l'ordre microtasks vs macrotasks
 * ✅ Capture correcte de l'ordre d'exécution
 * ✅ Retour d'une Promise résolue avec l'ordre
 * 
 * Ordre attendu : sync, micro1, micro2, macro
 */
export const L05_orderOfExecution = (): Promise<string[]> => {
  return new Promise((resolve) => {
    const executionOrder: string[] = [];
    
    // 1. Code synchrone - s'exécute immédiatement
    executionOrder.push('sync');
    
    // 2. Microtask avec Promise.resolve().then
    Promise.resolve().then(() => {
      executionOrder.push('micro1');
    });
    
    // 3. Microtask avec queueMicrotask
    queueMicrotask(() => {
      executionOrder.push('micro2');
    });
    
    // 4. Macrotask avec setTimeout
    setTimeout(() => {
      executionOrder.push('macro');
      
      // Résoudre après que tout soit exécuté
      resolve(executionOrder);
    }, 0);
  });
};

/**
 * L05 - SOLUTION createMicrotaskChain
 * 
 * Points clés à évaluer :
 * ✅ Création d'une chaîne de microtasks
 * ✅ Traitement séquentiel des valeurs
 * ✅ Retour d'une Promise avec résultats
 */
export const L05_createMicrotaskChain = (values: string[]): Promise<string[]> => {
  return new Promise((resolve) => {
    const results: string[] = [];
    let index = 0;
    
    const processNext = () => {
      if (index >= values.length) {
        resolve(results);
        return;
      }
      
      // Traiter la valeur actuelle dans une microtask
      queueMicrotask(() => {
        // Traitement de la valeur (ici simple ajout)
        const processedValue = `processed-${values[index]}`;
        results.push(processedValue);
        index++;
        
        // Continuer avec la valeur suivante
        processNext();
      });
    };
    
    // Démarrer la chaîne
    processNext();
  });
};

// =============================================================================
// NOTES D'ÉVALUATION POUR FORMATEURS
// =============================================================================

/**
 * GRILLE D'ÉVALUATION QUALITATIVE
 * 
 * ⭐⭐⭐ Excellent (90-100%)
 * - Code propre et idiomatique
 * - Gestion complète des edge cases
 * - Utilisation appropriée des concepts enseignés
 * - Comments pertinents si ajoutés
 * 
 * ⭐⭐ Bien (70-89%)
 * - Fonctionnalités principales implémentées
 * - Quelques edge cases manqués
 * - Syntaxe correcte mais peut être améliorée
 * 
 * ⭐ Passable (50-69%)
 * - Code fonctionne pour les cas basiques
 * - Nombreux edge cases non gérés
 * - Approche peu optimale mais pas incorrecte
 * 
 * ❌ Insuffisant (<50%)
 * - Code ne fonctionne pas ou approche incorrecte
 * - Concepts mal compris
 * - Erreurs de syntaxe ou logique majeure
 */