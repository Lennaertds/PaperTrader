// src/drizzle/schema.ts
import { relations } from 'drizzle-orm';
import { pgTable, serial, text, integer, timestamp, json, uniqueIndex, primaryKey, pgEnum, boolean } from 'drizzle-orm/pg-core';

// 1. USERS
export const roleEnum = pgEnum('role', ['user', 'admin']);

export const users = pgTable('users', {
    userId: serial('user_id').primaryKey(),
    firstName: text('first_name').notNull(),
    lastName: text('last_name').notNull(),
    email: text('email').notNull().unique(),
    passwordHash: text('password_hash').notNull(),
    roles: roleEnum('roles').array().notNull().default(['user']),
    avatarUrl: text('avatar_url'),
    createdAt: timestamp('created_at').defaultNow().notNull(),
}, (table) => ({
    emailIdx: uniqueIndex('idx_user_email_unique').on(table.email),
}));

export const usersRelations = relations(users, ({ many }) => ({
    bots: many(bots),
    portfolios: many(portfolios),
    watchlists: many(watchlists),
}));

// 2. BOTS
export const bots = pgTable('bots', {
    botId: serial('bot_id').primaryKey(),
    userId: integer('user_id').notNull().references(() => users.userId),
    name: text('name').notNull(),
    strategyType: text('strategy_type').notNull(),
    isActive: boolean('is_active').default(true).notNull(),
});

export const botsRelations = relations(bots, ({ one }) => ({
    user: one(users, { fields: [bots.userId], references: [users.userId] }),
    portfolio: one(portfolios, { fields: [bots.botId], references: [portfolios.botId] }),
}));

// 3. STOCKS
export const stocks = pgTable('stocks', {
    stockId: serial('stock_id').primaryKey(),
    ticker: text('ticker').notNull().unique(),
    name: text('name').notNull(),
    currentPrice: integer('current_price').notNull(),
    industry: text('industry'),
});

export const stocksRelations = relations(stocks, ({ many }) => ({
    watchlistStocks: many(watchlistStocks),
    transactions: many(transactions),
}));

// 4. PORTFOLIOS
export const portfolios = pgTable('portfolios', {
    portfolioId: serial('portfolio_id').primaryKey(),
    userId: integer('user_id').notNull().references(() => users.userId),
    botId: integer('bot_id').references(() => bots.botId), 
    name: text('name').notNull(),
    currentBalance: integer('current_balance').default(0).notNull(),
});

export const portfoliosRelations = relations(portfolios, ({ one, many }) => ({
    user: one(users, { fields: [portfolios.userId], references: [users.userId] }),
    bot: one(bots, { fields: [portfolios.botId], references: [bots.botId] }),
    transactions: many(transactions),
}));

// 5. TRANSACTIONS
export const transactions = pgTable('transactions', {
    transactionId: serial('transaction_id').primaryKey(),
    portfolioId: integer('portfolio_id').notNull().references(() => portfolios.portfolioId),
    stockId: integer('stock_id').notNull().references(() => stocks.stockId),
    type: text('type').notNull(),
    quantity: integer('quantity').notNull(),
    priceAtExecution: integer('price_at_execution').notNull(),
    executedAt: timestamp('executed_at').defaultNow().notNull(),
});

export const transactionsRelations = relations(transactions, ({ one }) => ({
    portfolio: one(portfolios, { fields: [transactions.portfolioId], references: [portfolios.portfolioId] }),
    stock: one(stocks, { fields: [transactions.stockId], references: [stocks.stockId] }),
}));

// 6. WATCHLISTS
export const watchlists = pgTable('watchlists', {
    watchlistId: serial('watchlist_id').primaryKey(),
    userId: integer('user_id').notNull().references(() => users.userId),
    name: text('name').notNull(),
    description: text('description'),
    createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const watchlistsRelations = relations(watchlists, ({ one, many }) => ({
    user: one(users, { fields: [watchlists.userId], references: [users.userId] }),
    watchlistStocks: many(watchlistStocks),
}));

// 7. WATCHLIST_STOCKS (Junction table)
export const watchlistStocks = pgTable('watchlist_stocks', {
    watchlistId: integer('watchlist_id')
        .notNull()
        .references(() => watchlists.watchlistId, { onDelete: 'cascade' }),
    stockId: integer('stock_id')
        .notNull()
        .references(() => stocks.stockId, { onDelete: 'cascade' }),
    addedAt: timestamp('added_at').defaultNow().notNull(),
}, (t) => ({
    pk: primaryKey({ columns: [t.watchlistId, t.stockId] }),
}));

export const watchlistStocksRelations = relations(watchlistStocks, ({ one }) => ({
    watchlist: one(watchlists, { fields: [watchlistStocks.watchlistId], references: [watchlists.watchlistId] }),
    stock: one(stocks, { fields: [watchlistStocks.stockId], references: [stocks.stockId] }),
}));