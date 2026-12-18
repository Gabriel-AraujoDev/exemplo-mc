CREATE TABLE IF NOT EXISTS products (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('vip', 'kit', 'gemas')),
  price NUMERIC(12,2) NOT NULL CONSTRAINT products_price_nonnegative CHECK (price >= 0),
  perks TEXT[] NOT NULL DEFAULT '{}',
  tier TEXT,
  highlight BOOLEAN NOT NULL DEFAULT FALSE
);

CREATE TABLE IF NOT EXISTS faq_items (
  id SERIAL PRIMARY KEY,
  question TEXT NOT NULL UNIQUE,
  answer TEXT NOT NULL,
  position INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS posts (
  id SERIAL PRIMARY KEY,
  tag TEXT NOT NULL,
  title TEXT NOT NULL UNIQUE,
  description TEXT NOT NULL,
  date_label TEXT NOT NULL,
  image TEXT NOT NULL,
  position INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS rule_categories (
  id SERIAL PRIMARY KEY,
  category TEXT NOT NULL UNIQUE,
  position INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS rules (
  id SERIAL PRIMARY KEY,
  category_id INTEGER NOT NULL REFERENCES rule_categories(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  position INTEGER NOT NULL DEFAULT 0,
  UNIQUE (category_id, content)
);

CREATE TABLE IF NOT EXISTS team_members (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  role TEXT NOT NULL,
  description TEXT NOT NULL,
  avatar TEXT NOT NULL,
  position INTEGER NOT NULL DEFAULT 0
);
