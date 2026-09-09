import React, { useEffect, useRef, useState } from 'react';
import { Network, DataSet } from 'vis-network/standalone';
import { 
  ZoomIn, 
  ZoomOut, 
  Maximize2, 
  Filter, 
  ShieldAlert, 
  Play, 
  AlertTriangle,
  Layers,
  Zap,
  ZapOff,
  CheckCircle2
} from 'lucide-react';
import { NetworkNode, NetworkEdge, DetectionState } from '../../types';

interface TopologicalGraphViewerProps {
  nodes: NetworkNode[];
  edges: NetworkEdge[];
  detectionState: DetectionState;
  onScanNetwork: () => void;
  onSelectNode?: (node: NetworkNode | null) => void;
  animationsDisabled?: boolean;
  onToggleAnimations?: () => void;
}

export const TopologicalGraphViewer: React.FC<TopologicalGraphViewerProps> = ({
  nodes,
  edges,
  detectionState,
  onScanNetwork,
  onSelectNode,
  animationsDisabled = false,
  onToggleAnimations,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const networkRef = useRef<Network | null>(null);
  const nodesDataSetRef = useRef<DataSet<any> | null>(null);
  const edgesDataSetRef = useRef<DataSet<any> | null>(null);

  const [isFiltered, setIsFiltered] = useState(false);
  const [selectedNodeInfo, setSelectedNodeInfo] = useState<NetworkNode | null>(null);

  const isShortCircuit = detectionState === 'SHORT_CIRCUIT' || detectionState === 'BLOCKED';
  const isScanning = detectionState === 'SCANNING';

  // Format node for vis-network with corporate blue palette (no neon green)
  const getVisNode = (n: NetworkNode, isThreatDetected: boolean) => {
    let bgColor = '#64748b';
    let borderColor = 'transparent';
    let size = 12;
    let glowColor = '#3b82f6';

    if (n.role === 'target') {
      bgColor = isThreatDetected ? '#ef4444' : '#2563eb';
      glowColor = isThreatDetected ? '#ef4444' : '#3b82f6';
      size = 22;
    } else if (n.role === 'bridge') {
      bgColor = isThreatDetected ? '#ef4444' : '#f59e0b';
      glowColor = isThreatDetected ? '#ef4444' : '#f59e0b';
      size = 14;
    } else if (n.role === 'unverified_source') {
      bgColor = '#64748b';
      glowColor = '#64748b';
      size = 10;
    } else if (n.role === 'legitimate_platform') {
      bgColor = '#0284c7';
      glowColor = '#38bdf8';
      size = 13;
    }

    return {
      id: n.id,
      label: `${n.label}\n[${n.tokenHash.substring(0, 8)}...]`,
      shape: 'dot',
      size: size,
      color: {
        background: bgColor,
        border: borderColor,
        highlight: {
          background: '#ffffff',
          border: glowColor,
        },
      },
      font: {
        color: isThreatDetected && (n.role === 'target' || n.role === 'bridge') ? '#fca5a5' : '#e2e8f0',
        size: 10,
        face: 'JetBrains Mono',
        multi: true,
      },
      shadow: {
        enabled: true,
        color: glowColor,
        size: isThreatDetected && n.role === 'target' ? 22 : 10,
        x: 0,
        y: 0,
      },
      title: `${n.label} | Hash: ${n.tokenHash} | Rol: ${n.role}`,
    };
  };

  // Format edge for vis-network
  const getVisEdge = (e: NetworkEdge, isThreatDetected: boolean) => {
    let edgeColor = 'rgba(100, 116, 139, 0.4)';
    let width = 1.5;

    // Bridge to Target (The Fan-In Convergence)
    if (e.to === 1 && e.isAnomaly) {
      edgeColor = isThreatDetected ? 'rgba(239, 68, 68, 0.85)' : 'rgba(245, 158, 11, 0.7)';
      width = isThreatDetected ? 3.5 : 2.5;
    } else if (e.isAnomaly) {
      edgeColor = isThreatDetected ? 'rgba(239, 68, 68, 0.5)' : 'rgba(245, 158, 11, 0.4)';
      width = 2;
    } else {
      edgeColor = 'rgba(56, 189, 248, 0.5)';
      width = 1.5;
    }

    return {
      id: e.id,
      from: e.from,
      to: e.to,
      width: width,
      color: {
        color: edgeColor,
        highlight: '#ffffff',
        hover: '#ffffff',
      },
      arrows: {
        to: {
          enabled: true,
          scaleFactor: 0.7,
        },
      },
      smooth: {
        enabled: true,
        type: 'continuous',
        roundness: 0.2,
      },
    };
  };

  // Initialize Vis.js Network
  useEffect(() => {
    if (!containerRef.current) return;

    const visNodes = nodes.map((n) => getVisNode(n, isShortCircuit));
    const visEdges = edges.map((e) => getVisEdge(e, isShortCircuit));

    const nodesDataSet = new DataSet(visNodes);
    const edgesDataSet = new DataSet(visEdges);

    nodesDataSetRef.current = nodesDataSet;
    edgesDataSetRef.current = edgesDataSet;

    const data = {
      nodes: nodesDataSet as any,
      edges: edgesDataSet as any,
    };

    // Physics configuration with support for disabled animations / low-resource mode
    const options = {
      physics: animationsDisabled
        ? { enabled: false }
        : {
            solver: 'forceAtlas2Based',
            forceAtlas2Based: {
              gravitationalConstant: -70,
              centralGravity: 0.015,
              springLength: 110,
              springConstant: 0.08,
              damping: 0.4,
              avoidOverlap: 0.5,
            },
            stabilization: {
              iterations: 150,
            },
          },
      interaction: {
        hover: true,
        tooltipDelay: 100,
        zoomSpeed: 0.5,
      },
    };

    const network = new Network(containerRef.current, data, options);
    networkRef.current = network;

    if (animationsDisabled) {
      network.stopSimulation();
    }

    // Handle node selection
    network.on('click', (params) => {
      if (params.nodes && params.nodes.length > 0) {
        const selectedId = params.nodes[0];
        const found = nodes.find((n) => n.id === selectedId) || null;
        setSelectedNodeInfo(found);
        if (onSelectNode) onSelectNode(found);
      } else {
        setSelectedNodeInfo(null);
        if (onSelectNode) onSelectNode(null);
      }
    });

    return () => {
      network.destroy();
      networkRef.current = null;
    };
  }, []);

  // React to dynamic animationsDisabled changes in Vis.js
  useEffect(() => {
    if (!networkRef.current) return;

    if (animationsDisabled) {
      networkRef.current.setOptions({
        physics: { enabled: false },
      });
      networkRef.current.stopSimulation();
    } else {
      networkRef.current.setOptions({
        physics: {
          enabled: true,
          solver: 'forceAtlas2Based',
          forceAtlas2Based: {
            gravitationalConstant: -70,
            centralGravity: 0.015,
            springLength: 110,
            springConstant: 0.08,
            damping: 0.4,
            avoidOverlap: 0.5,
          },
          stabilization: {
            iterations: 150,
          },
        },
      });
      networkRef.current.startSimulation();
    }
  }, [animationsDisabled]);

  // Sync state changes with Vis.js
  useEffect(() => {
    if (!nodesDataSetRef.current || !edgesDataSetRef.current) return;

    // Update node styles based on detection state
    nodes.forEach((n) => {
      const updated = getVisNode(n, isShortCircuit);
      nodesDataSetRef.current?.update(updated);
    });

    edges.forEach((e) => {
      const updated = getVisEdge(e, isShortCircuit);
      edgesDataSetRef.current?.update(updated);
    });

    if (isShortCircuit && networkRef.current) {
      // Focus smoothly on target node, or instantly if animations are disabled
      if (animationsDisabled) {
        networkRef.current.focus(1, { scale: 1.1, animation: false });
      } else {
        networkRef.current.focus(1, {
          scale: 1.1,
          animation: {
            duration: 800,
            easingFunction: 'easeInOutQuad',
          },
        });
      }
    }
  }, [isShortCircuit, animationsDisabled]);

  // Handle Controls
  const handleZoomIn = () => {
    if (networkRef.current) {
      const scale = networkRef.current.getScale();
      networkRef.current.moveTo({
        scale: scale * 1.3,
        animation: animationsDisabled ? false : { duration: 300, easingFunction: 'easeInOutQuad' },
      });
    }
  };

  const handleZoomOut = () => {
    if (networkRef.current) {
      const scale = networkRef.current.getScale();
      networkRef.current.moveTo({
        scale: scale / 1.3,
        animation: animationsDisabled ? false : { duration: 300, easingFunction: 'easeInOutQuad' },
      });
    }
  };

  const handleFit = () => {
    if (networkRef.current) {
      networkRef.current.fit({
        animation: animationsDisabled ? false : { duration: 400, easingFunction: 'easeInOutQuad' },
      });
    }
  };

  const handleToggleFilter = () => {
    if (!nodesDataSetRef.current) return;
    const nextState = !isFiltered;
    setIsFiltered(nextState);

    // Hide legitimate platforms and distant sources to isolate the Fan-In cluster
    if (nextState) {
      nodesDataSetRef.current.update([
        { id: 8, hidden: true },
        { id: 5, hidden: true },
        { id: 6, hidden: true },
        { id: 7, hidden: true },
      ]);
    } else {
      nodesDataSetRef.current.update([
        { id: 8, hidden: false },
        { id: 5, hidden: false },
        { id: 6, hidden: false },
        { id: 7, hidden: false },
      ]);
    }

    if (networkRef.current) {
      networkRef.current.fit({
        animation: animationsDisabled ? false : { duration: 400, easingFunction: 'easeInOutQuad' },
      });
    }
  };

  return (
    <div className="bg-[#0f172a] border border-slate-800 rounded-2xl p-6 flex flex-col shadow-xl relative overflow-hidden">
      {/* Panel Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-3 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-blue-400" />
            <h3 className="text-sm font-bold text-white tracking-wide uppercase font-mono-data">
              Escudo Antifraude (Motor Topológico)
            </h3>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Mapeo de conexiones interbancarias tokenizadas (Zero PII).
          </p>
        </div>

        {/* Scan Button CTA */}
        <div>
          {detectionState === 'IDLE' ? (
            <button
              onClick={onScanNetwork}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs rounded-xl shadow-glow-blue-sm transition-all flex items-center gap-2 cursor-pointer hover:scale-105 active:scale-95"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Escanear Red Transaccional</span>
            </button>
          ) : isScanning ? (
            <div className="px-4 py-2 bg-amber-500/15 border border-amber-500/40 text-amber-300 font-mono-data text-xs rounded-xl flex items-center gap-2">
              <span className="h-3 w-3 rounded-full border-2 border-amber-400 border-t-transparent animate-spin" />
              <span>Analizando Conexiones Dirigidas...</span>
            </div>
          ) : detectionState === 'APPROVED' ? (
            <div className="flex items-center gap-2">
              <span className="px-3.5 py-1.5 bg-emerald-950/40 border border-emerald-500/50 text-emerald-300 text-xs font-mono-data rounded-xl font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                RED AUDITADA // CONEXIONES LIMPIAS
              </span>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <span className="px-3.5 py-1.5 bg-red-950/40 border border-red-500/50 text-red-300 text-xs font-mono-data rounded-xl font-semibold flex items-center gap-2 alert-pulse">
                <ShieldAlert className="w-4 h-4 text-red-400" />
                AMENAZA CONFIRMADA
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Graph Area / Canvas Container */}
      <div className="relative w-full h-[460px] rounded-xl overflow-hidden border border-slate-800 bg-[#070b14]">
        {/* Subtle Cybernet Grid Background */}
        <div className="absolute inset-0 cyber-grid pointer-events-none" />

        {/* Static rendering badge if animations are disabled */}
        {animationsDisabled && (
          <div className="absolute top-3 left-3 bg-amber-500/15 border border-amber-500/30 px-2.5 py-1 rounded-lg text-[10px] font-mono-data text-amber-300 flex items-center gap-1.5 z-10 backdrop-blur-md">
            <ZapOff className="w-3 h-3 text-amber-400" />
            <span>Modo Estático Activo (Física y Animaciones Pausadas)</span>
          </div>
        )}

        {/* Vis.js Canvas */}
        <div ref={containerRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

        {/* Floating Controls Toolbar */}
        <div className="absolute top-3 right-3 flex flex-col gap-1.5 bg-[#0f172a]/95 p-1.5 rounded-xl border border-slate-800 backdrop-blur-md shadow-lg z-10">
          <button
            onClick={handleZoomIn}
            className="p-1.5 hover:bg-slate-800 rounded-lg text-slate-300 hover:text-white transition-colors"
            title="Acercar (Zoom In)"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            onClick={handleZoomOut}
            className="p-1.5 hover:bg-slate-800 rounded-lg text-slate-300 hover:text-white transition-colors"
            title="Alejar (Zoom Out)"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <button
            onClick={handleFit}
            className="p-1.5 hover:bg-slate-800 rounded-lg text-slate-300 hover:text-white transition-colors"
            title="Centrar Red (Fit)"
          >
            <Maximize2 className="w-4 h-4" />
          </button>
          <div className="h-px bg-slate-800 my-0.5" />
          <button
            onClick={handleToggleFilter}
            className={`p-1.5 rounded-lg transition-all ${
              isFiltered
                ? 'bg-red-600 text-white shadow-sm'
                : 'hover:bg-slate-800 text-slate-300 hover:text-white'
            }`}
            title={isFiltered ? 'Restaurar todos los nodos' : 'Aislar Amenaza Fan-In'}
          >
            <Filter className="w-4 h-4" />
          </button>

          {/* Quick toggle inside the graph toolbar */}
          {onToggleAnimations && (
            <>
              <div className="h-px bg-slate-800 my-0.5" />
              <button
                onClick={onToggleAnimations}
                className={`p-1.5 rounded-lg transition-all ${
                  animationsDisabled
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                    : 'hover:bg-slate-800 text-slate-400 hover:text-blue-400'
                }`}
                title={animationsDisabled ? 'Habilitar física interactiva' : 'Detener física y animaciones'}
              >
                {animationsDisabled ? <ZapOff className="w-4 h-4" /> : <Zap className="w-4 h-4" />}
              </button>
            </>
          )}
        </div>

        {/* Legend Overlay */}
        <div className="absolute bottom-3 left-3 bg-[#0f172a]/95 p-3 rounded-xl border border-slate-800 backdrop-blur-md text-[10px] font-mono-data space-y-1.5 z-10 hidden sm:block shadow-lg">
          <div className="text-slate-400 font-semibold mb-1">Topología de Nodos:</div>
          <div className="flex items-center gap-2 text-slate-300">
            <span
              className={`w-2.5 h-2.5 rounded-full ${
                isShortCircuit ? 'bg-red-500' : 'bg-blue-500'
              }`}
            />
            <span>{isShortCircuit ? 'Nodo Target (Comprometido)' : 'Nodo Target (Auditado)'}</span>
          </div>
          <div className="flex items-center gap-2 text-slate-300">
            <span
              className={`w-2.5 h-2.5 rounded-full ${
                isShortCircuit ? 'bg-red-500' : 'bg-amber-500'
              }`}
            />
            <span>Cuentas Puente (Mulas Identificadas)</span>
          </div>
          <div className="flex items-center gap-2 text-slate-300">
            <span className="w-2.5 h-2.5 rounded-full bg-slate-500" />
            <span>Orígenes Externos sin KYC</span>
          </div>
          <div className="flex items-center gap-2 text-slate-300">
            <span className="w-2.5 h-2.5 rounded-full bg-sky-400" />
            <span>Plataforma Gig Oficial (Nómina)</span>
          </div>
        </div>

        {/* Selected Node Details Mini Inspector */}
        {selectedNodeInfo && (
          <div className="absolute top-12 left-3 max-w-xs bg-[#0f172a]/95 p-3.5 rounded-xl border border-slate-800 backdrop-blur-md z-10 text-xs shadow-2xl animate-fadeIn">
            <div className="flex items-center justify-between mb-2 pb-1.5 border-b border-slate-800">
              <span className="font-bold text-white">{selectedNodeInfo.label}</span>
              <span className="text-[10px] font-mono-data px-1.5 py-0.5 rounded bg-slate-900 text-blue-400 border border-slate-800">
                ID #{selectedNodeInfo.id}
              </span>
            </div>
            <div className="space-y-1.5 text-[11px] text-slate-300">
              <div>
                <span className="text-slate-400">Hash SHA-256: </span>
                <span className="font-mono-data text-[10px] text-slate-300">
                  {selectedNodeInfo.tokenHash.substring(0, 16)}...
                </span>
              </div>
              <div>
                <span className="text-slate-400">Institución: </span>
                <span className="text-slate-200">{selectedNodeInfo.institution}</span>
              </div>
              <div>
                <span className="text-slate-400">Flujo Acumulado: </span>
                <span className="font-mono-data text-blue-400 font-semibold">
                  ${selectedNodeInfo.flowAmount.toLocaleString()} MXN
                </span>
              </div>
              <div>
                <span className="text-slate-400">Rol Topológico: </span>
                <span
                  className={`font-semibold ${
                    selectedNodeInfo.role === 'bridge' || selectedNodeInfo.role === 'target'
                      ? 'text-red-400'
                      : 'text-slate-300'
                  }`}
                >
                  {selectedNodeInfo.role}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Critical AML Alert Box upon Short-Circuit */}
      {isShortCircuit && (
        <div className="mt-4 p-4 bg-red-950/40 border border-red-500/50 rounded-xl flex items-start gap-3 alert-pulse">
          <AlertTriangle className="w-5 h-5 text-red-400 shrink-0 mt-0.5 animate-bounce" />
          <div className="text-xs">
            <div className="font-bold text-red-300 font-mono-data">
              ALERTA AML CRÍTICA // PATRÓN FAN-IN DETECTADO
            </div>
            <div className="text-slate-300 mt-1 leading-relaxed">
              Múltiples cuentas sin KYC canalizaron fondos de manera coordinada hacia 3 cuentas puente
              que transfirieron simultáneamente <strong>$98,000 MXN</strong> al nodo objetivo en menos de 24 horas.
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
