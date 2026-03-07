# WARMAY Backend

Este es el backend oficial para WARMAY, un protocolo descentralizado de salud materna en Bolivia. Actúa como un orquestador seguro entre el frontend, la validación biométrica de World ID, servicios externos (Twilio, Anthropic) y el flujo de trabajo principal en la red descentralizada de Chainlink CRE y Smart Contracts.

## Stack Tecnológico

*   **Runtime:** Node.js >= 20
*   **Framework:** Express.js ^5.0.0
*   **Lenguaje:** TypeScript (con tipado estricto)
*   **Integraciones Clave:** 
    *   `ethers.js` v6 (Interacción con SubsidyVault en Sepolia)
    *   Chainlink CRE (Llamadas a Webhooks / HTTP Triggers)
    *   World ID API v2 (Validación Zero-Knowledge en `/api/v2/verify`)
    *   Anthropic SDK (Claude 3.5 Sonnet para análisis de síntomas)
    *   Twilio SDK (Alertas SMS de emergencia)

## Estructura de Carpetas

```text
warmay_backend/
├── src/
│   ├── config/          # Variables de entorno y configuración
│   ├── controllers/     # 10 Controladores para 26 Endpoints
│   ├── routes/          # Enrutador principal de Express
│   ├── services/        # Servicios (WorldId, CRE, Blockchain, IA, SMS)
│   ├── store/           # Base de datos en memoria (Mocks de BD para demostración)
│   ├── types/           # Interfaces estrictas de TypeScript
│   └── index.ts         # Punto de entrada de la aplicación
├── .env.example         # Ejemplo de variables de entorno (proveedores reales)
├── package.json         # Dependencias y scripts
└── tsconfig.json        # Configuración del compilador TypeScript
```

## Configuración del Entorno

1.  **Clonar e Instalar:**
    ```bash
    git clone <URL_DEL_REPOSITORIO>
    cd warmay_backend
    npm install
    ```

2.  **Configurar variables de entorno reales:**
    Copia el archivo `.env.example` a `.env` y rellena las variables de API keys reales para cada proveedor Web3 y Web2.
    ```bash
    cp .env.example .env
    ```

## Scripts de Ejecución

*   **Modo Desarrollo:** `npm run dev`
*   **Compilar TypeScript a JavaScript:** `npm run build`
*   **Modo Producción:** `npm run start`

El servidor se iniciará en `http://localhost:3000` (o el puerto configurado).

## Arquitectura de Endpoints (API v1)

El backend cuenta con **26 endpoints** bajo el prefijo `/api/v1/`:

1.  **`/world-id`**: Verificación de pruebas ZK on-server usando API de Worldcoin.
2.  **`/user`**: Perfil de la madre gestante y ubicación GPS.
3.  **`/controls`**: Validaciones prenatales delegadas a Chainlink CRE.
4.  **`/tokens`**: Balance e historial del *Warmay Token*.
5.  **`/trust-network`**: Administración de contactos de confianza.
6.  **`/blockchain`**: Consulta de transacciones en Sepolia.
7.  **`/cre`**: Triggers al *Chainlink Custom Compute Engine*.
8.  **`/claim`**: Reclamación de subsidios usando `SubsidyVault`.
9.  **`/emergency`**: Activación SOS y alertas usando *Twilio*.
10. **`/chat`**: Asistente virtual clínico (*Claude*).

## Flujo de Validación Descentralizado

1. Autenticación Biométrica (World ID).
2. Backend valida la prueba ZKP de Worldcoin de forma segura.
3. Eventos médicos enviados a validación extra-chain en Chainlink CRE.
4. Chainlink ejecuta y evalúa condiciones enviando el subsidio al Smart Contract en Sepolia.

---
**Chainlink Block Magic Hackathon 2026**
