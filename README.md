# TrustGraph OS — Manual de Usuario y Documentación Operativa

> **Crevolution Hackatón Financiero 2026**
> **Sistema Operativo de Evaluación Crediticia Alternativa & Escudo Antifraude AML**
> Versión del Prototipo: `DUAL ENGINE v2.6 (Multi-Agent Committee Edition)`
> Estado del Sistema: `Zero-Trust Enclave Activo`

---

## 1. Introducción y Visión General

### 1.1 ¿Qué es TrustGraph OS?
**TrustGraph OS** es una plataforma SaaS diseñada para analistas de riesgo, comités de crédito y oficiales de cumplimiento (*AML / PLD*) en entidades financieras, neobancos y fintechs.

Su propósito central es resolver una paradoja crítica de la inclusión financiera moderna:
* **El Reto:** Los trabajadores independientes (*Gig Workers*, repartidores, freelancers, comerciantes digitales) suelen ser rechazados por la banca tradicional debido a la falta de un historial crediticio convencional, a pesar de tener ingresos sólidos y demostrables mediante **Open Finance**.
* **La Amenaza:** Al flexibilizar los modelos de aprobación para incluir fuentes no tradicionales, las organizaciones quedan vulnerables a organizaciones criminales que emplean **cuentas mula** para el blanqueo de capitales, estructurando fondos mediante redes transaccionales coordinadas (*Fan-In*).
* **La Solución TrustGraph OS:** Un **Comité de Agentes de Riesgo Diferenciados** —cuatro agentes autónomos especializados que deliberan de forma concurrente y explicable— con **Lógica de Cortocircuito (*Short-Circuit*)** que premia la capacidad de pago legítima pero bloquea de forma automática, e inmediata, cualquier intento de fraude topológico, eliminando la posibilidad de error humano por parte del analista.

### 1.2 Novedades de esta versión
Respecto a versiones anteriores del prototipo, TrustGraph OS ahora incorpora:
* **Sistema Multi-Agente (MAS):** el antiguo "Doble Motor" se reorganiza en 4 agentes autónomos con veredicto y nivel de confianza propios, deliberando bajo la gobernanza de un agente árbitro (ver sección 2).
* **Consola de Consenso del Comité:** tarjetas expandibles por agente con hallazgos técnicos, visibles en la pantalla de auditoría.
* **Historial de Evaluaciones:** vista dedicada con el registro cronológico de veredictos por expediente y los casos de prueba disponibles para demostración (sección 5, Pantalla 3B).
* **Modo Ahorro de Recursos:** interruptor en el encabezado para pausar animaciones y física del grafo en equipos de gama baja o proyecciones prolongadas.

---

## 2. Arquitectura del Sistema: Comité Multi-Agente de Riesgo Diferenciado

TrustGraph OS opera mediante cuatro agentes especializados que procesan de forma concurrente el mismo conjunto de datos de la solicitud:

```mermaid
graph TD
    A[Datos Transaccionales Open Finance] --> B[Zero-Trust Enclave Agent: Sanitización PII y Hashing SHA-256]
    B --> C[Gig Underwriter Agent: Inclusión Crediticia]
    B --> D[Network Sentinel Agent: Escudo Antifraude AML]
    C -->|Calcula Solvencia| E[Score Financiero: hasta 850 pts]
    D -->|Analiza Topología de Red| F{¿Patrón Fan-In / Fan-Out / Smurfing?}
    F -->|Sí: Veto Crítico| G[Chief Risk Arbiter: LÓGICA DE CORTOCIRCUITO]
    G -->|Anulación Automática| E
    G -->|Bloqueo Vinculante| H[Emisión de Acta ROS y Bloqueo Permanente]
    F -->|No: Red Limpia| I[Chief Risk Arbiter: Aprobación del Crédito]
```

### 2.1 Los Cuatro Agentes

