# Documentación Técnica: TrustGraph OS

> **Crevolution Hackatón Financiero 2026**  
> **Sistema Operativo de Evaluación Crediticia Alternativa & Escudo Antifraude AML**  
> Versión del Sistema: `v2.0.0 (Multi-Agent Committee & Real Algorithmic Engines)`  
> Estado del Sistema: `Zero-Trust Enclave Activo // Web Crypto API E2EE`

---

## 1. Introducción y Contexto Industrial

**TrustGraph OS** es una plataforma tecnológica de evaluación crediticia alternativa y blindaje antifraude (AML/PLD) diseñada específicamente para resolver el trilema del reto industrial de **Crevolution 2026**:
1. **Inclusión Financiera:** Calificar y otorgar crédito accesible a trabajadores independientes (*Gig Economy*, repartidores de Uber/Rappi/Didi, freelancers y emprendedores digitales) que carecen de historial bancario tradicional, evaluándolos con base en su flujo transaccional real comprobable mediante **Open Finance**.
2. **Seguridad Informática & AML:** Proteger a las entidades financieras contra organizaciones delictivas que emplean **cuentas mula** estructuradas para simular ingresos legítimos y cometer blanqueo de capitales (*Lavado de Dinero / Fan-In Topology*).
3. **Modelos de Agentes de Riesgo Diferenciados:** Sustituir los modelos monolíticos u opacos por un **Comité Colegiado de Agentes Autónomos Especializados** con deliberación explicable y gobernanza de seguridad estricta (*Short-Circuit Logic*).

---

## 2. Arquitectura del Sistema: Comité Multi-Agente de Riesgo Diferenciado

El núcleo de TrustGraph OS opera mediante una arquitectura de **Sistemas Multi-Agente (MAS)** donde cuatro agentes especializados procesan de manera concurrente e independiente el conjunto de datos de la solicitud:

```mermaid
graph TD
    A[Datos Transaccionales Open Finance] --> B[Zero-Trust Enclave Agent: Sanitización PII & Hashing SHA-256]
    B --> C[Gig Underwriter Agent: Inclusión Crediticia]
    B --> D[Network Sentinel Agent: Ciberseguridad & AML Forense]
    C -->|Calcula Solvencia Cuantitativa| E[Veredicto: Gig Score 780 pts - Grado A+]
    D -->|Inspecciona Grafo Dirigido G=V,E| F{¿Patrón Fan-In Detectado?}
    F -->|Sí: Veto Crítico| G[Chief Risk Arbiter: LÓGICA DE CORTOCIRCUITO]
    G -->|Anulación Inmediata| E
    G -->|Bloqueo Vinculante| H[Emisión de Acta ROS Oficial y Cuarentena]
    F -->|No: Red Limpia| I[Chief Risk Arbiter: Aprobación Concedida]
```

### 2.1 Especificación de los Agentes de Riesgo

| Agente | Rol Especializado | Algoritmo / Fundamento Técnico | Veredicto & Salida |
| :--- | :--- | :--- | :--- |
| **Gig Underwriter Agent** | Inclusión Crediticia & Solvencia No Tradicional | Modelo cuantitativo de flujo continuo: margen neto ($I_{net}$), índice de dispersión/volatilidad ($V_f$), diversidad de plataformas ($D_p$) y ratio $DTI$. | Puntuación Gig Score (300 a 850 pts), Grado crediticio (A+ a F), límite sugerido y porcentaje de confianza. |
| **Network Sentinel Agent** | Ciberseguridad Forense & Escudo AML | Algoritmo de teoría de grafos dirigidos $G=(V, E)$: cálculo de *In-Degree*, concentración de capital ($C_r$) y velocidad de saltos ($\Delta t_{hop}$). Detección de Fan-In, Fan-Out y Smurfing. | Dictamen de red (`APPROVED`, `FLAGGED`, `VETO`), cuentas mula identificadas y mapeo de anomalías. |
| **Zero-Trust Enclave Agent** | Criptografía & Privacidad Bancaria | Ejecución nativa de **Web Crypto API** (`window.crypto.subtle.digest` SHA-256 + salt dinámico), purga de PII en memoria RAM volátil. | Certificación Zero-Trust, comprobación de 0 fugas de PII y generación de hash de sesión. |
| **Chief Risk Arbiter Agent** | Orquestación, Consenso & Gobernanza | Jerarquía categórica de seguridad (*Short-Circuit Logic*), resolución colegiada de discrepancias y emisión de acta regulatoria. | Veredicto definitivo (`APPROVED`, `SHORT_CIRCUIT_AML`), acta oficial firmada digitalmente y justificación legal. |

