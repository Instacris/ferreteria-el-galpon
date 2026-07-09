# EL GALPÓN — Ferretería & Maquinaria 🔩

Tienda de demostración con **carro de compras funcional** y **precios mayoristas
automáticos por volumen**. Construida en HTML + CSS + JavaScript puro:
**cero dependencias, cero build, funciona offline**.

## Cómo abrirla

Doble clic a `index.html` — listo. (Opcional: cualquier servidor estático,
por ejemplo `npx http-server`.)

## Análisis de surtido (192 productos)

Basado en el mix típico de una ferretería grande del mercado chileno
(Sodimac Constructor / Construmart / ferreteras de barrio):

| Categoría | Productos | Marcas destacadas |
|---|---|---|
| Herramientas eléctricas | 30 | Bosch, Makita, DeWalt, Einhell, Total, Ingco, Gladiator |
| Herramientas manuales | 27 | Stanley, Bahco, Irwin, Klein Tools, Truper |
| Medición y trazado | 12 | Stanley, Bosch, Bahco, Total |
| Discos y abrasivos | 22 | Norton, Klingspor, Bosch, 3M, Irwin |
| Fijaciones y adhesivos | 15 | Mamut, Fischer, Inchalam, Sika, Agorex, Poxipol |
| Electricidad | 16 | Osram, 3M, Klein Tools, Schuko, Bticino |
| Gasfitería | 12 | Vinilit, FAS, Nibsa, Sika, Duratec |
| Pinturas y acabados | 14 | Tricolor, Ceresita, Sipa, Truper, 3M |
| Jardín y exterior | 14 | Gardena, Bahco, Tramontina, Truper, Einhell |
| Máquinas y equipos | 17 | Kärcher, Total, Gladiator, Indura, Kushiro, Scala |
| Seguridad industrial | 13 | 3M, Bata Industrials, Salomon, Kupfer, Wurko |

**Estrategia de marcas:** 3 niveles de precio por categoría — premium
(Bosch/Makita/DeWalt/Kärcher), tradición (Stanley/Bahco/Norton/3M) y
valor (Total/Ingco/Einhell/Uyustools) — igual que una ferretería real.

## Canal mayorista

**41 productos** tienen precio escalonado (`may: [cantidadMínima, $unitario]`).
El descuento se aplica **automáticamente en el carro** al llegar a la cantidad.
Ejemplo emblema: disco de corte 4½" ("galleta") Norton **$1.290 → $890 c/u
desde 20 unidades**. El carro avisa cuánto falta para activar el precio
("Lleva 12 más y baja a $890 c/u") y muestra el ahorro total.

## Características

- Carro lateral con persistencia (`localStorage`), steppers, envío gratis
  sobre $60.000 con barra de progreso, y desglose de ahorro mayorista.
- Checkout con validación, despacho/retiro y timbre de confirmación.
- Búsqueda con sugerencias en vivo, filtros por categoría/marca/mayorista,
  5 criterios de orden, favoritos y carga progresiva (24 en 24).
- Vista rápida con tabla de precios por tramo y specs.
- Ofertas de la semana con cuenta regresiva real (domingo 23:59).
- Cotización mayorista para empresas y newsletter (simulados).
- 84 iconos SVG line-art propios (sin imágenes externas), animaciones de
  entrada con IntersectionObserver, marquesina de marcas, tema rústico
  kraft/tinta/ámbar con textura de papel generada en SVG.
- Accesible: navegación por teclado, `aria-labels`, `prefers-reduced-motion`.

## Estructura

```
index.html        Estructura y secciones
css/styles.css    Sistema de diseño rústico completo
js/icons.js       Iconoteca SVG (84 iconos)
js/products.js    Catálogo maestro (192 productos, 11 categorías)
js/app.js         Carro, filtros, búsqueda, checkout, animaciones
```

> Sitio de demostración: los precios, marcas y datos de contacto son
> referenciales; no se procesa ningún pago real.
