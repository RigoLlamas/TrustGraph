# TrustGraph OS — Manual de Usuario y Documentación Operativa

> **Crevolution Hackatón Financiero 2026**  
> **Sistema Operativo de Evaluación Crediticia Alternativa & Escudo Antifraude AML**  
> Versión del Prototipo: `MVP v1.0.0 (Dual Engine Edition)`  
> Estado del Sistema: `Zero-Trust Enclave Activo`

---

## 1. Introducción y Visión General

### 1.1 ¿Qué es TrustGraph OS?
**TrustGraph OS** es una plataforma SaaS diseñada para analistas de riesgo, comités de crédito y oficiales de cumplimiento (*AML / PLD*) en entidades financieras, neobancos y fintechs. 

Su propósito central es resolver una paradoja crítica de la inclusión financiera moderna:
* **El Reto:** Los trabajadores independientes (*Gig Workers*, repartidores, freelancers, comerciantes digitales) suelen ser rechazados por la banca tradicional debido a la falta de un historial crediticio convencional, a pesar de tener ingresos sólidos y demostrables mediante **Open Finance**.
* **La Amenaza:** Al flexibilizar los modelos de aprobación para incluir fuentes no tradicionales, las organizaciones quedan vulnerables a organizaciones criminales que emplean **cuentas mula** para el blanqueo de capitales, estructurando fondos mediante redes transaccionales coordinadas (*Fan-In*).
* **La Solución TrustGraph OS:** Un sistema de **Doble Motor (Dual Engine)** con **Lógica de Cortocircuito (*Short-Circuit*)** que premia la capacidad de pago legítima pero bloquea de forma automática, e inmediata, cualquier intento de fraude topológico, eliminando la posibilidad de error humano por parte del analista.

---

## 2. Arquitectura del Sistema: El Doble Motor (Dual Engine)

TrustGraph OS opera procesando de forma concurrente el mismo conjunto de datos a través de dos motores con responsabilidades independientes:

```mermaid
graph TD
    A[Datos Transaccionales Open Finance] --> B[Módulo Trust-Import: Desidentificación y Hashing]
    B --> C[Motor Cuantitativo: Gig Score]
    B --> D[Motor Topológico: Escudo Antifraude]
    C -->|Calcula Solvencia| E[Score Financiero: 780 pts - Aprobado]
    D -->|Analiza Topología de Red| F{¿Patrón Fan-In Detectado?}
    F -->|Sí: Alarma Crítica| G[LÓGICA DE CORTOCIRCUITO]
    G -->|Anulación Automática| E
    G -->|Bloqueo Vinculante| H[Emisión de Acta ROS y Bloqueo Permanente]
    F -->|No: Red Limpia| I[Aprobación del Crédito]
```

### 2.1 Motor Cuantitativo (Gig Score)
* **Objetivo:** Determinar cuantitativamente la liquidez y capacidad real de pago del solicitante.
* **Fuente de Datos:** Historial transaccional consolidado vía Open Finance (APIs de plataformas como Uber, Rappi, MercadoLibre, Didi, bancos).
* **Salida Visual:** Puntuación normalizada de 300 a 850 puntos, dictamen de grado (ej. Grado A+) y métricas de volatilidad de flujo.

### 2.2 Escudo Antifraude (Motor Topológico)
* **Objetivo:** Identificar la estructura geométrica de las relaciones financieras interbancarias y detectar tipologías de lavado de dinero.
* **Mapeo:** Representación en forma de grafo dirigido donde cada nodo es una cuenta bancaria tokenizada y cada arista es una transferencia con magnitud y velocidad temporal.
* **Patrón Clave Detectado (Fan-In):** Múltiples orígenes transfieren capital hacia cuentas intermediarias (puentes/mulas) que, en una ventana de tiempo comprimida (<24 horas), convergen depositando los fondos de manera masiva en la cuenta del usuario objetivo para simular ingresos recurrentes legítimos.

### 2.3 Lógica de Cortocircuito (*Short-Circuit Logic*)
La jerarquía de seguridad impone una regla categórica:
$$\text{Veredicto Final} = \begin{cases} \text{DENEGADO (Bloqueo AML)}, & \text{si } \text{Alerta Topológica} = \text{VERDADERO} \\ \text{Evaluación Gig Score}, & \text{si } \text{Alerta Topológica} = \text{FALSO} \end{cases}$$

