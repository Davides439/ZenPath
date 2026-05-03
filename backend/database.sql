CREATE TABLE usuarios (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    contrasena VARCHAR(255) NOT NULL,
    nombre VARCHAR(100) NOT NULL,
    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE meditaciones (
    id SERIAL PRIMARY KEY,
    titulo VARCHAR(255) NOT NULL,
    descripcion TEXT,
    duracion INTEGER NOT NULL, -- en segundos
    categoria VARCHAR(100),
    archivo_url VARCHAR(255),
    imagen_url VARCHAR(255)
);

CREATE TABLE sesiones (
    id SERIAL PRIMARY KEY,
    usuario_id INTEGER REFERENCES usuarios(id) ON DELETE CASCADE,
    meditacion_id INTEGER REFERENCES meditaciones(id) ON DELETE CASCADE,
    fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    duracion_segundos INTEGER NOT NULL
);

-- Datos de ejemplo
INSERT INTO meditaciones (titulo, descripcion, duracion, categoria, archivo_url, imagen_url) VALUES
('Respiración Profunda', 'Una meditación para calmar la ansiedad.', 300, 'Relajación', 'https://ejemplo.com/audio1.mp3', 'https://ejemplo.com/img1.jpg'),
('Escaneo Corporal', 'Relaja cada parte de tu cuerpo.', 600, 'Sueño', 'https://ejemplo.com/audio2.mp3', 'https://ejemplo.com/img2.jpg');
