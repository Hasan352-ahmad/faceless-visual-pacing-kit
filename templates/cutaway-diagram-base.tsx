import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export interface DiagramLayer {
  /** Unique identifier for React keying and callout targeting. */
  id: string;
  /** Short technical name shown on the plate or legend. */
  label: string;
  /** Fill color for the extruded isometric slab. */
  color: string;
  /** Stroke color for crisp CAD-style edges. */
  strokeColor?: string;
  /** Relative thickness in pixels (18–60 looks balanced at 1080p). */
  thickness: number;
  /** Extra upward offset in pixels when fully exploded. */
  explodeOffsetY: number;
  /** Optional width/depth scaling (0.35–1.0). */
  scale?: number;
  /** Optional shape silhouette. */
  shape?: "disc" | "plate" | "ring";
}

export interface DiagramCallout {
  /** Layer ID this leader line anchors to. */
  layerId: string;
  /** Callout headline (keep to 1–3 words for 5-second readability). */
  title: string;
  /** Short metric or explanation (3–6 words). */
  detail: string;
  /** Side of the diagram where the label renders. */
  side: "left" | "right";
  /** Frame delay after explodeStartFrame before the label fades in. */
  delayFrames?: number;
}

export interface CutawayDiagramProps {
  title: string;
  subtitle?: string;
  accentColor?: string;
  backgroundColor?: string;
  /** Frame when the assembly begins separating into layers. */
  explodeStartFrame?: number;
  /** Frame when the assembly reaches full cutaway separation. */
  explodeEndFrame?: number;
  /** Toggle blueprint reference grid behind the diagram. */
  showGrid?: boolean;
  /** Toggle cross-section slice line across the front plane. */
  showSectionLine?: boolean;
  layers: DiagramLayer[];
  callouts: DiagramCallout[];
}

/**
 * CutawayDiagramBase
 *
 * Starter Remotion component for labeled mechanical / system cutaway reveals.
 * Designed to fit cleanly inside a 3–5 second visual pacing beat (90–150 frames @ 30fps).
 *
 * Drop this file into your Remotion `src/components/` folder and register it inside
 * a `<Composition />` or sequence beat.
 */