| Agente | Rol Especializado | Qué evalúa | Veredictos posibles |
|---|---|---|---|
| **Gig Underwriter Agent** | Inclusión crediticia y solvencia no tradicional | Flujo neto, volatilidad de ingresos, diversidad de pagadores y ratio DTI vía Open Finance. | `APPROVED`, `FLAGGED` |
| **Network Sentinel Agent** | Ciberseguridad forense y Escudo AML | Topología del grafo transaccional: Fan-In, Fan-Out y Smurfing. | `APPROVED`, `VETO` |
| **Zero-Trust Enclave Agent** | Privacidad y criptografía bancaria | Que todos los nodos estén tokenizados (SHA-256) y que no exista fuga de PII (correos, CLABEs o tarjetas crudas). | `APPROVED`, `FLAGGED` |
| **Chief Risk Arbiter Agent** | Orquestación y gobernanza del comité | Resuelve discrepancias entre los tres agentes anteriores y aplica la Lógica de Cortocircuito. | `APPROVED`, `DENIED`, `UNDER_REVIEW`, `SHORT_CIRCUIT_AML` |

Cada agente emite un **veredicto individual** con nivel de confianza (%), hallazgos clave y métricas de evidencia; el Árbitro combina los tres veredictos en un **consenso del comité** con justificación explicable y un hash de auditoría.

### 2.2 Motor Cuantitativo (usado por el Gig Underwriter Agent)
* **Objetivo:** Determinar cuantitativamente la liquidez y capacidad real de pago del solicitante.
* **Fuente de Datos:** Historial transaccional consolidado vía Open Finance (APIs de plataformas como Uber, Rappi, MercadoLibre, Didi, bancos).
* **Salida Visual:** Puntuación normalizada de 300 a 850 puntos, dictamen de grado (A+ a F) y métricas de volatilidad de flujo.

### 2.3 Motor Topológico (usado por el Network Sentinel Agent)
* **Objetivo:** Identificar la estructura geométrica de las relaciones financieras interbancarias y detectar tipologías de lavado de dinero.
* **Mapeo:** Representación en forma de grafo dirigido donde cada nodo es una cuenta bancaria tokenizada y cada arista es una transferencia con magnitud y velocidad temporal.
* **Patrones detectados:**
  * **Fan-In:** Múltiples cuentas puente convergen capital hacia el nodo objetivo en una ventana temporal comprimida, simulando ingresos recurrentes legítimos.
  * **Fan-Out:** Dispersión simultánea de fondos del nodo objetivo hacia múltiples cuentas no verificadas (posible fuga de capital).
  * **Smurfing (Pitufeo):** Fraccionamiento de depósitos en montos pequeños para evadir umbrales regulatorios.

### 2.4 Lógica de Cortocircuito (*Short-Circuit Logic*)
El Chief Risk Arbiter Agent impone una jerarquía de seguridad categórica:

$$\text{Veredicto Final} = \begin{cases} \text{DENEGADO (Bloqueo AML)}, & \text{si Network Sentinel} = \text{VETO} \\ \text{Evaluación del Gig Underwriter}, & \text{si Network Sentinel} = \text{APPROVED} \end{cases}$$

Si el Network Sentinel Agent emite un `VETO`:
1. **Anulación en Tiempo Real:** El Gig Score positivo (ej. 780) se anula y la interfaz conmuta al estado de **Cortocircuito** en rojo neón.
2. **Cierre de Acciones:** Queda deshabilitada cualquier posibilidad de autorizar el crédito en la interfaz.
3. **Generación de Ficha ROS:** Se genera automáticamente el paquete probatorio para el Reporte de Operación Sospechosa.

Si, además, el **Zero-Trust Enclave Agent** marca una alerta de privacidad (`FLAGGED`), el Árbitro coloca la solicitud en **retención de seguridad / cuarentena técnica** (`UNDER_REVIEW`) en lugar de aprobarla automáticamente, incluso si el Underwriter la recomienda.

---

## 3. Privacidad y Seguridad: Módulo "Trust-Import" (Zero-Trust Enclave Agent)

