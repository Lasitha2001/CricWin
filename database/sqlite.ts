import * as SQLite from 'expo-sqlite';

let db: SQLite.SQLiteDatabase | null = null;

// Initialize database
export const initDatabase = async () => {
  try {
    db = await SQLite.openDatabaseAsync('cricwin.db');
    
    await createTables();
    console.log('Database initialized successfully');
  } catch (error) {
    console.error('Error initializing database:', error);
    throw error;
  }
};

// Create all tables
const createTables = async () => {
  if (!db) throw new Error('Database not initialized');

  try {
    // Users table
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE NOT NULL,
        email TEXT UNIQUE NOT NULL,
        password_hash TEXT,
        role TEXT DEFAULT 'user',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Wallet table
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS wallet (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        balance REAL DEFAULT 0.0,
        total_deposits REAL DEFAULT 0.0,
        total_withdrawals REAL DEFAULT 0.0,
        total_bets REAL DEFAULT 0.0,
        total_winnings REAL DEFAULT 0.0,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
      );
    `);

    // Transactions table
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS transactions (
        id TEXT PRIMARY KEY,
        user_id INTEGER NOT NULL,
        type TEXT NOT NULL,
        amount REAL NOT NULL,
        description TEXT,
        status TEXT DEFAULT 'completed',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
      );
    `);

    // Bets table
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS bets (
        id TEXT PRIMARY KEY,
        user_id INTEGER NOT NULL,
        match_id INTEGER NOT NULL,
        team TEXT NOT NULL,
        amount REAL NOT NULL,
        odds REAL NOT NULL,
        potential_win REAL NOT NULL,
        status TEXT DEFAULT 'pending',
        placed_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        settled_at DATETIME,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
      );
    `);

    // Favourites table
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS favourites (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        item_type TEXT NOT NULL,
        item_id INTEGER NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        UNIQUE(user_id, item_type, item_id),
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
      );
    `);

    // Matches table (cache)
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS matches (
        id INTEGER PRIMARY KEY,
        team1 TEXT NOT NULL,
        team2 TEXT NOT NULL,
        date TEXT NOT NULL,
        time TEXT NOT NULL,
        venue TEXT NOT NULL,
        status TEXT DEFAULT 'upcoming',
        odds_team1 REAL,
        odds_team2 REAL,
        odds_draw REAL,
        score_team1 INTEGER,
        score_team2 INTEGER,
        league TEXT,
        match_type TEXT,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Teams table (cache)
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS teams (
        id INTEGER PRIMARY KEY,
        name TEXT NOT NULL,
        ranking INTEGER,
        wins INTEGER DEFAULT 0,
        losses INTEGER DEFAULT 0,
        draws INTEGER DEFAULT 0,
        country TEXT,
        logo TEXT,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );
    `);

    console.log('All tables created successfully');
  } catch (error) {
    console.error('Error creating tables:', error);
    throw error;
  }
};

// Wallet operations
export const walletDB = {
  getBalance: async (userId: number) => {
    if (!db) throw new Error('Database not initialized');
    const result = await db.getFirstAsync(
      'SELECT * FROM wallet WHERE user_id = ?',
      [userId]
    );
    return result;
  },

  updateBalance: async (userId: number, amount: number) => {
    if (!db) throw new Error('Database not initialized');
    await db.runAsync(
      'UPDATE wallet SET balance = balance + ?, updated_at = CURRENT_TIMESTAMP WHERE user_id = ?',
      [amount, userId]
    );
  },

  createWallet: async (userId: number) => {
    if (!db) throw new Error('Database not initialized');
    await db.runAsync(
      'INSERT OR IGNORE INTO wallet (user_id, balance) VALUES (?, 0.0)',
      [userId]
    );
  },
};

// Transactions operations
export const transactionsDB = {
  add: async (transaction: {
    id: string;
    userId: number;
    type: string;
    amount: number;
    description: string;
    status: string;
  }) => {
    if (!db) throw new Error('Database not initialized');
    await db.runAsync(
      'INSERT INTO transactions (id, user_id, type, amount, description, status) VALUES (?, ?, ?, ?, ?, ?)',
      [transaction.id, transaction.userId, transaction.type, transaction.amount, transaction.description, transaction.status]
    );
  },

  getAll: async (userId: number) => {
    if (!db) throw new Error('Database not initialized');
    const result = await db.getAllAsync(
      'SELECT * FROM transactions WHERE user_id = ? ORDER BY created_at DESC',
      [userId]
    );
    return result;
  },
};

// Bets operations
export const betsDB = {
  add: async (bet: {
    id: string;
    userId: number;
    matchId: number;
    team: string;
    amount: number;
    odds: number;
    potentialWin: number;
  }) => {
    if (!db) throw new Error('Database not initialized');
    await db.runAsync(
      'INSERT INTO bets (id, user_id, match_id, team, amount, odds, potential_win) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [bet.id, bet.userId, bet.matchId, bet.team, bet.amount, bet.odds, bet.potentialWin]
    );
  },

  getAll: async (userId: number) => {
    if (!db) throw new Error('Database not initialized');
    const result = await db.getAllAsync(
      'SELECT * FROM bets WHERE user_id = ? ORDER BY placed_at DESC',
      [userId]
    );
    return result;
  },

  updateStatus: async (betId: string, status: string) => {
    if (!db) throw new Error('Database not initialized');
    await db.runAsync(
      'UPDATE bets SET status = ?, settled_at = CURRENT_TIMESTAMP WHERE id = ?',
      [status, betId]
    );
  },
};

// Favourites operations
export const favouritesDB = {
  add: async (userId: number, itemType: string, itemId: number) => {
    if (!db) throw new Error('Database not initialized');
    await db.runAsync(
      'INSERT OR IGNORE INTO favourites (user_id, item_type, item_id) VALUES (?, ?, ?)',
      [userId, itemType, itemId]
    );
  },

  remove: async (userId: number, itemType: string, itemId: number) => {
    if (!db) throw new Error('Database not initialized');
    await db.runAsync(
      'DELETE FROM favourites WHERE user_id = ? AND item_type = ? AND item_id = ?',
      [userId, itemType, itemId]
    );
  },

  getAll: async (userId: number, itemType?: string) => {
    if (!db) throw new Error('Database not initialized');
    const query = itemType
      ? 'SELECT * FROM favourites WHERE user_id = ? AND item_type = ?'
      : 'SELECT * FROM favourites WHERE user_id = ?';
    const params = itemType ? [userId, itemType] : [userId];
    const result = await db.getAllAsync(query, params);
    return result;
  },
};

export default {
  initDatabase,
  walletDB,
  transactionsDB,
  betsDB,
  favouritesDB,
};