export const CutawayDiagramBase: React.FC<CutawayDiagramProps> = ({
  title,
  subtitle = "ISOMETRIC CUTAWAY // REV 01",
  accentColor = "#F59E0B",
  backgroundColor = "#0C1016",
  explodeStartFrame = 12,
  explodeEndFrame = 54,
  showGrid = true,
  showSectionLine = true,
  layers,
  callouts,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Smooth spring-driven explosion progress (0 = assembled, 1 = exploded)
  const rawProgress = interpolate(
    frame,
    [explodeStartFrame, explodeEndFrame],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const explodeSpring = spring({
    frame: Math.max(0, frame - explodeStartFrame),
    fps,
    config: { damping: 16, stiffness: 90, mass: 0.9 },
  });

  const explode = Math.min(1, Math.max(rawProgress * 0.35 + explodeSpring * 0.65, 0));

  // Gentle camera drift so the frame never feels completely static
  const cameraScale = interpolate(frame, [0, 150], [0.97, 1.03], {
    extrapolateRight: "clamp",
  });
  const headerOpacity = interpolate(frame, [0, 16], [0, 1], {
    extrapolateRight: "clamp",
  });

  const centerX = width * 0.5;
  const baseY = height * 0.61;
  const baseRx = Math.min(width, height) * 0.21;
  const baseRy = baseRx * 0.42;

  // Precompute animated Y position for every layer so callouts track accurately
  const layerPositions = new Map<string, number>();
  let cumulativeStack = 0;

  layers.forEach((layer) => {
    const y = baseY - cumulativeStack - layer.explodeOffsetY * explode;
    layerPositions.set(layer.id, y);
    cumulativeStack += layer.thickness * 0.55;
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor,
        fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
        color: "#F3F4F6",
        overflow: "hidden",
      }}
    >
      {/* Subtle architectural blueprint grid */}
      {showGrid && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `
              linear-gradient(to right, rgba(148, 163, 184, 0.08) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(148, 163, 184, 0.08) 1px, transparent 1px)
            `,
            backgroundSize: "56px 56px",
            maskImage:
              "radial-gradient(circle at center, rgba(0,0,0,0.9) 25%, rgba(0,0,0,0.12) 85%)",
          }}
        />
      )}

      {/* Ambient key glow */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "52%",
          width: width * 0.55,
          height: height * 0.55,
          transform: "translate(-50%, -50%)",
          background: `radial-gradient(circle, ${accentColor}22 0%, transparent 68%)`,
          pointerEvents: "none",
        }}
      />

      {/* Header block */}
      <div
        style={{
          position: "absolute",
          top: 56,
          left: 72,
          opacity: headerOpacity,
          transform: `translateY(${(1 - headerOpacity) * 14}px)`,
        }}
      >
        <div
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 16,
            letterSpacing: "0.14em",
            color: accentColor,
            marginBottom: 8,
            textTransform: "uppercase",
          }}
        >
          {subtitle}
        </div>
        <div
          style={{
            fontSize: 48,
            fontWeight: 700,
            letterSpacing: "-0.02em",
            lineHeight: 1.08,
          }}
        >
          {title}
        </div>
      </div>

      {/* Isometric exploded stack + leader lines */}
      <svg
        viewBox={`0 0 ${width} ${height}`}
        style={{
          width: "100%",
          height: "100%",
          transform: `scale(${cameraScale})`,
          transformOrigin: "center center",
        }}
      >
        {/* Central alignment axis */}
        <line
          x1={centerX}
          y1={baseY - 260}
          x2={centerX}
          y2={baseY + 95}
          stroke={accentColor}
          strokeOpacity={0.35 * explode}
          strokeWidth={1.5}
          strokeDasharray="6 8"
        />

        {/* Render bottom-to-top so upper plates occlude lower ones naturally */}
        {layers.map((layer) => {
          const y = layerPositions.get(layer.id) ?? baseY;
          const s = layer.scale ?? 1;
          const rx = baseRx * s;
          const ry = baseRy * s;
          const h = layer.thickness;
          const stroke = layer.strokeColor ?? "rgba(255,255,255,0.28)";

          if (layer.shape === "plate") {
            const xLeft = centerX - rx;
            const xRight = centerX + rx;
            return (
              <g key={layer.id}>
                {/* Left face */}
                <polygon
                  points={`${xLeft},${y} ${centerX},${y + ry} ${centerX},${y + ry + h} ${xLeft},${y + h}`}
                  fill={layer.color}
                  fillOpacity={0.85}
                  stroke={stroke}
                  strokeWidth={1.5}
                />
                {/* Right face */}
                <polygon
                  points={`${xRight},${y} ${centerX},${y + ry} ${centerX},${y + ry + h} ${xRight},${y + h}`}
                  fill={layer.color}
                  fillOpacity={0.62}
                  stroke={stroke}
                  strokeWidth={1.5}
                />
                {/* Top face */}
                <polygon
                  points={`${centerX},${y - ry} ${xRight},${y} ${centerX},${y + ry} ${xLeft},${y}`}
                  fill={layer.color}
                  stroke={stroke}
                  strokeWidth={1.8}
                />
              </g>
            );
          }

          return (
            <g key={layer.id}>
              {/* Cylinder skirt */}
              <path
                d={`M ${centerX - rx} ${y} L ${centerX - rx} ${y + h} A ${rx} ${ry} 0 0 0 ${centerX + rx} ${y + h} L ${centerX + rx} ${y} Z`}
                fill={layer.color}
                fillOpacity={0.74}
                stroke={stroke}
                strokeWidth={1.5}
              />
              {/* Top ellipse */}
              <ellipse
                cx={centerX}
                cy={y}
                rx={rx}
                ry={ry}
                fill={layer.color}
                stroke={stroke}
                strokeWidth={1.8}
              />
              {/* Inner cutaway bore for ring layers */}
              {layer.shape === "ring" && (
                <ellipse
                  cx={centerX}
                  cy={y}
                  rx={rx * 0.56}
                  ry={ry * 0.56}
                  fill={backgroundColor}
                  stroke={accentColor}
                  strokeOpacity={0.65}
                  strokeWidth={1.5}
                />
              )}
            </g>
          );
        })}

        {/* Optional section-cut indicator line */}
        {showSectionLine && (
          <line
            x1={centerX - baseRx * 1.18}
            y1={baseY + 62}
            x2={centerX + baseRx * 1.18}
            y2={baseY + 62}
            stroke={accentColor}
            strokeOpacity={0.45 * explode}
            strokeWidth={1.5}
            strokeDasharray="10 6"
          />
        )}

        {/* Animated callouts and leader lines */}
        {callouts.map((callout) => {
          const anchorY = layerPositions.get(callout.layerId);
          if (anchorY === undefined) return null;

          const layer = layers.find((l) => l.id === callout.layerId);
          const s = layer?.scale ?? 1;
          const isLeft = callout.side === "left";
          const anchorX = centerX + (isLeft ? -baseRx * s * 0.9 : baseRx * s * 0.9);
          const elbowX = centerX + (isLeft ? -baseRx * 1.45 : baseRx * 1.45);
          const labelX = isLeft ? elbowX - 18 : elbowX + 18;
          const start = explodeStartFrame + (callout.delayFrames ?? 18);

          const lineProgress = interpolate(frame, [start, start + 14], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const textOpacity = interpolate(frame, [start + 8, start + 22], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });

          const currentElbowX = interpolate(lineProgress, [0, 1], [anchorX, elbowX]);

          return (
            <g key={`${callout.layerId}-${callout.title}`}>
              <circle
                cx={anchorX}
                cy={anchorY}
                r={5.5}
                fill={accentColor}
                opacity={lineProgress}
              />
              <line
                x1={anchorX}
                y1={anchorY}
                x2={currentElbowX}
                y2={anchorY}
                stroke={accentColor}
                strokeWidth={2}
                opacity={lineProgress}
              />
              <g opacity={textOpacity}>
                <text
                  x={labelX}
                  y={anchorY - 6}
                  textAnchor={isLeft ? "end" : "start"}
                  fill="#F9FAFB"
                  fontSize={22}
                  fontWeight={700}
                  letterSpacing="0.02em"
                >
                  {callout.title}
                </text>
                <text
                  x={labelX}
                  y={anchorY + 20}
                  textAnchor={isLeft ? "end" : "start"}
                  fill="#94A3B8"
                  fontSize={16}
                  fontFamily="'JetBrains Mono', monospace"
                >
                  {callout.detail}
                </text>
              </g>
            </g>
          );
        })}
      </svg>

      {/* Bottom beat progress indicator (visual pacing bar) */}
      <div
        style={{
          position: "absolute",
          bottom: 36,
          left: 72,
          right: 72,
          height: 3,
          backgroundColor: "rgba(148, 163, 184, 0.2)",
          borderRadius: 99,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${Math.min(100, (frame / 150) * 100)}%`,
            backgroundColor: accentColor,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

/**
 * Ready-to-use example preset: Mechanical Watch Escapement
 */
export const ESCAPEMENT_PRESET: CutawayDiagramProps = {
  title: "Mechanical Escapement",
  subtitle: "WATCH MOVEMENT // 28,800 VPH",
  accentColor: "#F59E0B",
  layers: [
    {
      id: "mainplate",
      label: "Mainplate",
      color: "#334155",
      thickness: 34,
      explodeOffsetY: 0,
      scale: 1.0,
      shape: "plate",
    },
    {
      id: "escape_wheel",
      label: "Escape Wheel",
      color: "#B45309",
      thickness: 22,
      explodeOffsetY: 64,
      scale: 0.72,
      shape: "ring",
    },
    {
      id: "pallet_fork",
      label: "Pallet Fork",
      color: "#475569",
      thickness: 16,
      explodeOffsetY: 122,
      scale: 0.54,
      shape: "disc",
    },
    {
      id: "balance_wheel",
      label: "Balance Wheel",
      color: "#D97706",
      thickness: 20,
      explodeOffsetY: 186,
      scale: 0.86,
      shape: "ring",
    },
  ],
  callouts: [
    {
      layerId: "balance_wheel",
      title: "Balance Wheel",
      detail: "8 BEATS PER SECOND",
      side: "right",
      delayFrames: 12,
    },
    {
      layerId: "escape_wheel",
      title: "Escape Wheel",
      detail: "RELEASES STORED TORQUE",
      side: "left",
      delayFrames: 20,
    },
    {
      layerId: "mainplate",
      title: "Brass Mainplate",
      detail: "RIGID GEAR CHASSIS",
      side: "right",
      delayFrames: 28,
    },
  ],
};