Para cumplir con la legislación de protección de datos personales y operar bajo estándares bancarios internacionales de **Zero-Trust**, TrustGraph OS implementa un proceso de desidentificación de tres vías antes de que cualquier algoritmo evalúe los registros. Este proceso es auditado y certificado en cada corrida por el **Zero-Trust Enclave Agent**:

| Vía de Protección | Acción Técnica | Impacto en Seguridad |
|---|---|---|
| **1. Sanitización de PII** | Eliminación en memoria de nombres reales, CURP/RFC, correos, teléfonos y domicilios. | El sistema nunca almacena ni despliega información personal identificable. |
| **2. Tokenización Criptográfica** | Conversión unidireccional de números de cuenta (CLABE, tarjetas, identificadores) en hashes irreversibles SHA-256 con salt dinámico, generados mediante la **Web Crypto API** nativa del navegador (`window.crypto.subtle.digest`). | Permite auditar la correlación entre cuentas sin revelar los números reales de cuenta. |
| **3. Memoria Volátil (Zero-Trust)** | El archivo crudo original y los cálculos intermedios en memoria RAM se purgan al emitirse el dictamen final. | Si la terminal sufriera una intrusión física, no existiría persistencia de datos sensibles en disco. |

El agente valida en cada evaluación que **el 100% de los nodos** operen con hashes válidos y que ningún identificador crudo (correos, CLABEs de 18 dígitos o tarjetas de 16 dígitos) haya quedado expuesto en las etiquetas del grafo.

---

## 4. Cálculos, Variables y Métricas del Sistema

### 4.1 Variables del Gig Underwriter Agent (Gig Score)
El Gig Score se calcula a partir de 4 pilares ponderados:

1. **Capacidad de Ahorro y Flujo Neto ($I_{net}$):**
   $$I_{net} = \text{Ingreso Promedio Mensual} - \text{Gastos Operativos Promedio}$$
   *En el caso Demo:* $\$35,420 - \$14,200 = \$21,220 \text{ MXN}$.

2. **Índice de Volatilidad de Ingresos ($V_f$):**
   Mide la desviación estándar de los depósitos quincenales respecto a la media:
   $$V_f = \frac{\sigma_{\text{ingresos}}}{\mu_{\text{ingresos}}} \times 100$$
   *Un valor igual o inferior al 12% otorga el máximo puntaje de estabilidad; por encima del 30% el puntaje se penaliza de forma progresiva.*

3. **Diversidad de Fuentes Pagadoras ($D_p$):**
   Número de pagadores verificados (ej. Uber Eats, Rappi Pro, Didi Food, Mercado Envíos). Mayor cantidad de pagadores independientes reduce el riesgo de desempleo abrupto y aumenta el puntaje de diversidad.

4. **Ratio Deuda / Capacidad de Pago ($DTI$):**
   $$DTI = \frac{\text{Compromisos Mensuales de Deuda}}{\text{Ingreso Promedio Mensual}} \times 100$$
   *Umbral óptimo ≤ 25%; se admite hasta 35% con penalización leve.*

El puntaje final se normaliza entre **300 y 850 puntos**, con un límite de crédito sugerido equivalente a ~3.5 veces la capacidad de ahorro neta mensual. *Resultado del caso Demo:* **780 / 850 puntos** → **Grado A+ (Capacidad Aprobada)**.

---

### 4.2 Algoritmo de Detección Topológica del Network Sentinel Agent
El motor de grafos modela la red como un grafo dirigido ponderado $G = (V, E)$, donde:
* $V$: Conjunto de cuentas bancarias tokenizadas (nodos).
* $E$: Conjunto de transferencias directas con atributo de monto ($w$) y marca temporal ($t$).

#### Condiciones evaluadas para la alerta Fan-In:
1. **Grado de Entrada desde Cuentas Puente ($In\text{-}Degree$):**
   $$\text{In-Degree}(v_{target}) \ge 2$$
