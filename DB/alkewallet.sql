#CREAMOS LA BASE DE DATOS
CREATE DATABASE IF NOT EXISTS AlkaWallet;

#SELECCIONAMOS LA BASE DE DATOS
USE AlkaWallet;

#CREAMOS PRIMERO LA TABLA MONEDA, YA QUE ESTA ES INDEPENDIENTE. NOS SERVIRA COMO TABLA PADRE
CREATE TABLE moneda (
    currency_id INT AUTO_INCREMENT,
    currency_name VARCHAR(50) NOT NULL,
    currency_symbol VARCHAR(10) NOT NULL,
	#AQUI DEFINIMOS LA PK DE LA TABLA
    PRIMARY KEY (currency_id)
);

#CREAMOS LUEGO LA TABLA USUARIO
CREATE TABLE usuario (
    user_id INT AUTO_INCREMENT,
    nombre VARCHAR(100) NOT NULL,
    correo VARCHAR(100) NOT NULL,
    contrasena VARCHAR(100) NOT NULL,
    saldo DECIMAL(12,2) NOT NULL DEFAULT 0.00,
    currency_id INT NOT NULL,
	#DEFINIMOS LA PK DE LA TABLA
    PRIMARY KEY (user_id),
	#AGREGAMOS ESTOS CONSTRAINT PARA ENTRELAZAR RELACIONES ENTRE LAS TABLAS. NOS DICE QUE EL USUARIO DEBE TENER UN TIPO DE MONEDA EXISTENTE.
    CONSTRAINT fk_usuario_moneda
        FOREIGN KEY (currency_id)
        REFERENCES moneda(currency_id)
);

#CREAMOS LA TABLA DE TRANSACCION
CREATE TABLE transaccion (
    transaction_id INT AUTO_INCREMENT,
    sender_user_id INT NOT NULL,
    receiver_user_id INT NOT NULL,
    currency_id INT NOT NULL,
    importe DECIMAL(12,2) NOT NULL,
    transaction_date DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
	#DEFINIMOS LA PK DE LA TABLA
    PRIMARY KEY (transaction_id),
	#DEFINIMOS EL PRIMER CONTRAINT.  EL USUARIO QUE ENVÍA DINERO PRIMERO DEBE ESTAR CREADO EN LA TABLA "usuario"
    CONSTRAINT fk_transaccion_emisor
        FOREIGN KEY (sender_user_id)
        REFERENCES usuario(user_id),
	#DEFINIMOS EL SEGUNDO CONSTRAINT. EL USUARIO QUE RECIBE EL DINERO DEBE ESTAR CREADO EN LA TABLA "usuario"
    CONSTRAINT fk_transaccion_receptor
        FOREIGN KEY (receiver_user_id)
        REFERENCES usuario(user_id),
	#DEFINIMOS EL TERCER CONSTRAINT. EL USUARIO DEBE TENER UNA MONEDA CREADA EN LA TABLA "moneda"
    CONSTRAINT fk_transaccion_moneda
        FOREIGN KEY (currency_id)
        REFERENCES moneda(currency_id)
);

#CREAMOS INDICES PARA MEJORAR LAS BUSQUEDAS
CREATE INDEX idx_transaccion_emisor ON transaccion (sender_user_id); 
CREATE INDEX idx_transaccion_receptor ON transaccion(receiver_user_id);
CREATE INDEX idx_transaccion_fecha ON transaccion(transaction_date);


#INSERTAMOS NOMBRE DE MONEDAS Y SUS SIMBOLOS DE MONEDAS EN monedas
INSERT INTO moneda (Currency_name, currency_symbol)
VALUES
('Peso Chileno', 'CLP'),
('Dolar Estadounidense', 'USD'),
('Euro', 'EUR');

#INSERTAMOS LOS USUARIOS EN usuario
INSERT INTO usuario (nombre, correo, contrasena, saldo, currency_id)
VALUES
('Fernando Báez', 'fernando@alkewallet.cl', '123456', 150000.00, 1),
('Camila Torres', 'camila@alkewallet.cl', '123456', 90000.00, 1),
('Diego Morales', 'diego@alkewallet.cl', '123456', 250.00, 2),
('Valentina Rojas', 'valentina@alkewallet.cl', '123456', 300.00, 3);

