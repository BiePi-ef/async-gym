/**
 * ASYNC GYM - CLIENT DEMO
 * Interface interactive pour démontrer les concepts async/await enseignés
 */
// Classes et utilitaires réutilisables
class Metrics {
    counters = new Map();
    timings = [];
    increment(counter) {
        this.counters.set(counter, (this.counters.get(counter) || 0) + 1);
    }
    addTiming(duration) {
        this.timings.push(duration);
    }
    getCounter(counter) {
        return this.counters.get(counter) || 0;
    }
    getAverageTime() {
        if (this.timings.length === 0)
            return 0;
        return Math.round(this.timings.reduce((a, b) => a + b, 0) / this.timings.length);
    }
    reset() {
        this.counters.clear();
        this.timings.length = 0;
    }
}
class Debouncer {
    fn;
    delay;
    timer = null;
    constructor(fn, delay) {
        this.fn = fn;
        this.delay = delay;
    }
    execute(...args) {
        if (this.timer !== null) {
            clearTimeout(this.timer);
        }
        this.timer = setTimeout(() => {
            this.fn(...args);
            this.timer = null;
        }, this.delay);
    }
    cancel() {
        if (this.timer !== null) {
            clearTimeout(this.timer);
            this.timer = null;
        }
    }
    get pending() {
        return this.timer !== null;
    }
}
class Throttler {
    fn;
    interval;
    lastExecution = 0;
    constructor(fn, interval) {
        this.fn = fn;
        this.interval = interval;
    }
    execute(...args) {
        const now = Date.now();
        if (now - this.lastExecution >= this.interval) {
            this.lastExecution = now;
            this.fn(...args);
        }
    }
    get canExecute() {
        return Date.now() - this.lastExecution >= this.interval;
    }
}
class TTLCache {
    ttlMs;
    cache = new Map();
    constructor(ttlMs) {
        this.ttlMs = ttlMs;
    }
    get(key) {
        const entry = this.cache.get(key);
        if (!entry)
            return undefined;
        if (Date.now() > entry.expires) {
            this.cache.delete(key);
            return undefined;
        }
        return entry.value;
    }
    set(key, value) {
        this.cache.set(key, {
            value,
            expires: Date.now() + this.ttlMs
        });
    }
    clear() {
        this.cache.clear();
    }
    size() {
        // Nettoie les entrées expirées
        const now = Date.now();
        for (const [key, entry] of this.cache.entries()) {
            if (now > entry.expires) {
                this.cache.delete(key);
            }
        }
        return this.cache.size;
    }
}
// État global de l'application
class AppState {
    currentAbortController = null;
    metrics = new Metrics();
    cache = new TTLCache(5000);
    cacheHits = 0;
    cacheMiss = 0;
    // Débouncer configurables
    searchDebouncer = null;
    searchThrottler = null;
    setSearchMode(mode, delay) {
        if (mode === 'debounce') {
            this.searchDebouncer = new Debouncer(this.performSearch.bind(this), delay);
        }
        else if (mode === 'throttle') {
            this.searchThrottler = new Throttler(this.performSearch.bind(this), delay);
        }
    }
    search(query, mode) {
        this.cancelCurrentSearch();
        switch (mode) {
            case 'debounce':
                this.searchDebouncer?.execute(query);
                break;
            case 'throttle':
                this.searchThrottler?.execute(query);
                break;
            case 'immediate':
                this.performSearch(query);
                break;
        }
    }
    cancelCurrentSearch() {
        this.searchDebouncer?.cancel();
        if (this.currentAbortController) {
            this.currentAbortController.abort();
            this.metrics.increment('cancelled_requests');
            updateElement('cancelledRequests', this.metrics.getCounter('cancelled_requests').toString());
        }
    }
    async performSearch(query) {
        if (!query.trim()) {
            updateElement('searchStatus', '');
            updateElement('searchResults', '');
            return;
        }
        // Vérifier le cache d'abord
        const cached = this.cache.get(query);
        if (cached) {
            this.cacheHits++;
            updateCacheMetrics();
            displaySearchResults(cached);
            updateElement('searchStatus', `
        <div class="status success">
          ✅ Résultats du cache (${cached.total} items trouvés)
        </div>
      `);
            return;
        }
        this.cacheMiss++;
        updateCacheMetrics();
        // Nouvelle requête
        this.currentAbortController = new AbortController();
        const startTime = performance.now();
        updateElement('searchStatus', `
      <div class="status loading">
        <span class="loading-spinner"></span>
        Recherche en cours pour "${query}"...
      </div>
    `);
        updateElement('cancelBtn', '', (btn) => {
            btn.disabled = false;
        });
        try {
            this.metrics.increment('total_requests');
            updateElement('totalRequests', this.metrics.getCounter('total_requests').toString());
            updateElement('lastRequest', new Date().toLocaleTimeString());
            const response = await fetch(`/api/search?q=${encodeURIComponent(query)}`, {
                signal: this.currentAbortController.signal
            });
            const duration = performance.now() - startTime;
            this.metrics.addTiming(duration);
            updateElement('avgResponseTime', `${this.metrics.getAverageTime()}ms`);
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}: ${response.statusText}`);
            }
            const data = await response.json();
            // Mettre en cache
            this.cache.set(query, data);
            displaySearchResults(data);
            updateElement('searchStatus', `
        <div class="status success">
          ✅ ${data.total} résultats trouvés en ${Math.round(duration)}ms
        </div>
      `);
        }
        catch (error) {
            if (error.name === 'AbortError') {
                updateElement('searchStatus', `
          <div class="status error">
            🚫 Recherche annulée
          </div>
        `);
            }
            else {
                updateElement('searchStatus', `
          <div class="status error">
            ❌ Erreur: ${error.message}
          </div>
        `);
            }
        }
        finally {
            updateElement('cancelBtn', '', (btn) => {
                btn.disabled = true;
            });
            this.currentAbortController = null;
        }
    }
}
// État global
const appState = new AppState();
// Utilitaires DOM
const updateElement = (id, html, callback) => {
    const element = document.getElementById(id);
    if (!element)
        return;
    if (html !== undefined) {
        element.innerHTML = html;
    }
    callback?.(element);
};
const displaySearchResults = (data) => {
    const resultsHtml = data.results.map(item => `
    <div class="item-card">
      <div class="item-title">${item.title}</div>
      <div class="item-meta">${item.type} • ${item.category} • ${item.year} • ⭐${item.rating}</div>
      <div class="item-tags">
        ${item.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
      </div>
    </div>
  `).join('');
    updateElement('searchResults', resultsHtml);
};
const updateCacheMetrics = () => {
    const total = appState.cacheHits + appState.cacheMiss;
    const ratio = total > 0 ? Math.round((appState.cacheHits / total) * 100) : 0;
    updateElement('cacheHits', appState.cacheHits.toString());
    updateElement('cacheMiss', appState.cacheMiss.toString());
    updateElement('cacheRatio', `${ratio}%`);
    updateElement('cacheSize', appState.cache.size().toString());
};
// Tests de concurrence
const testParallel = async () => {
    const items = ['ITM001', 'ITM002', 'ITM003', 'ITM004', 'ITM005'];
    const startTime = performance.now();
    updateElement('concurrencyStatus', `
    <div class="status loading">
      <span class="loading-spinner"></span>
      Test parallèle en cours (Promise.all)...
    </div>
  `);
    updateElement('usedPattern', 'Promise.all (parallèle)');
    try {
        const promises = items.map(id => fetch(`/api/item/${id}`).then(r => r.json()));
        const results = await Promise.all(promises);
        const duration = performance.now() - startTime;
        const successes = results.filter(r => !r.error).length;
        const failures = results.length - successes;
        updateElement('totalTime', `${Math.round(duration)}ms`);
        updateElement('successFailure', `${successes}/${failures}`);
        updateElement('concurrencyStatus', `
      <div class="status success">
        ✅ Test parallèle terminé: ${successes} succès, ${failures} échecs
      </div>
    `);
        displayConcurrencyResults(results);
    }
    catch (error) {
        updateElement('concurrencyStatus', `
      <div class="status error">
        ❌ Erreur dans test parallèle: ${error.message}
      </div>
    `);
    }
};
const testSequential = async () => {
    const items = ['ITM006', 'ITM007', 'ITM008', 'ITM009', 'ITM010'];
    const startTime = performance.now();
    updateElement('concurrencyStatus', `
    <div class="status loading">
      <span class="loading-spinner"></span>
      Test séquentiel en cours...
    </div>
  `);
    updateElement('usedPattern', 'Séquentiel (for await)');
    try {
        const results = [];
        for (const id of items) {
            const response = await fetch(`/api/item/${id}`);
            const data = await response.json();
            results.push(data);
        }
        const duration = performance.now() - startTime;
        const successes = results.filter(r => !r.error).length;
        const failures = results.length - successes;
        updateElement('totalTime', `${Math.round(duration)}ms`);
        updateElement('successFailure', `${successes}/${failures}`);
        updateElement('concurrencyStatus', `
      <div class="status success">
        ✅ Test séquentiel terminé: ${successes} succès, ${failures} échecs
      </div>
    `);
        displayConcurrencyResults(results);
    }
    catch (error) {
        updateElement('concurrencyStatus', `
      <div class="status error">
        ❌ Erreur dans test séquentiel: ${error.message}
      </div>
    `);
    }
};
const testLimitedConcurrency = async () => {
    const items = ['ITM011', 'ITM012', 'ITM013', 'ITM014', 'ITM015', 'ITM016', 'ITM017', 'ITM018'];
    const concurrency = 3;
    const startTime = performance.now();
    updateElement('concurrencyStatus', `
    <div class="status loading">
      <span class="loading-spinner"></span>
      Test concurrence limitée (${concurrency} simultanées)...
    </div>
  `);
    updateElement('usedPattern', `Concurrence limitée (${concurrency})`);
    try {
        const results = [];
        for (let i = 0; i < items.length; i += concurrency) {
            const batch = items.slice(i, i + concurrency);
            const batchPromises = batch.map(id => fetch(`/api/item/${id}`).then(r => r.json()));
            const batchResults = await Promise.all(batchPromises);
            results.push(...batchResults);
        }
        const duration = performance.now() - startTime;
        const successes = results.filter(r => !r.error).length;
        const failures = results.length - successes;
        updateElement('totalTime', `${Math.round(duration)}ms`);
        updateElement('successFailure', `${successes}/${failures}`);
        updateElement('concurrencyStatus', `
      <div class="status success">
        ✅ Test concurrence limitée terminé: ${successes} succès, ${failures} échecs
      </div>
    `);
        displayConcurrencyResults(results);
    }
    catch (error) {
        updateElement('concurrencyStatus', `
      <div class="status error">
        ❌ Erreur dans test concurrence limitée: ${error.message}
      </div>
    `);
    }
};
const testRetry = async () => {
    const startTime = performance.now();
    updateElement('concurrencyStatus', `
    <div class="status loading">
      <span class="loading-spinner"></span>
      Test retry avec backoff...
    </div>
  `);
    updateElement('usedPattern', 'Retry + Exponential Backoff');
    const retryWithBackoff = async (url, maxAttempts = 3) => {
        for (let attempt = 0; attempt < maxAttempts; attempt++) {
            try {
                const response = await fetch(url);
                const data = await response.json();
                if (response.status === 503) {
                    throw new Error('Service Unavailable');
                }
                return data;
            }
            catch (error) {
                if (attempt === maxAttempts - 1)
                    throw error;
                // Exponential backoff avec jitter
                const delay = 100 * Math.pow(2, attempt) + Math.random() * 100;
                await new Promise(resolve => setTimeout(resolve, delay));
            }
        }
    };
    try {
        // Tester plusieurs endpoints qui peuvent retourner 503
        const testUrls = ['/api/health', '/api/item/ITM019', '/api/item/ITM020'];
        const results = await Promise.allSettled(testUrls.map(url => retryWithBackoff(url)));
        const duration = performance.now() - startTime;
        const successes = results.filter(r => r.status === 'fulfilled').length;
        const failures = results.length - successes;
        updateElement('totalTime', `${Math.round(duration)}ms`);
        updateElement('successFailure', `${successes}/${failures}`);
        updateElement('concurrencyStatus', `
      <div class="status success">
        ✅ Test retry terminé: ${successes} succès après retry, ${failures} échecs définitifs
      </div>
    `);
        const processedResults = results.map(r => r.status === 'fulfilled' ? r.value : { error: r.reason.message });
        displayConcurrencyResults(processedResults);
    }
    catch (error) {
        updateElement('concurrencyStatus', `
      <div class="status error">
        ❌ Erreur dans test retry: ${error.message}
      </div>
    `);
    }
};
const displayConcurrencyResults = (results) => {
    const resultsHtml = results.slice(0, 6).map((result, index) => `
    <div class="item-card">
      <div class="item-title">Résultat #${index + 1}</div>
      <div class="item-meta">
        ${result.error ?
        `❌ Erreur: ${result.error}` :
        `✅ ${result.title || result.status || 'Succès'}`}
      </div>
      <div style="font-family: monospace; font-size: 0.8rem; margin-top: 8px;">
        ${JSON.stringify(result, null, 2).substring(0, 100)}${result.length > 100 ? '...' : ''}
      </div>
    </div>
  `).join('');
    updateElement('concurrencyResults', resultsHtml);
};
// Test du cache
const testCache = async () => {
    const testQueries = ['matrix', 'javascript', 'react'];
    updateElement('cacheStatus', `
    <div class="status loading">
      <span class="loading-spinner"></span>
      Test du cache TTL en cours...
    </div>
  `);
    try {
        // Premier passage - cache miss
        for (const query of testQueries) {
            const cached = appState.cache.get(query);
            if (!cached) {
                const response = await fetch(`/api/search?q=${query}&limit=3`);
                const data = await response.json();
                appState.cache.set(query, data);
                appState.cacheMiss++;
            }
            else {
                appState.cacheHits++;
            }
        }
        // Deuxième passage - cache hit
        setTimeout(() => {
            for (const query of testQueries) {
                const cached = appState.cache.get(query);
                if (cached) {
                    appState.cacheHits++;
                }
                else {
                    appState.cacheMiss++;
                }
            }
            updateCacheMetrics();
            updateElement('cacheStatus', `
        <div class="status success">
          ✅ Test cache terminé - Observez les métriques ci-dessous
        </div>
      `);
        }, 1000);
    }
    catch (error) {
        updateElement('cacheStatus', `
      <div class="status error">
        ❌ Erreur test cache: ${error.message}
      </div>
    `);
    }
};
// Vérification du serveur
const checkServerStatus = async () => {
    try {
        const response = await fetch('/api/health');
        if (response.ok) {
            const data = await response.json();
            updateElement('serverStatus', '🟢 En ligne');
            updateElement('currentSeed', data.seed || 'default-seed');
        }
        else {
            updateElement('serverStatus', '🔴 Erreur HTTP');
        }
    }
    catch {
        updateElement('serverStatus', '🔴 Hors ligne');
    }
};
// Initialisation
document.addEventListener('DOMContentLoaded', () => {
    // Vérifier le serveur
    checkServerStatus();
    setInterval(checkServerStatus, 10000); // Check toutes les 10s
    // Configuration initiale
    appState.setSearchMode('debounce', 300);
    updateCacheMetrics();
    // Event listeners pour la recherche
    const searchInput = document.getElementById('searchInput');
    const cancelBtn = document.getElementById('cancelBtn');
    const clearBtn = document.getElementById('clearBtn');
    const debounceSlider = document.getElementById('debounceSlider');
    const searchModeSelect = document.getElementById('searchMode');
    searchInput?.addEventListener('input', (e) => {
        const query = e.target.value;
        const mode = searchModeSelect.value;
        appState.search(query, mode);
    });
    cancelBtn?.addEventListener('click', () => {
        appState.cancelCurrentSearch();
    });
    clearBtn?.addEventListener('click', () => {
        searchInput.value = '';
        appState.cancelCurrentSearch();
        updateElement('searchResults', '');
        updateElement('searchStatus', '');
    });
    debounceSlider?.addEventListener('input', (e) => {
        const value = parseInt(e.target.value);
        updateElement('debounceValue', `${value}ms`);
        appState.setSearchMode('debounce', value);
    });
    // Event listeners pour les tests de concurrence
    document.getElementById('testParallelBtn')?.addEventListener('click', testParallel);
    document.getElementById('testSequentialBtn')?.addEventListener('click', testSequential);
    document.getElementById('testLimitedBtn')?.addEventListener('click', testLimitedConcurrency);
    document.getElementById('testRetryBtn')?.addEventListener('click', testRetry);
    // Event listeners pour le cache
    const ttlSlider = document.getElementById('ttlSlider');
    ttlSlider?.addEventListener('input', (e) => {
        const value = parseInt(e.target.value);
        updateElement('ttlValue', `${value}s`);
        appState.cache = new TTLCache(value * 1000);
        appState.cacheHits = 0;
        appState.cacheMiss = 0;
        updateCacheMetrics();
    });
    document.getElementById('testCacheBtn')?.addEventListener('click', testCache);
    document.getElementById('clearCacheBtn')?.addEventListener('click', () => {
        appState.cache.clear();
        appState.cacheHits = 0;
        appState.cacheMiss = 0;
        updateCacheMetrics();
        updateElement('cacheStatus', `
      <div class="status success">
        🗑️ Cache vidé
      </div>
    `);
    });
    console.log('🏋️ Async Gym client initialized!');
    console.log('💡 Open DevTools Network tab to observe requests behavior');
});