2. **Índice de Concentración de Capital ($C_r$):**
   Porcentaje del volumen total recibido que ingresó a través de cuentas puente no comerciales:
   $$C_r = \frac{\sum w_{\text{puentes}}}{\sum w_{\text{total}}} \times 100$$
   El umbral de alerta se calcula dinámicamente a partir del parámetro de **Sensibilidad Fan-In** configurado por el analista: $\text{Umbral} = \max(50,\ \text{Sensibilidad} \times 0.8)$. *En el caso Demo:* $C_r = 87.3\%$ (\$98,000 / \$112,200 MXN), muy por encima del umbral predeterminado.
3. **Velocidad de Dispersión / Salto ($\Delta t_{hop}$):**
   Tiempo transcurrido desde que las fuentes sin KYC depositaron en las cuentas puente hasta que estas re-enviaron el dinero al objetivo. Se reporta como evidencia adicional en el dictamen del agente (saltos por debajo de 120 minutos se consideran indicativos de cuenta mula activa).

Cuando el In-Degree y la Concentración de Capital superan sus umbrales de forma concurrente, el algoritmo clasifica la red como **"FAN-IN DE ALTA DENSIDAD"**, disparando el veto crítico del Network Sentinel Agent y, en consecuencia, la orden de Cortocircuito del Árbitro.

El mismo motor evalúa además dos patrones adicionales:
* **Fan-Out:** 3 o más transferencias salientes del nodo objetivo hacia cuentas no verificadas.
* **Smurfing:** 4 o más depósitos entrantes marcados como anómalos y por debajo de \$15,000 MXN cada uno.

---

## 5. Guía de Uso Paso a Paso (Flujo Operativo)

### Pantalla 1: Acceso a la Terminal Institucional (Login)
1. **Ubicación:** URL de la aplicación (`http://127.0.0.1:3000/`).
2. **Elementos:**
   * Campo de Identificador de Analista (preconfigurado: `analista.riesgo@banco.com`).
   * Campo de Token Criptográfico de Sesión.
3. **Acción del Usuario:** Ingresar credenciales y presionar el botón de acceso para entrar a la terminal.

---

### Pantalla 2: Bandeja Principal (Dashboard)
1. **Barra Lateral (Sidebar):** Navegación entre "Red de Solicitudes", **"Historial Evaluaciones"** (nuevo), "Auditoría de Perfil", "Parámetros del Motor" y, tras la primera auditoría, "Dictamen / Reporte ROS".
2. **Panel de Métricas Resumen:**
   * **Amenazas Detectadas:** Cantidad de patrones topológicos de riesgo activos.
   * **Volumen Evaluado:** Monto total de crédito en proceso de validación.
   * **Latencia de Corte de Riesgo:** Tiempo de respuesta del algoritmo.
3. **Tabla de Solicitudes:**
   * Muestra ID de solicitud (`#REQ-901`, `#REQ-902`, `#REQ-903`, `#REQ-904`), sujeto, ocupación, monto solicitado, categoría de riesgo y estatus.
4. **Acción del Usuario:**
   * Localizar el caso de prueba **`#REQ-902` (Usuario Demo - Gig Worker)** marcado como *Prioridad Alta*.
   * Hacer clic en el botón verde neón **"Auditar Perfil"**.

---

### Pantalla 3: Auditoría de Perfil (Diseño Split-View + Comité de Agentes)
Esta pantalla presenta, de arriba hacia abajo, la **Consola de Consenso del Comité** y ambos motores especializados:

#### Consola de Consenso del Comité de Agentes:
* En espera: muestra un indicador "EN ESPERA DE DELIBERACIÓN" con los 4 agentes listados.
* Durante el escaneo: tarjetas de estado en vivo para el Underwriter, el Sentinel y el Zero-Trust Enclave Agent.
* Al finalizar: un badge global (`CONSENSO FAVORABLE`, `SOLICITUD EN REVISIÓN` o `CORTOCIRCUITO AML EJECUTADO`), la justificación del Chief Risk Arbiter con su hash de auditoría, y una tarjeta por agente con su estatus (`APROBADO`, `ADVERTENCIA` o `VETO CRÍTICO`), nivel de confianza y un desglose técnico expandible ("Ver desglose técnico") con las métricas y evidencia evaluadas.

