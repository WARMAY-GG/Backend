# WARMAY Backend

Este es el backend para WARMAY, un protocolo descentralizado de salud materna en Bolivia. Actúa como un proxy seguro y un orquestador ligero entre el frontend (React), la validación biométrica de World ID, servicios externos (Twilio, Anthropic) y el flujo de trabajo principal en la red descentralizada de Chainlink CRE.

## Stack Tecnológico

*   **Runtime:** Bun (o Node.js >= 20)
*   **Framework:** Express.js ^5.2.1
*   **Lenguaje:** TypeScript (con tipado estricto)
*   **Dependencias Clave:** `@worldcoin/idkit`, `cors`, `dotenv`, `twilio` (mock), `@anthropic-ai/sdk` (mock), `zod`.

## Estructura de Carpetas

```
backend/
├── src/
│   ├── config/          # Variables de entorno y configuración
│   ├── controllers/     # Lógica de respuesta de los endpoints
│   ├── routes/          # Definición de rutas Express
│   ├── services/        # Lógica de negocio (Firmas, Mocks de IA/SMS)
│   ├── types/           # Interfaces TypeScript (actualmente no implementado, pero disponible)
│   ├── middleware/      # Middleware global de errores
│   └── index.ts         # Punto de entrada de la aplicación
├── .env.example         # Ejemplo de variables de entorno
├── package.json         # Dependencias y scripts del proyecto
└── tsconfig.json        # Configuración de TypeScript
```

## Configuración del Entorno

1.  **Clonar el repositorio:**
    ```bash
    git clone <URL_DEL_REPOSITORIO>
    cd warmay-backend
    ```

2.  **Instalar dependencias:**
    ```bash
    npm install
    # o si usas Bun
    bun install
    ```

3.  **Configurar variables de entorno:**
    Copia el archivo `.env.example` a `.env` y rellena las variables necesarias. Algunas variables son opcionales para los mocks.
    ```bash
    cp .env.example .env
    ```
    Asegúrate de configurar:
    *   `WORLD_APP_ID`
    *   `WORLD_RP_ID`
    *   `RP_SIGNING_KEY`

    Ejemplo de `.env`:
    ```
    PORT=3001
    WORLD_APP_ID=app_xxxxxxxxxxxxxxxxxxxxx
    WORLD_RP_ID=rp_xxxxxxxxxxxxxxxxxxxxxx
    RP_SIGNING_KEY=sk_xxxxxxxxxxxxxxxxxxxxx
    TWILIO_ACCOUNT_SID=mock_sid
    TWILIO_AUTH_TOKEN=mock_token
    ANTHROPIC_API_KEY=mock_claude_key
    NODE_ENV=development
    ```

## Ejecución del Proyecto

*   **Modo Desarrollo (con `tsx`):**
    ```bash
    npm run dev
    # o
    bun run dev
    ```

*   **Modo Producción (compilar y ejecutar):**
    ```bash
    npm run build
    npm start
    # o
    bun run build
    bun start
    ```

El servidor se iniciará en `http://localhost:3001` (o el puerto especificado en `PORT`).

La documentación interactiva de la API (Swagger UI) estará disponible en `http://localhost:3001/api-docs`.

## Endpoints Disponibles

Todos los endpoints están prefijados con `/api/v1`.

### 1. Generación de Firma World ID

*   **Ruta:** `POST /api/v1/worldid/rp-signature`
*   **Descripción:** Genera una firma necesaria para la validación de World ID.
*   **Request Body:** `Ninguno`
*   **Response:**
    ```json
    {
      "sig": "0x...",
      "nonce": "...",
      "created_at": "2023-10-27T10:00:00.000Z",
      "expires_at": "2023-10-27T11:00:00.000Z",
      "action": "warmay-claim"
    }
    ```

### 2. Inicio del Flujo de Subsidio (Chainlink CRE Proxy)

*   **Ruta:** `POST /api/v1/claim`
*   **Descripción:** Recibe el payload del frontend y lo prepara para la inyección en Chainlink CRE. No realiza la verificación de World ID directamente.
*   **Request Body:**
    ```json
    {
      "beneficiary": "0xWalletAddress",
      "idkitResponse": { /* Objeto de respuesta completo de World ID */ }
    }
    ```
*   **Response:**
    ```json
    {
      "status": "success",
      "cre_payload": {
        "rp_id": "rp_xxxxxxxxxxxxxxxxxxxxxx",
        "idkitResponse": { /* Objeto de respuesta completo de World ID */ },
        "beneficiary": "0xWalletAddress",
        "timestamp": "2023-10-27T10:00:00.000Z"
      }
    }
    ```

### 3. Botón de Pánico / Emergencia

*   **Ruta:** `POST /api/v1/emergency`
*   **Descripción:** Simula el envío de SMS de emergencia a contactos y una alerta a un hospital cercano.
*   **Request Body:**
    ```json
    {
      "lat": 12.345,
      "lng": 67.890,
      "symptom": "Sangrado abundante",
      "contacts": ["+59170012345", "+59170054321"]
    }
    ```
*   **Response:**
    ```json
    {
      "alertId": "uuid-generado-aleatoriamente",
      "status": "dispatched",
      "estimatedResponseTime": "5 mins"
    }
    ```

### 4. Chat de Consejería IA

*   **Ruta:** `POST /api/v1/chat`
*   **Descripción:** Proxy para un servicio de IA (Claude mock) que ofrece consejería. Detecta síntomas de riesgo y sugiere activar el botón de pánico.
*   **Request Body:**
    ```json
    {
      "message": "Me siento un poco mal, tengo un leve sangrado.",
      "language": "es" // Opcional: "qu" (Quechua) o "ay" (Aymara)
    }
    ```
*   **Response:**
    ```json
    {
      "response": "⚠️ Se ha detectado un síntoma de riesgo. Por favor, presiona el BOTÓN DE PÁNICO inmediatamente.",
      "riskDetected": true
    }
    ```

## Manejo de Errores

El backend utiliza un middleware de errores global en `src/index.ts` para capturar y manejar excepciones de forma centralizada. Gracias a Express 5, las promesas rechazadas en los controladores asíncronos son automáticamente pasadas a este middleware, eliminando la necesidad de bloques `try/catch` redundantes en cada controlador.

## Contribución

Para contribuir, por favor, sigue los estándares de código existentes y asegúrate de que todas las pruebas pasen antes de enviar un pull request.

---

**Autor:** Manus AI
**Fecha:** 7 de marzo de 2026
