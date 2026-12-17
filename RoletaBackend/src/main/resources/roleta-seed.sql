INSERT INTO roles (name)
SELECT 'ROLE_USER' FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM roles WHERE name = 'ROLE_USER');

-- A restored word list takes precedence over the starter words.
INSERT INTO keyword (answer, hint)
SELECT starter.answer, starter.hint
FROM (
    SELECT 'VULCÃO' AS answer, 'Pode entrar em erupção e expelir lava' AS hint
    UNION ALL SELECT 'MAÇÃ', 'Fruta que a bruxa oferece à Branca de Neve'
    UNION ALL SELECT 'CORAÇÃO', 'Órgão que bombeia o sangue'
    UNION ALL SELECT 'CAFÉ', 'Bebida preparada com grãos torrados'
    UNION ALL SELECT 'PÃO', 'Pode ser francês, de forma ou de queijo'
    UNION ALL SELECT 'GIRASSOL', 'Flor amarela que acompanha o movimento do sol'
    UNION ALL SELECT 'RELÓGIO', 'Marca as horas'
    UNION ALL SELECT 'TROVÃO', 'Som que acompanha um raio'
    UNION ALL SELECT 'BICICLETA', 'Veículo de duas rodas movido a pedal'
    UNION ALL SELECT 'PIPOCA', 'Milho que estoura na panela'
) AS starter
WHERE NOT EXISTS (SELECT 1 FROM keyword);