Si el Escudo Topológico detecta una anomalía estructural:
1. **Anulación en Tiempo Real:** El Gig Score positivo (ej. 780) se anula y la interfaz conmuta al estado de **Cortocircuito** en rojo neón.
2. **Cierre de Acciones:** Queda deshabilitada cualquier posibilidad de autorizar el crédito en la interfaz.
3. **Generación de Ficha ROS:** Se genera automáticamente el paquete probatorio para el Reporte de Operación Sospechosa.

---

## 3. Privacidad y Seguridad: Módulo "Trust-Import"

Para cumplir con la legislación de protección de datos personales y operar bajo estándares bancarios internacionales de **Zero-Trust**, TrustGraph OS implementa un proceso de desidentificación de tres vías antes de que cualquier algoritmo evalúe los registros:

| Vía de Protección | Acción Técnica | Impacto en Seguridad |
|---|---|---|
| **1. Sanitización de PII** | Eliminación en memoria de nombres reales, CURP/RFC, correos, teléfonos y domicilios. | El sistema nunca almacena ni despliega información personal identificable. |
| **2. Tokenización Criptográfica** | Conversión unidireccional de números de cuenta (CLABE, tarjetas, identificadores) en hashes irreversibles SHA-256 (`0x7f2a9c...008c1`). | Permite auditar la correlación entre cuentas sin revelar los números reales de cuenta. |
| **3. Memoria Volátil (Zero-Trust)** | El archivo crudo original y los cálculos intermedios en memoria RAM se purgan al emitirse el dictamen final. | Si la terminal sufriera una intrusión física, no existiría persistencia de datos sensibles en disco. |

---

## 4. Cálculos, Variables y Métricas del Sistema

### 4.1 Variables del Motor Cuantitativo (Gig Score)
El Gig Score se calcula a partir de 4 pilares ponderados:

1. **Capacidad de Ahorro y Flujo Neto ($I_{net}$):**
   $$I_{net} = \text{Ingreso Promedio Mensual} - \text{Gastos Operativos Promedio}$$
   *En el caso Demo:* $\$35,420 - \$14,200 = \$21,220 \text{ MXN}$.

2. **Índice de Volatilidad de Ingresos ($V_f$):**
   Mide la desviación estándar de los depósitos quincenales respecto a la media:
   $$V_f = \frac{\sigma_{\text{ingresos}}}{\mu_{\text{ingresos}}} \times 100$$
   *Un valor inferior al 15% (11.8% en Demo) denota alta previsibilidad y estabilidad de ingresos.*

3. **Diversidad de Fuentes Pagadoras ($D_p$):**
   Número de pagadores verificados (ej. Uber Eats, Rappi Pro, Didi Food, Mercado Envíos). Mayor cantidad de pagadores independientes reduce el riesgo de desempleo abrupto.

4. **Ratio Deuda / Capacidad de Pago ($DTI$):**
   $$DTI = \frac{\text{Compromisos Mensuales de Deuda}}{\text{Ingreso Promedio Mensual}} \times 100 = 22.4\% \quad (\text{Nivel Óptimo} < 35\%)$$

*Resultado Ponderado:* **780 / 850 puntos** $\rightarrow$ **Clasificación Grado A+ (Capacidad Aprobada)**.

---

### 4.2 Algoritmo de Detección Topológica (Escudo AML)
El motor de grafos modela la red como un grafo dirigido ponderado $G = (V, E)$, donde:
* $V$: Conjunto de cuentas bancarias tokenizadas (nodos).
* $E$: Conjunto de transferencias directas con atributo de monto ($w$) y marca temporal ($t$).

#### Parámetros Evaluados para la Alerta Fan-In:
1. **Grado de Entrada del Nodo Objetivo ($In\text{-}Degree$):**
   Número de transferencias dirigidas hacia el nodo objetivo procedentes de cuentas puente en una ventana de tiempo reducida:
   $$\text{In-Degree}(v_{target}, \Delta t \le 24\text{ h}) \ge 3$$
