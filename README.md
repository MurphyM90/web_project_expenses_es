# Proyecto 7: Aplicación de Control de Gastos (TripleTen)

Aplicación web interactiva desarrollada con JavaScript puro (Vanilla JS) que permite administrar un presupuesto personal, registrar movimientos financieros por categoría y calcular métricas en tiempo real con persistencia en el navegador.

## Demostración en vivo
Puedes probar la aplicación directamente aquí: https://murphym90.github.io/web_project_expenses_es/

## Descripción técnica y funcionalidades

### 1. Gestión de datos y almacenamiento
- **Estructura de datos:** Los registros se almacenan en un arreglo bidimensional (`expenseEntries`) donde cada elemento contiene el par `[categoría, importe]`.
- **Persistencia local:** Integración con `localStorage` para conservar tanto el presupuesto asignado como el historial de gastos al recargar la página, además de una función de reinicio para restaurar los valores predeterminados.

### 2. Lógica de cálculos financieros (`calculations.js`)
- **Cálculo de totales y promedios:** Iteración sobre el arreglo de gastos mediante ciclos `for...of` para sumar el gasto acumulado y obtener el promedio por movimiento, validando arreglos vacíos para evitar errores de división (`NaN`).
- **Control de saldo e indicadores visuales:** Cálculo dinámico de la diferencia entre presupuesto y gastos (`calculateBalance`), acompañado de un sistema de alertas por color (`updateBalanceColor`) que cambia el estado visual a verde (saldo saludable), naranja (saldo menor al 25% del presupuesto) o rojo (déficit).
- **Análisis por categorías:** Filtrado y suma individual por rubro (`Comida`, `Comer fuera`, `Transporte`, `Hogar` y `Suscripciones`), además de la extracción de categorías únicas mediante `Set` y `.map()` para identificar automáticamente la categoría con mayor impacto económico (`calculateLargestCategory`).

### 3. Interfaz y manipulación del DOM (`handle-html.js` e `index.js`)
- **Renderizado dinámico:** Uso de etiquetas `<template>` en HTML para clonar e insertar nuevos elementos en la lista de gastos sin recargar la interfaz.
- **Ventana modal interactiva:** Formulario emergente con validación de entradas para agregar nuevos gastos y actualizar todas las estadísticas de forma simultánea.

## Tecnologías y metodologías aplicadas
- **HTML5:** Estructura semántica y uso de plantillas (`<template>`).
- **CSS3:** Diseño responsivo organizado bajo la metodología **BEM** (Bloque, Elemento, Modificador).
- **JavaScript (ES6+):** Funciones flecha (*arrow functions*), métodos de arreglos (`.map()`, `.push()`), estructuras `Set`, operador *spread* (`...`), manipulación del DOM y API de `localStorage`.

