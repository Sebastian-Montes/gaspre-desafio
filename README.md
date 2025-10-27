# Prueba Técnica – Backend Developer

## Contexto

Este proyecto corresponde a una **prueba técnica de backend**.  
El objetivo es desarrollar parte de la lógica de negocio de una API que gestiona **estructuras jerárquicas** (como organizaciones, carpetas o categorías).  

Cada categoría puede tener **subcategorías anidadas** a cualquier nivel de profundidad (n niveles).

---

## Descripción del desafío

La empresa proporciona una estructura de categorías en formato JSON, por ejemplo:

```json
{
  "id": 1,
  "name": "Electrónica",
  "subcategories": [
    {
      "id": 2,
      "name": "Computadoras",
      "subcategories": [
        { "id": 5, "name": "Laptops", "subcategories": [] },
        { "id": 6, "name": "Desktops", "subcategories": [] }
      ]
    },
    { "id": 3, "name": "Celulares", "subcategories": [] },
    { "id": 4, "name": "Accesorios", "subcategories": [] }
  ]
}
```

El reto consiste en implementar dos funciones principales:

---

### 🔹 **Parte 1 – Obtener todas las rutas completas de las categorías**

Implementar una función que devuelva una lista con los **nombres completos** de todas las categorías en formato de **ruta** (concatenando jerárquicamente cada nivel).

**Ejemplo:**

```js
funcion(structure)
```

**Salida esperada:**

```js
[
  "Electrónica/Computadoras/Laptops",
  "Electrónica/Computadoras/Desktops",
  "Electrónica/Celulares",
  "Electrónica/Accesorios"
]
```

---

### 🔹 **Parte 2 – Buscar una categoría por su ID**

Implementar una función que devuelva el **objeto completo de la categoría** correspondiente al `id` indicado, sin importar el nivel de profundidad.

**Ejemplo:**

```js
funcion(structure, 6)
```

**Salida esperada:**

```js
{
  "id": 6,
  "name": "Desktops",
  "subcategories": []
}
```

---

## Instrucciones de instalación y ejecución

1. **Requisitos previos**

   Asegúrate de tener instalado:

   ```
   Node.js ≥ 18
   ```

2. **Clonar el repositorio**

   ```bash
   git clone https://github.com/Sebastian-Montes/gaspre-desafio.git
   cd gaspre-desafio
   ```

3. **Probar diferentes estructuras**

   - El archivo `test.json` contiene la estructura base de categorías anidadas.  
   - Puedes **modificar libremente** su contenido para probar distintos escenarios o profundidades.  
   - El programa leerá automáticamente la estructura desde este archivo.

4. **Ejecutar el script principal**

   ```bash
   node index.js
   ```

   El script imprimirá en consola los resultados de las dos funciones:
   - Todas las rutas completas de categorías.
   - La búsqueda de una categoría por su `id`.

---

## Estructura del proyecto

```
📂 gaspre-desafio
 ├── index.js          # Código principal del desafío
 ├── test.json         # Archivo con la estructura jerárquica de prueba
 ├── README.md         # Documentación del proyecto
```
