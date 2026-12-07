create database if not exists app_aprendizaje;
use app_aprendizaje;
create table if not exists usuarios(
id int auto_increment primary key, 
nombre varchar(100) not null,
email varchar(100) not null unique,
password varchar(255) not null,
fecha_registro timestamp default current_timestamp
);

use app_aprendizaje;

create table if not exists lecciones(
id int auto_increment primary key,
materia varchar(100) not null,
nivel varchar(100) not null,
numero_leccion int not null,
titulo varchar(150) not null,
analogia text not null,
explicacion text not null,
comando_clave varchar(255) not null,
tipo_reto varchar(50) not null,
instruccion_reto text not null,
pista varchar(255),
respuesta_esperada varchar(255) not null
);

create table if not exists progreso_usuario(
id int auto_increment primary key,
usuario_id int not null,
leccion_id int not null,
completado boolean default true,
fecha_completado timestamp default current_timestamp,
foreign key (usuario_id) references usuario(id) on delete cascade,
foreign key (leccion_id) references lecciones(id) on delete cascade,
unique key unique_usuario_leccion (usuario_id,leccion_id)
);