2. **Índice de Concentración de Capital ($C_r$):**
   Porcentaje del volumen total recibido que ingresó de forma coordinada a través de nodos no comerciales:
   $$C_r = \frac{\sum w_{\text{puentes}}}{\sum w_{\text{total}}} \times 100 = \frac{\$98,000}{\$112,200} = 87.3\% \quad (\text{Umbral Crítico} > 60\%)$$
3. **Velocidad de Dispersión / Salto ($\Delta t_{hop}$):**
   Tiempo transcurrido desde que las fuentes sin KYC depositaron en las cuentas puente hasta que estas re-enviaron el dinero al objetivo:
   $$\Delta t_{hop} < 2 \text{ horas (Patrón de cuenta mula activa)}$$

Al cumplirse de manera concurrente estas tres condiciones, el algoritmo clasifica la red como **"FAN-IN DE ALTA DENSIDAD"**, disparando la bandera roja crítica y la orden de Cortocircuito.

---

## 5. Guía de Uso Paso a Paso (Flujo Operativo)

### Pantalla 1: Acceso a la Terminal Institucional (Login)
1. **Ubicación:** URL de la aplicación (`http://127.0.0.1:3000/`).
2. **Elementos:**
   * Campo de Identificador de Analista (preconfigurado: `analista.riesgo@banco.com`).
   * Campo de Token Criptográfico de Sesión.
   * Insignia de cumplimiento *Zero-Trust Enclave*.
3. **Acción del Usuario:** Hacer clic en **"Acceder a la Terminal de Riesgos"**.

---

### Pantalla 2: Bandeja de Entrada (Red de Solicitudes)
1. **Propósito:** Monitorear en tiempo real las solicitudes de crédito pendientes y visualizar métricas globales de la cartera.
2. **Tarjetas KPI (Superiores):**
   * **Cola de Auditoría:** Total de expedientes en espera.
   * **Amenazas Detectadas:** Cantidad de patrones topológicos de riesgo activos.
   * **Volumen Evaluado:** Monto total de crédito en proceso de validación.
   * **Latencia de Corte de Riesgo:** Tiempo de respuesta del algoritmo (1.2 s).
3. **Tabla de Solicitudes:**
   * Muestra ID de solicitud (`#REQ-901`, `#REQ-902`, `#REQ-903`, `#REQ-904`), sujeto, ocupación, monto solicitado, categoría de riesgo y estatus.
4. **Acción del Usuario:**
   * Localizar el caso de prueba **`#REQ-902` (Usuario Demo - Gig Worker)** marcado como *Prioridad Alta*.
   * Hacer clic en el botón verde neón **"Auditar Perfil"**.

---

### Pantalla 3: Auditoría de Perfil (Diseño Split-View)
Esta pantalla presenta simultáneamente ambos motores:

#### Panel Izquierdo — Motor Cuantitativo (Gig Score):
* Muestra el score financiero calculado mediante Open Finance: **780 (Capacidad Aprobada)**.
* Desglose de ingresos ($35,420 MXN), gastos, volatilidad (11.8%) y fuentes pagadoras legítimas (Uber, Rappi, Didi).
* Muestra el estado de espera para autorización.

#### Panel Derecho — Escudo Antifraude (Motor Topológico):
* Renderiza el grafo de Vis.js con fondo cibernético y nodos flotantes en física viva (*ForceAtlas2*).
* **Nodos Visibles:**
  * **Nodo Verde (Target):** Cuenta del solicitante `#REQ-902`.
  * **Nodos Ámbar (Puentes Alpha, Beta, Gamma):** Cuentas intermediarias sospechosas.
  * **Nodos Grises (Fuentes 01, 02, 03):** Orígenes de capital sin KYC (P2P / cajeros).
  * **Nodo Azul Celeste:** Plataforma de nómina oficial (Rappi/Uber).

---

### Pantalla 4: Ejecución del Escaneo Topológico y Cortocircuito
1. **Acción del Usuario:** Hacer clic en el botón **"Escanear Red Transaccional"** en la esquina superior del panel derecho.
2. **Proceso del Sistema:**
   * El botón cambia a estado *“Analizando Conexiones Dirigidas...”*.
   * El algoritmo recorre las conexiones hacia atrás (3 niveles de profundidad).
   * Al cumplirse 1.4 segundos, el sistema confirma la presencia del patrón **Fan-In de Alta Densidad**.
