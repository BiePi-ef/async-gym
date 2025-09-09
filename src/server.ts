import express from 'express';
import { readFileSync } from 'fs';
import { join } from 'path';

interface Item {
  id: string;
  title: string;
  type: string;
  category: string;
  year: number;
  rating: number;
  tags: string[];
  related: string[];
}

const app = express();
const PORT = process.env.PORT || 3000;
const STUDENT_SEED = process.env.STUDENT_SEED || 'default-seed';

// Simple seeded random number generator (for consistent behavior per student)
class SeededRandom {
  private seed: number;
  
  constructor(seed: string) {
    this.seed = this.hashString(seed);
  }
  
  private hashString(str: string): number {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash; // Convert to 32-bit integer
    }
    return Math.abs(hash);
  }
  
  next(): number {
    this.seed = (this.seed * 1103515245 + 12345) % 2147483647;
    return this.seed / 2147483647;
  }
}

const seededRandom = new SeededRandom(STUDENT_SEED);

// Load and shuffle items based on student seed
let items: Item[] = [];
try {
  const rawData = readFileSync(join(process.cwd(), 'data', 'items.json'), 'utf-8');
  const allItems: Item[] = JSON.parse(rawData);
  
  // Shuffle items based on seed (Fisher-Yates shuffle)
  items = [...allItems];
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(seededRandom.next() * (i + 1));
    const temp = items[j]!;
    items[j] = items[i]!;
    items[i] = temp;
  }
  
  console.log(`✅ Loaded ${items.length} items with seed: ${STUDENT_SEED}`);
} catch (error) {
  console.error('❌ Failed to load items.json:', error);
  process.exit(1);
}

// Middleware
app.use(express.json());
app.use(express.static('public'));

// Helper functions
const simulateLatency = async (): Promise<void> => {
  const latency = Math.floor(seededRandom.next() * 600) + 200; // 200-800ms
  await new Promise(resolve => setTimeout(resolve, latency));
};

const shouldSimulate503 = (): boolean => {
  return seededRandom.next() < 0.15; // 15% chance of 503
};

const findItemById = (id: string): Item | undefined => {
  return items.find(item => item.id === id);
};

const searchItems = (query: string, limit: number = 20): Item[] => {
  const lowerQuery = query.toLowerCase();
  return items
    .filter(item => 
      item.title.toLowerCase().includes(lowerQuery) ||
      item.tags.some(tag => tag.toLowerCase().includes(lowerQuery)) ||
      item.category.toLowerCase().includes(lowerQuery)
    )
    .slice(0, limit);
};

const getRelatedItems = (itemId: string, count: number = 5): Item[] => {
  const item = findItemById(itemId);
  if (!item) return [];
  
  const related = item.related
    .map(id => findItemById(id))
    .filter((item): item is Item => item !== undefined)
    .slice(0, count);
    
  // If not enough related items, fill with random items from same category
  if (related.length < count) {
    const sameCategory = items
      .filter(i => i.category === item.category && i.id !== itemId && !related.some(r => r.id === i.id))
      .sort(() => seededRandom.next() - 0.5)
      .slice(0, count - related.length);
    related.push(...sameCategory);
  }
  
  return related;
};

// Routes
app.get('/api/health', async (req, res) => {
  await simulateLatency();
  
  if (shouldSimulate503()) {
    return res.status(503).json({ 
      error: 'Service temporarily unavailable', 
      retry_after: 2000 
    });
  }
  
  return res.json({ 
    status: 'ok', 
    timestamp: Date.now(),
    seed: STUDENT_SEED,
    items_count: items.length
  });
});

app.get('/api/search', async (req, res) => {
  await simulateLatency();
  
  if (shouldSimulate503()) {
    return res.status(503).json({ 
      error: 'Search service overloaded', 
      retry_after: 1500 
    });
  }
  
  const { q, limit } = req.query;
  
  if (!q || typeof q !== 'string') {
    return res.status(400).json({ error: 'Query parameter "q" is required' });
  }
  
  const limitNum = limit ? parseInt(limit as string, 10) : 20;
  if (isNaN(limitNum) || limitNum < 1 || limitNum > 100) {
    return res.status(400).json({ error: 'Limit must be between 1 and 100' });
  }
  
  const results = searchItems(q, limitNum);
  
  return res.json({
    query: q,
    total: results.length,
    results: results
  });
});

app.get('/api/item/:id', async (req, res) => {
  await simulateLatency();
  
  if (shouldSimulate503()) {
    return res.status(503).json({ 
      error: 'Item service unavailable', 
      retry_after: 1000 
    });
  }
  
  const { id } = req.params;
  const item = findItemById(id);
  
  if (!item) {
    return res.status(404).json({ error: 'Item not found' });
  }
  
  return res.json(item);
});

app.get('/api/randomRelated/:id', async (req, res) => {
  await simulateLatency();
  
  if (shouldSimulate503()) {
    return res.status(503).json({ 
      error: 'Related items service down', 
      retry_after: 3000 
    });
  }
  
  const { id } = req.params;
  const { count } = req.query;
  
  const item = findItemById(id);
  if (!item) {
    return res.status(404).json({ error: 'Base item not found' });
  }
  
  const countNum = count ? parseInt(count as string, 10) : 5;
  if (isNaN(countNum) || countNum < 1 || countNum > 20) {
    return res.status(400).json({ error: 'Count must be between 1 and 20' });
  }
  
  const related = getRelatedItems(id, countNum);
  
  return res.json({
    base_item: item.title,
    count: related.length,
    related: related
  });
});

// Catch-all for SPA routing
app.get('*', (req, res) => {
  res.sendFile(join(process.cwd(), 'public', 'index.html'));
});

// Error handling
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('Server error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Async Gym Server running on http://localhost:${PORT}`);
  console.log(`📊 Student seed: ${STUDENT_SEED}`);
  console.log(`📁 Dataset: ${items.length} items loaded`);
  console.log(`⚡ Simulated latency: 200-800ms`);
  console.log(`🎲 Random 503 errors: ~15% chance`);
});