#### Panel Izquierdo — Motor Cuantitativo (Gig Underwriter):
* Muestra el score financiero calculado mediante Open Finance: **780 (Capacidad Aprobada)**.
* Desglose de ingresos ($35,420 MXN), gastos, volatilidad (11.8%) y fuentes pagadoras legítimas (Uber, Rappi, Didi).
* Muestra el estado de espera para autorización.

#### Panel Derecho — Escudo Antifraude (Network Sentinel):
* Renderiza el grafo de Vis.js con fondo cibernético y nodos flotantes en física viva (*ForceAtlas2*).
* **Nodos Visibles:**
  * **Nodo Verde (Target):** Cuenta del solicitante `#REQ-902`.
  * **Nodos Ámbar (Puentes Alpha, Beta, Gamma):** Cuentas intermediarias sospechosas.
  * **Nodos Grises (Fuentes 01, 02, 03):** Orígenes de capital sin KYC (P2P / cajeros).
  * **Nodo Azul Celeste:** Plataforma de nómina oficial (Rappi/Uber).

---

### Pantalla 3B: Historial de Evaluaciones *(nueva sección)*
Accesible desde el ítem **"Historial Evaluaciones"** de la barra lateral:
1. **Registro cronológico:** Lista, para el expediente activo, hasta las 5 evaluaciones más recientes con veredicto (`APPROVED`, `DENIED`, `UNDER_REVIEW`, `SHORT_CIRCUIT_AML`), score, patrón detectado, categoría de riesgo, analista responsable y marca de tiempo.
2. **Contador global:** Muestra el número total de evaluaciones registradas en la sesión y el identificador del caso activo.
3. **Casos de Prueba:** Panel lateral con los 4 escenarios de demostración disponibles (inclusión limpia, Fan-In crítico, Smurfing y revisión manual) junto con su veredicto esperado, útil para preparar demos o validar la consistencia del motor.
4. **Nota de riesgo operativo:** Recuerda que este historial sirve para auditoría interna y para construir la narrativa de presentación del caso.

---

### Pantalla 4: Ejecución del Escaneo Topológico y Cortocircuito
1. **Acción del Usuario:** Hacer clic en el botón **"Escanear Red Transaccional"** en la esquina superior del panel derecho.
2. **Proceso del Sistema:**
   * El botón cambia a estado *"Analizando Conexiones Dirigidas..."*.
   * Los tres agentes especializados (Underwriter, Sentinel, Zero-Trust) deliberan de forma concurrente; la Consola de Consenso muestra su progreso en vivo.
   * Al confirmarse el patrón, el Chief Risk Arbiter Agent emite el consenso final del comité.
3. **Efectos Automáticos de la Lógica de Cortocircuito (caso Fan-In):**
   * **En la Consola de Consenso:** Badge global cambia a `CORTOCIRCUITO AML EJECUTADO`, la tarjeta del Network Sentinel Agent muestra `VETO CRÍTICO`, y el Chief Risk Arbiter expone su justificación completa con el hash de auditoría del comité.
   * **En el Panel Izquierdo:**
     * La caja del score transmuta instantáneamente de verde a **rojo carmesí neón con pulsación de emergencia**.
     * El número 780 desaparece y es reemplazado por la leyenda **"ANULADO"**.
     * Se habilita el botón crítico: **"Emitir Bloqueo y Generar Reporte ROS"**.
   * **En el Panel Derecho (Grafo):**
     * El nodo objetivo y las aristas de las cuentas mula puente cambian a rojo neón con sombra de alerta.
     * La cámara se enfoca suavemente en el epicentro de la amenaza.
     * Se despliega un banner de alerta AML detallando la concentración anómala de **$98,000 MXN**.

---

