# Archivo de obra

El contenido del sitio se administra en `content/obras.json`.

Para incorporar una obra, copia el objeto de `plantilla-obra.json` dentro del arreglo `works`, completa únicamente la información autorizada por Ulises y cambia `published` a `true`. No es necesario editar páginas ni componentes. El slug debe ser único y contener solo letras minúsculas, números y guiones. Las fechas no conocidas se omiten.

Los campos `role`, `challenge`, `decision` y `result` se publican tal como se escriban. Si están vacíos no se muestran. No agregar texto a la ficha de Torre Avalon sin el texto exacto autorizado.

Las fotos aparecen cuando tienen `approved: true`. El logotipo del cliente se muestra únicamente si está disponible. Ejemplo de fotografía:

```json
{"src":"/media/obra/01.jpg","alt":"Descripción concreta","caption":"Obra · Cliente · Ciudad · Año · Qué se ve","approved":true}
```

Usar exclusivamente copias sin EXIF, XMP ni GPS, con marca de agua antes de reducir la resolución, máximo 1600 px. Revisar rostros y rótulos. Mantener los originales fuera del directorio público. Los logotipos de clientes se colocan sin alterar en `/media/clientes/`.

La lista inicial contiene solo las denominaciones autorizadas. No se han inventado textos técnicos, fechas, fotografías atribuidas ni credenciales. IDEI se presenta únicamente como empleador anterior. GLASMOR no se incluye en esta entrega por indicación del usuario.

Para el formulario: FormSubmit requiere la activación que llega a `ug.puconsulting@gmail.com`; el titular debe abrir su correo y completar esa verificación. El formulario conserva su destino y CAPTCHA estándar. No se ha enviado una consulta de prueba.

Las rutas antiguas redirigen a la nueva estructura. El middleware devuelve 410 para las antiguas fotografías; el optimizador de Next solo admite el logo de PU y `/media/`. Los archivos originales no se han borrado del repositorio. Antes de desplegar se recomienda retirarlos del paquete público y purgar las copias anteriores de la plataforma de hosting.

Asignación vigente indicada por el usuario: proyecto-a = Obra Civil; proyecto-b = Torre Avalon (Dosax); proyecto-c = Restauración; proyecto-d = Desarrollo de proyectos; proyecto-e = MEP. No asignar otros clientes hasta recibir la identificación del archivo. Las tomas con rostros o rótulos visibles se omiten de esta selección.