---

## 3. Lógica de Cortocircuito (*Short-Circuit Governance*)

Para eliminar de raíz el riesgo de **error humano o negligencia** por parte del analista de créditos, el sistema impone una regla algorítmica inviolable:

$$\text{Veredicto Final} = \begin{cases} \text{DENEGADO (Bloqueo AML / Cortocircuito)}, & \text{si } \text{Sentinel Agent} = \text{VETO} \\ \text{Evaluación Underwriter Agent}, & \text{si } \text{Sentinel Agent} = \text{APPROVED} \end{cases}$$

### Efectos Operativos Inmediatos del Cortocircuito:
1. **Anulación en Tiempo Real:** El puntaje financiero positivo (ej. 780 pts) es anulado instantáneamente, transmutando visualmente a **`ANULADO`** en rojo carmesí neón.
2. **Inhabilitación de Autorización:** La interfaz bloquea cualquier botón de aprobación de crédito, impidiendo sobreseimientos discrecionales.
3. **Paquete Probatorio ROS:** Se estructura automáticamente el **Acta Oficial de Incidencia AML (`TG-AML-902-X`)** con evidencia topológica desglosada y firma criptográfica digital para la autoridad reguladora.

---

## 4. Modelos Matemáticos y Algoritmos Implementados

### 4.1 Motor Cuantitativo (Gig Underwriter)
El algoritmo calcula el score crediticio a partir de 4 pilares ponderados:

1. **Capacidad de Ahorro y Flujo Neto ($I_{net}$):**
   $$I_{net} = \text{Ingreso Promedio Mensual} - \text{Gastos Operativos Promedio}$$
2. **Índice de Volatilidad de Ingresos ($V_f$):**
   Mide la dispersión de los depósitos quincenales respecto a su media móvil:
   $$V_f = \frac{\sigma_{\text{ingresos}}}{\mu_{\text{ingresos}}} \times 100$$
   *Un valor inferior al 15% denota alta predictibilidad del flujo.*
3. **Diversidad de Fuentes Pagadoras ($D_p$):**
   Factor de resiliencia laboral basado en el número de pagadores independientes verificados (ej. Uber, Rappi, Didi, Mercado Envíos).
4. **Ratio Deuda / Capacidad de Pago ($DTI$):**
   $$DTI = \frac{\text{Compromisos Mensuales de Deuda}}{\text{Ingreso Promedio Mensual}} \times 100 \quad (\text{Nivel Óptimo} < 35\%)$$

$$\text{Gig Score} = 300 + P_{\text{flujo}}(I_{net}) + P_{\text{volatilidad}}(V_f) + P_{\text{diversidad}}(D_p) + P_{DTI}(DTI) \in [300, 850]$$

---

### 4.2 Motor Topológico Antifraude (Network Sentinel)
Modela la red como un grafo dirigido ponderado $G = (V, E)$ donde los nodos $V$ son cuentas bancarias tokenizadas y las aristas $E$ son transferencias con monto ($w$) y marca temporal ($t$).

#### Condiciones Concurrentes para Alerta Fan-In:
1. **In-Degree Crítico:**
   $$\text{In-Degree}(v_{\text{target}}, \Delta t \le \text{Threshold}) \ge 2$$
