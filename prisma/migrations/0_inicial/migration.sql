-- Tablas que ya existían antes de usar Prisma (las creaba scripts/setup-db.mjs).
-- En la base real, "npm run db:produccion" solo crea lo que falte y la marca como aplicada.

CREATE TABLE IF NOT EXISTS admin_user (
  id SERIAL PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS tasks (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  kind TEXT NOT NULL CHECK (kind IN ('tarea', 'no_hacer')),
  priority TEXT CHECK (priority IN ('alta', 'media', 'baja')),
  due_date DATE,
  done BOOLEAN NOT NULL DEFAULT false,
  project TEXT CONSTRAINT tasks_project_check CHECK (project IN ('servicios', 'mentemprende', 'marca_personal')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS finance_entries (
  id SERIAL PRIMARY KEY,
  date DATE NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('ingreso', 'gasto')),
  amount NUMERIC(12,2) NOT NULL,
  concept TEXT NOT NULL,
  payment_method TEXT,
  status TEXT NOT NULL CHECK (status IN ('cobrado', 'pendiente')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS login_attempts (
  id SERIAL PRIMARY KEY,
  ip TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS bank_balance (
  id INT PRIMARY KEY DEFAULT 1,
  amount NUMERIC(12,2) NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT bank_balance_single_row CHECK (id = 1)
);

INSERT INTO bank_balance (id, amount) VALUES (1, 0) ON CONFLICT (id) DO NOTHING;