### Pantalla 5: Herramientas Interactivas del Grafo
En la esquina superior derecha del grafo, el analista dispone de controles avanzados:
* **➕ Acercar (Zoom In):** Amplía la vista para examinar clusters densos.
* **➖ Alejar (Zoom Out):** Vista panorámica de la red.
* **⛶ Centrar Red (Fit):** Reencuadra automáticamente todos los nodos visibles.
* **🎯 Aislar Amenaza Fan-In (Filtro Inteligente):** Oculta temporalmente los nodos no amenazantes (como la plataforma oficial de nómina) para dejar visible con máxima claridad únicamente el circuito criminal de triangulación de fondos.
* **Inspector de Nodos (Clic en Nodo):** Al hacer clic sobre cualquier nodo del grafo, se abre una tarjeta flotante que expone el hash criptográfico SHA-256, institución financiera y flujo acumulado.

---

### Pantalla 6: Emisión del Dictamen y Reporte ROS
1. **Acción del Usuario:** Hacer clic en el botón rojo **"Emitir Bloqueo y Generar Reporte ROS"**.
2. **Visualización:** Se despliega el **Acta Oficial de Incidencia AML**:
   * **Folio Oficial:** `TG-AML-902-X`.
   * **Fecha y Hora:** Registro con precisión de segundo.
   * **Sujeto Auditado:** Usuario Demo (`#REQ-902`).
   * **Token Destino:** `0x7f2a9c41b80d3e5f2a11b98c7634f19a008c1`.
   * **Evidencia Topológica:** Desglose pormenorizado del patrón Fan-In, cuentas puente y triangulación en menos de 24 horas.
   * **Resolución Vinculante:** Denegación irrevocable del crédito, veto en lista negra de riesgo y notificación a autoridades regulatorias.
   * **Firma Criptográfica Digital:** Hash de integridad SHA-256 (`e8b9...7a4f910c`).
3. **Acciones Disponibles:**
   * **"Imprimir / Exportar Acta ROS":** Abre el cuadro de diálogo de impresión del sistema para generar el PDF legal.
   * **"Exportar XML (ROS)":** Descarga el acta en formato XML estructurado (`#REQ-902-ROS.xml`) para integraciones regulatorias o archivo.
   * **"Cerrar Dictamen y Volver":** Regresa a la bandeja de solicitudes.

---

### Pantalla 7: Configuración de Parámetros AML
Accesible desde el menú lateral (**"Parámetros del Motor"**):
1. **Sensibilidad del Patrón Fan-In:** Deslizador de 10% a 100% (predeterminado: 85%). Recalibra en tiempo real el umbral de Concentración de Capital que utiliza el Network Sentinel Agent.
2. **Profundidad Topológica (Saltos/Hops):**
   * *Nivel 1:* Solo pagadores directos.
   * *Nivel 2:* Cuentas puente y primer salto.
   * *Nivel 3:* Red profunda multicanal (*predeterminado*).
3. **Ventana Temporal de Concentración:** Selección entre 12h, 24h o 48h.
4. **Interruptor de Cortocircuito Automático:** Habilita o inhabilita la anulación algorítmica sin intervención humana.
5. **Guardar Reglas del Motor:** Propaga los cambios en tiempo real al comité de agentes; si hay un caso en pantalla de auditoría, el comité vuelve a deliberar automáticamente con los nuevos parámetros.

---

### Pantalla 8: Demostrador del Módulo Trust-Import
Accesible haciendo clic en la insignia **"Trust-Import"** del encabezado superior o desde la barra lateral:
* Muestra el diagrama de arquitectura de 3 pasos (Sanitización PII → Tokenización SHA-256 → Memoria Volátil).
* Presenta una comparativa en vivo entre el dato bancario real descartado y el nodo tokenizado que opera en el sistema.

---

### Modo Ahorro de Recursos (Toggle de Animaciones)
En el encabezado superior, junto al indicador de estado del sistema, existe un interruptor **"Animaciones: ON/OFF"**:
* **ON (predeterminado):** Física de grafo en vivo (*ForceAtlas2*), transiciones y efectos de pulsación de alerta activos.
* **OFF (Modo Ahorro de Recursos):** Pausa la física del grafo y las animaciones CSS. Recomendado para equipos de gama baja, proyecciones prolongadas en el hackatón o grabación de demos sin parpadeos.
* El mismo interruptor está disponible dentro del panel de perfil del analista (menú de usuario, esquina superior derecha).

