CREATE TABLE IF NOT EXISTS suscriptores (
  id_suscriptor INTEGER PRIMARY KEY AUTOINCREMENT,
  id_gama INTEGER NOT NULL CHECK (id_gama BETWEEN 1 AND 4),
  preferencia_perfiles TEXT NOT NULL,
  objetivo TEXT NOT NULL,
  nombre TEXT NOT NULL,
  apellidos TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  telefono TEXT NOT NULL,
  direccion TEXT NOT NULL,
  cp TEXT NOT NULL,
  id_punto_b2b2c INTEGER,
  es_vip INTEGER NOT NULL DEFAULT 0,
  tipo_entrega TEXT NOT NULL,
  creado_en TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_suscriptores_creado ON suscriptores(creado_en);