2. **Índice de Concentración de Capital ($C_r$):**
   $$C_r = \frac{\sum w_{\text{cuentas\_puente}}}{\sum w_{\text{total\_entrante}}} \times 100 \ge \text{Sensibilidad AML} \quad (\text{Predeterminado: } 85\%)$$
3. **Velocidad de Dispersión Inter-Salto ($\Delta t_{\text{hop}}$):**
   Tiempo entre el fondeo sin KYC hacia cuentas mula y su inyección al objetivo:
   $$\Delta t_{\text{hop}} \le 120 \text{ minutos (Patrón de cuenta mula activa)}$$

---

## 5. Privacidad y Seguridad Criptográfica: Módulo "Trust-Import"

El sistema implementa el estándar bancario **Zero-Trust** mediante un pipeline de 3 fases ejecutado directamente en memoria:

| Fase | Tecnología / Mecanismo | Garantía de Seguridad |
| :--- | :--- | :--- |
| **1. Sanitización de PII** | Descarte inmediato en memoria RAM de nombres, CURP, RFC, correos y domicilios al importar transacciones. | Cero persistencia de información personal identificable. |
| **2. Tokenización Criptográfica** | Conversión irreversible de cuentas y CLABEs a hashes **SHA-256** con salt dinámico mediante la **Web Crypto API nativa** (`window.crypto.subtle.digest`). | Imposibilidad de ingeniería inversa sobre los números de cuenta reales. Latencia $< 1$ ms. |
| **3. Memoria Volátil** | Purga automática de estructuras intermedias al emitirse el dictamen final. | Inmunidad ante volcados físicos de memoria o intrusiones en disco. |

---

## 6. Casos de Uso Multi-Perfil Demostrados

El sistema incluye 4 perfiles contrastantes completamente auditables:

1. **`#REQ-901` — Carlos Mendoza (Inclusión Exitosa):**
   * *Ocupación:* Repartidor Multi-Plataforma (Uber + Rappi + Didi).
   * *Métricas:* Volatilidad baja (9.4%), 3 fuentes de nómina legítimas, $C_r = 0\%$.
   * *Resultado:* Underwriter aprueba con 765 pts (Grado A+), Sentinel valida red limpia, Arbiter autoriza microcrédito.
2. **`#REQ-902` — Usuario Demo (Ataque Fan-In AML):**
   * *Ocupación:* Gig Worker ficticio con depósitos estructurados.
   * *Métricas:* Score cuantitativo aparente de 780 pts, pero $C_r = 87.3\%$ (\$98,000 MXN inyectados vía 3 mulas en $< 24$h).
   * *Resultado:* Sentinel emite VETO CRÍTICO, Arbiter ejecuta Cortocircuito, score pasa a `ANULADO` y se emite Acta ROS.
3. **`#REQ-903` — Sofía Alarcón (Freelancer Internacional):**
   * Ingresos transfronterizos en USD vía Stripe y Upwork. Red limpia con liquidaciones programadas.
4. **`#REQ-904` — Fernando Ruiz (Comercio Digital / Smurfing):**
   * Dispersiones y micro-depósitos de corresponsales en efectivo que activan advertencia preventiva del Sentinel.

---

## 7. Stack Tecnológico del Prototipo

* **Frontend:** React 18 (`React.FC`), TypeScript 5, Vite 5.
* **Estilos & Diseño:** Tailwind CSS 3.4, Paleta corporativa Dark Navy (`#0a0f1d`, `#0f172a`), tipografía `JetBrains Mono` y soporte `no-animations` para bajo consumo.
* **Visualización de Red:** `vis-network` (Canvas interactivo con física *ForceAtlas2*, filtrado de clusters y zoom adaptativo).
* **Criptografía:** `Web Crypto API` (`SubtleCrypto` nativa del navegador).
* **Iconografía:** `lucide-react`.
* **Control de Versiones y Despliegue:** Git / GitHub, compatible con Vercel y GitHub Pages.

---

*TrustGraph OS — Desarrollado con rigor técnico para el Crevolution Hackatón Financiero 2026.*
