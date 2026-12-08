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

use app_aprendizaje;

alter table lecciones
modify column analogia TEXT null,
modify column comando_clave varchar(255) null,
modify column tipo_reto varchar(50) null,
modify column instruccion_reto text null,
modify column respuesta_esperada varchar(255) null,
add column video_url varchar(255) null after explicacion;

describe lecciones;

insert into lecciones(
materia, 
nivel, 
numero_leccion, 
titulo, analogia, 
explicacion, 
video_url, 
comando_clave, 
tipo_reto, 
instruccion_reto,
pista,
respuesta_esperada)values(
'Git y GitHub',
'Nivel 1: Fundamentos locales',
1,
'¿Qué es el control de versiones?',
'Imagina que escribes tu tesis y terminas con archivos llamados tesis_final.docx, tesis_final_ahora_si.docx y tesis_revisada_final.docx. Un control de versiones es como una máquina del tiempo dentro de una sola carpeta: toma "fotografías" de tus avances para volver atrás si algo falla, sin duplicar archivos.',
'Un sistema de control de versiones (como Git) registra cada modificación realizada en los archivos de un proyecto a lo largo del tiempo. Permite saber qué cambió, cuándo se hizo y recuperar versiones anteriores de forma segura antes de conectar tu trabajo con plataformas en la nube como GitHub.',
null,
null,
null,
null,
null,
null
);

select id, numero_leccion, titulo from lecciones;
