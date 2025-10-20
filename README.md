# Proyecto de Automatización con Playwright

Este proyecto contiene pruebas automatizadas usando [Playwright](https://playwright.dev/), organizadas con el patrón Page Object Model (POM), helpers reutilizables, evidencia visual y métricas personalizadas.

---

## 🚀 Instalación

1. Clona el repositorio:

```bash
git clone https://github.com/tu-usuario/tu-repo.git
cd tu-repo

2. Instala las dependencias:
npm install

3. Instala los navegadores necesarios:
npx playwright install

4. Ejecución de todas las pruebas:
npx playwright test

5. Ejecución de una prueba específica:
npx playwright test tests/settings.spec.js

6. Para ver el reporte de resultados utilizar
npx playwright show-report

O si desea abrir las trazas
npx playwright show-trace test-results/trace.zip

Si un test falla, se repite nuevamente.
El email y usuario utilizado en las pruebas en algunos casos se genera dinámicamente. La aplicación almacena los datos por corto tiempo.
La configuración está hecha para que muestre en pantalla la ejecución de la prueba utilizando el parámetro del playwright.cofig.js    headless: false

ESTRUCTURA DEL PROYECTO
Carpeta / Archivo  --- Descripción
pages/ -- Clases POM para cada página (Login, Register, Header)
tests/ -- Archivos de prueba organizados por flujo
utils/ -- Helpers reutilizables
evidencias/ -- Capturas de pantalla por paso
test-results/ -- Resultados generados automáticamente por Playwright
playwright.config.js -- Configuración global del framework
package.json -- Scripts, dependencias y metadatos del proyecto

🧠 Requisitos
Node.js ≥ 18
Git
Navegadores instalados por Playwright (npx playwright install)
Editor recomendado: VS Code