#CREAMOS TRANSACCIONES EN transaccion
INSERT INTO transaccion (sender_user_id, receiver_user_id, currency_id, importe)
VALUES
(1, 2, 1, 25000.00),
(2, 1, 1, 10000.00),
(3, 4, 2, 50.00),
(4, 3, 3, 75.00),
(1, 2, 1, 5000.00);

#COMPROBAMOS QUE TODO SE HAYA CREADO BIEN
#ESTO SE DEBE HACER UNO POR UNO, PERO DEJO LOS 3 EJEMPLOS. 
DESCRIBE moneda;
DESCRIBE usuario;
DESCRIBE transaccion;

SELECT * FROM moneda;
SELECT * FROM usuario;
SELECT * FROM transaccion;

#CONSULTAS
#SE UTILIZARON LOS ALIAS DE LAS TABLAS PARA HACER MAS LEGIBLE EL CODIGO.
#EL INNER JOIN SIRVE PARA UNIR 2 TABLASA LAS CUALES SE LE HARA LA QUERY
#COMENZAMOS CON LA MONEDA POR USUARIO ESPECIFICO
SELECT
	u.nombre,
    m.currency_name,
    m.currency_symbol
FROM usuario u
INNER JOIN moneda m
ON u.currency_id= m.currency_id
WHERE u.user_id=1;

#MOSTRAR TODAS LAS TRANSACCIONES
SELECT *
FROM transaccion;

#MOSTRAR TODAS LAS TRANSACCIONES POR USUARIO ESPECIFICO
SELECT
	t.transaction_id,
    u.nombre,
    t.importe,
    t.transaction_date
FROM transaccion t
INNER JOIN usuario u
ON t.sender_user_id = u.user_id
WHERE u.user_id=1;

#MODIFICAR EL USUARIO
UPDATE usuario
SET correo='fernando.baez@alkewallet.cl'
WHERE user_id=1;

#COMRPOBAMOS EL CAMBIO EN usuario
SELECT *
FROM usuario
WHERE user_id=1;

#ELIMIAR TRANSACCION
DELETE FROM transaccion
WHERE transaction_id=3;

#COMPROBAMOS LA ELIMINACION DE TRANSACCION
SELECT*
FROM transaccion;

#QUERY DE SALDO ESPECIFICO EN usuario
SELECT *
FROM usuario
WHERE saldo >20000;

#Ordenar usuario por saldo
SELECT *
FROM usuario
ORDER BY saldo ASC;

#TOTAL DE DINERO ENVIADO POR USUARIO UTILIZANDO INNER JOIN
SELECT
	u.nombre,
		SUM(t.importe) AS total_enviado
    FROM usuario u
    INNER JOIN transaccion t
    ON u.user_id = t.sender_user_id
    GROUP BY u.nombre;
    
#VER QUIEN LE ENVIO DINERO A QUIEN UTILIZANDO 2 INNER JOIN
#UTILIZAMOS 2 INNER JOIN YA QUE transaccion TIENE 2 FK QUE APUNTAN A usuario, sender_user_id y receiver_user_id
SELECT
    t.transaction_id,
    emisor.nombre AS Emisor,
    receptor.nombre AS Receptor,
    t.importe,
    t.transaction_date
FROM transaccion t
INNER JOIN usuario emisor
ON t.sender_user_id = emisor.user_id
INNER JOIN usuario receptor
ON t.receiver_user_id = receptor.user_id;

#COMMIT EN UNA TRANSACCION
START TRANSACTION;

UPDATE usuario
SET saldo = saldo -25000
WHERE user_id=1;
 
UPDATE usuario
SET saldo= saldo + 203000
WHERE user_id=2;
COMMIT;

#ROLLBACK
START TRANSACTION;
UPDATE usuario
SET saldo = saldo-90000
WHERE user_id=1;
#AQUÍ EL CLIENTE TE DIJO Q HUBO UN ERROR. POR LO ANTERIOr, SE APLICA ROLLBACK

ROLLBACK;

#ERROR DE INTEGRIDAD REFERENCIAL
#CREANDO UNA RELACION CON UN REGISTRO QUE NO EXISTE
INSERT INTO transaccion
(send_user_id, receiver_user_id, currency_id, importe)
VALUES
(99,3,1, 1000)
#El sender_user_id 99 no existe. Por esto arrojará error.	





