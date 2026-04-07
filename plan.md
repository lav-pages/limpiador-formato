# Plan: Limpiador de formato

## Objetivo
Recibir texto pegado desde web/PDF/correo y devolver texto limpio sin:
- Negritas/cursivas (marcas de estilo)
- Enlaces embebidos
- Etiquetas HTML

## Alcance MVP (una sola página)
- Área de pegado.
- Botón "Limpiar".
- Área de resultado.
- Botón copiar.

## Flujo de usuario (1 paso)
1. El usuario pega contenido.
2. Presiona "Limpiar" y obtiene texto plano.

## Requisitos funcionales
- Remover etiquetas HTML.
- Convertir enlaces a texto visible sin URL embebida.
- Colapsar espacios múltiples manteniendo párrafos.

## Requisitos no funcionales
- Comportamiento predecible y reversible (entrada no se modifica).
- Sin ejecución de HTML pegado.
- Seguridad básica contra contenido malicioso en pegado.

## Implementación sugerida
- Tratar entrada como texto, no como HTML ejecutable.
- Estrategia:
  - Si hay HTML: parsear con `DOMParser` y extraer `textContent`.
  - Normalizar:
    - reemplazar `\u00A0` por espacio normal
    - reducir espacios múltiples
    - normalizar saltos de línea excesivos

## Criterios de aceptación
- Un texto con etiquetas `<b>`, `<i>`, `<a>` sale limpio en texto plano.
- Se conserva legibilidad en párrafos.
- El botón copiar funciona sin errores.

## Tareas de ejecución
1. Construir UI de entrada/salida.
2. Implementar parser/limpieza.
3. Agregar normalización de espacios y saltos.
4. Integrar copiar.
5. Probar con HTML real copiado desde navegador.
