use app_aprendizaje;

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