---

## 6. Matriz de Estados del Sistema

| Estado | Indicador Header | Estado Gig Score | Estado Grafo | Consola del Comité | Acción Disponible |
|---|---|---|---|---|---|
| **IDLE (Inicial)** | Monitoreo en Vivo (Verde) | 780 pts (Capacidad Aprobada) | Red lista con colores por rol | En espera de deliberación | Presionar "Escanear Red Transaccional" |
| **SCANNING (Procesando)** | Procesando Topología... (Ámbar) | 780 pts (En análisis) | Cálculo de métricas y correlación temporal | Deliberación concurrente en vivo | Espera de la deliberación |
| **SHORT_CIRCUIT (Alerta)** | Cortocircuito AML Activo (Rojo) | **ANULADO** (Rojo neón) | Fan-In resaltado en rojo neón | `CORTOCIRCUITO AML EJECUTADO`, veto del Sentinel | Presionar "Emitir Bloqueo y Generar Reporte ROS" |
| **APPROVED (Aprobado)** | Monitoreo en Vivo (Verde) | Score vigente, capacidad aprobada | Red limpia, sin nodos en alerta | `CONSENSO FAVORABLE (CRÉDITO AUTORIZADO)` | Autorizar crédito / continuar |
| **BLOCKED (Dictamen)** | Cortocircuito AML Activo (Rojo) | Bloqueado permanentemente | Nodo Target y Mulas en cuarentena | Consenso archivado con hash de auditoría | Consultar o imprimir/exportar Reporte Oficial |

---

## 7. Preguntas Frecuentes y Guía de Solución de Problemas

#### ¿Por qué el Gig Score era excelente si el usuario estaba cometiendo fraude?
Porque el Gig Underwriter Agent solo analiza montos que entran y salen periódicamente vía Open Finance. El fraude moderno simula intencionalmente estabilidad financiera canalizando dinero a través de cuentas mula. Por eso es indispensable el **Network Sentinel Agent**: detecta *de dónde viene realmente* el dinero y cómo se estructura la red, y su veto tiene prioridad sobre cualquier score positivo.

#### ¿Puede un analista aprobar manualmente el crédito tras un cortocircuito?
No. El Chief Risk Arbiter Agent bloquea irrevocablemente la aprobación para cumplir con la política de **Prevención de Error Humano**. El analista solo puede ratificar el bloqueo y emitir el reporte oficial ROS.

#### ¿Qué diferencia hay entre "ADVERTENCIA" y "VETO CRÍTICO" en la Consola de Consenso?
Una **ADVERTENCIA** (`FLAGGED`) proviene del Gig Underwriter o del Zero-Trust Enclave Agent y coloca el caso en revisión (`UNDER_REVIEW`), sin bloquear de forma irrevocable. Un **VETO CRÍTICO** (`VETO`) solo lo emite el Network Sentinel Agent ante un patrón de red confirmado, y es lo único que activa la Lógica de Cortocircuito.

#### ¿Para qué sirve el Historial de Evaluaciones?
Permite revisar el registro cronológico de veredictos de un expediente, comparar resultados contra los 4 casos de prueba de referencia y preparar la narrativa de una demostración o auditoría posterior.

#### ¿Para qué sirve el interruptor de "Animaciones"?
Desactiva la física del grafo (*ForceAtlas2*) y las animaciones de la interfaz para reducir el consumo de recursos del equipo, útil en demos largas o hardware limitado. No afecta los cálculos ni los veredictos del comité.

#### ¿Cómo reiniciar la simulación para otra demostración?
1. Haz clic en **"Salir"** en el panel de perfil (esquina superior derecha) o refresca la página (`F5`).
2. Ingresa nuevamente con las credenciales de la terminal.
3. El estado de la simulación regresará a `IDLE` con el Usuario Demo listo para ser auditado nuevamente.

---

*TrustGraph OS — Desarrollado con pasión para la innovación y seguridad financiera en Crevolution 2026.*