3. **Efectos Automáticos de la Lógica de Cortocircuito:**
   * **En el Panel Izquierdo:**
     * La caja del score transmuta instantáneamente de verde a **rojo carmesí neón con pulsación de emergencia**.
     * El número 780 desaparece y es reemplazado por la leyenda **"ANULADO"**.
     * Aparece el dictamen: *“CORTOCIRCUITO DE SEGURIDAD AML: Score cuantitativo anulado por jerarquía de seguridad”*.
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
   * **"Cerrar Dictamen y Volver":** Regresa a la bandeja de solicitudes.

---

### Pantalla 7: Configuración de Parámetros AML
Accesible desde el menú lateral (**"Parámetros del Motor"**):
1. **Sensibilidad del Patrón Fan-In:** Deslizador de 10% a 100% (predeterminado: 85%).
2. **Profundidad Topológica (Saltos/Hops):**
   * *Nivel 1:* Solo pagadores directos.
   * *Nivel 2:* Cuentas puente y primer salto.
   * *Nivel 3:* Red profunda multicanal (*predeterminado*).
3. **Ventana Temporal de Concentración:** Selección entre 12h, 24h o 48h.
4. **Interruptor de Cortocircuito Automático:** Habilita o inhabilita la anulación algorítmica sin intervención humana.
5. **Guardar Reglas del Motor:** Propaga los cambios en tiempo real al evaluador de transacciones.

---

### Pantalla 8: Demostrador del Módulo Trust-Import
Accesible haciendo clic en la insignia **"Trust-Import"** del encabezado superior o desde la barra lateral:
* Muestra el diagrama de arquitectura de 3 pasos (Sanitización PII $\rightarrow$ Tokenización SHA-256 $\rightarrow$ Memoria Volátil).
* Presenta una comparativa en vivo entre el dato bancario real descartado y el nodo tokenizado que opera en el sistema.

---

## 6. Matriz de Estados del Sistema

| Estado | Indicador Header | Estado Gig Score | Estado Grafo | Acción Disponible |
|---|---|---|---|---|
| **IDLE (Inicial)** | Monitoreo Activo (Verde) | 780 pts (Capacidad Aprobada) | Red lista con colores por rol | Presionar "Escanear Red Transaccional" |
| **SCANNING (Procesando)** | Procesando Topología... (Ámbar) | 780 pts (En análisis) | Cálculo de métricas y correlación temporal | Espera de 1.4s |
| **SHORT_CIRCUIT (Alerta)** | Cortocircuito AML Activo (Rojo) | **ANULADO** (Rojo neón) | Fan-In resaltado en rojo neón | Presionar "Emitir Bloqueo y Generar Reporte ROS" |
| **BLOCKED (Dictamen)** | Cortocircuito AML Activo (Rojo) | Bloqueado permanentemente | Nodo Target y Mulas en cuarentena | Consultar o imprimir Reporte Oficial TG-AML-902-X |

---

## 7. Preguntas Frecuentes y Guía de Solución de Problemas

#### ¿Por qué el Gig Score era excelente si el usuario estaba cometiendo fraude?
Porque el motor de crédito tradicional u Open Finance solo analiza montos que entran y salen periódicamente. El fraude moderno simula intencionalmente estabilidad financiera canalizando dinero a través de cuentas mula. Por eso es indispensable el **Escudo Topológico**: detecta *de dónde viene realmente* el dinero y cómo se estructura la red.

#### ¿Puede un analista aprobar manualmente el crédito tras un cortocircuito?
No. El sistema bloquea irrevocablemente la aprobación para cumplir con la política de **Prevención de Error Humano**. El analista solo puede ratificar el bloqueo y emitir el reporte oficial ROS.

#### ¿Cómo reiniciar la simulación para otra demostración?
1. Haz clic en **"Salir"** en la esquina superior derecha o refresca la página (`F5`).
2. Ingresa nuevamente con las credenciales de la terminal.
3. El estado de la simulación regresará a `IDLE` con el Usuario Demo listo para ser auditado nuevamente.

---

*TrustGraph OS — Desarrollado con pasión para la innovación y seguridad financiera en Crevolution 2026.*
