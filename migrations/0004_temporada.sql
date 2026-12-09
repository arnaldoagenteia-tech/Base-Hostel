INSERT OR IGNORE INTO categorias (nome, slug, ordem) VALUES ('Temporada', 'temporada', 7);
ALTER TABLE itens ADD COLUMN evento_anual INTEGER NOT NULL DEFAULT 0;
