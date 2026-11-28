import { cn } from "@/lib/utils";
import type { Project } from "@/lib/site";

const mono = "var(--font-geist-mono), ui-monospace, monospace";

function Frame({
  label,
  children,
  className,
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative h-full w-full overflow-hidden rounded-2xl border border-border bg-surface",
        className,
      )}
    >
      <div className="grid-bg absolute inset-0 opacity-70" aria-hidden="true" />
      <div
        className="absolute inset-0 bg-[radial-gradient(90%_80%_at_80%_0%,var(--accent-soft),transparent_65%)]"
        aria-hidden="true"
      />
      <div className="relative flex items-center justify-between border-b border-border/80 px-4 py-2.5">
        <span className="font-mono text-[0.55rem] uppercase tracking-[0.2em] text-muted-foreground">
          {label}
        </span>
        <span className="flex items-center gap-1.5">
          <span className="size-1.5 rounded-full bg-accent/70" />
          <span className="size-1.5 rounded-full bg-foreground/15" />
          <span className="size-1.5 rounded-full bg-foreground/15" />
        </span>
      </div>
      <div className="relative h-[calc(100%-2.6rem)] w-full">{children}</div>
    </div>
  );
}

function AgentsVisual() {
  return (
    <svg
      viewBox="0 0 480 320"
      className="h-full w-full"
      role="img"
      aria-label="Diagram of a main planner agent delegating research to two subagents that call a web search tool"
    >
      <defs>
        <linearGradient id="agentMain" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.16" />
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.03" />
        </linearGradient>
      </defs>

      <g stroke="var(--border)" strokeWidth="1" fill="none">
        <path d="M240 116 C 240 150, 130 150, 130 190" />
        <path d="M240 116 C 240 150, 350 150, 350 190" />
        <path d="M130 248 C 130 274, 240 268, 240 286" />
        <path d="M350 248 C 350 274, 240 268, 240 286" />
      </g>
      <g stroke="var(--accent)" strokeWidth="1.2" fill="none" opacity="0.55">
        <path d="M240 116 C 240 150, 130 150, 130 190" className="animate-dash" />
        <path d="M240 116 C 240 150, 350 150, 350 190" className="animate-dash" />
      </g>

      <g>
        <rect
          x="165"
          y="58"
          width="150"
          height="58"
          rx="12"
          fill="url(#agentMain)"
          stroke="var(--accent)"
          strokeOpacity="0.5"
        />
        <circle cx="183" cy="76" r="3" fill="var(--accent)" />
        <text x="193" y="79" fontFamily={mono} fontSize="7.5" letterSpacing="1.2" fill="var(--muted-foreground)">
          PLANNER AGENT
        </text>
        <text x="183" y="99" fontFamily={mono} fontSize="10" fill="var(--foreground)">
          Synthesise plan
        </text>
      </g>

      {[
        { x: 55, label: "SUBAGENT 01", sub: "Venue research" },
        { x: 275, label: "SUBAGENT 02", sub: "Vendor research" },
      ].map((agent) => (
        <g key={agent.label}>
          <rect
            x={agent.x}
            y="190"
            width="150"
            height="58"
            rx="12"
            fill="var(--surface-2)"
            stroke="var(--border)"
          />
          <circle cx={agent.x + 18} cy="208" r="3" fill="var(--foreground)" opacity="0.3" />
          <text
            x={agent.x + 28}
            y="211"
            fontFamily={mono}
            fontSize="7.5"
            letterSpacing="1.2"
            fill="var(--muted-foreground)"
          >
            {agent.label}
          </text>
          <text
            x={agent.x + 18}
            y="231"
            fontFamily={mono}
            fontSize="10"
            fill="var(--foreground)"
          >
            {agent.sub}
          </text>
        </g>
      ))}

      <g>
        <rect
          x="178"
          y="270"
          width="124"
          height="30"
          rx="15"
          fill="var(--surface-2)"
          stroke="var(--accent)"
          strokeOpacity="0.4"
        />
        <circle cx="196" cy="285" r="3" fill="var(--accent)" />
        <text x="206" y="288" fontFamily={mono} fontSize="9" fill="var(--foreground)">
          Tavily web search
        </text>
      </g>

      <text x="24" y="34" fontFamily={mono} fontSize="7.5" letterSpacing="1.6" fill="var(--muted-foreground)">
        AGENT ORCHESTRATION
      </text>
    </svg>
  );
}

function FlightVisual() {
  return (
    <svg
      viewBox="0 0 480 320"
      className="h-full w-full"
      role="img"
      aria-label="Flight search interface with a route arc and a fare estimate chart"
    >
      <text x="28" y="34" fontFamily={mono} fontSize="7.5" letterSpacing="1.6" fill="var(--muted-foreground)">
        FARE COMPARISON
      </text>

      <g>
        <rect x="28" y="52" width="196" height="42" rx="10" fill="var(--surface-2)" stroke="var(--border)" />
        <text x="44" y="70" fontFamily={mono} fontSize="7" letterSpacing="1.2" fill="var(--muted-foreground)">
          FROM
        </text>
        <text x="44" y="84" fontFamily={mono} fontSize="11" fill="var(--foreground)">
          BOM
        </text>
        <path d="M120 73 h44" stroke="var(--border)" strokeWidth="1" strokeDasharray="3 4" />
        <circle cx="142" cy="73" r="2.5" fill="var(--accent)" />
        <text x="176" y="70" fontFamily={mono} fontSize="7" letterSpacing="1.2" fill="var(--muted-foreground)">
          TO
        </text>
        <text x="176" y="84" fontFamily={mono} fontSize="11" fill="var(--foreground)">
          DEL
        </text>
      </g>

      <g>
        <rect x="236" y="52" width="216" height="42" rx="10" fill="var(--surface-2)" stroke="var(--border)" />
        <text x="252" y="70" fontFamily={mono} fontSize="7" letterSpacing="1.2" fill="var(--muted-foreground)">
          DEPART
        </text>
        <text x="252" y="84" fontFamily={mono} fontSize="11" fill="var(--foreground)">
          12 MAR 2026
        </text>
        <rect x="404" y="64" width="34" height="18" rx="9" fill="var(--accent)" fillOpacity="0.14" stroke="var(--accent)" strokeOpacity="0.4" />
        <text x="412" y="76" fontFamily={mono} fontSize="7" fill="var(--accent)">
          GO
        </text>
      </g>

      <path
        d="M60 150 C 150 96, 330 96, 420 150"
        fill="none"
        stroke="var(--accent)"
        strokeOpacity="0.45"
        strokeWidth="1.4"
        strokeDasharray="5 6"
        className="animate-dash"
      />
      <circle cx="60" cy="150" r="3.5" fill="var(--foreground)" />
      <circle cx="420" cy="150" r="3.5" fill="var(--accent)" />
      <g transform="translate(240 108)">
        <path d="M0 6 L12 0 L7 8 L12 10 Z" fill="var(--accent)" />
      </g>

      <g>
        <rect x="28" y="190" width="424" height="104" rx="12" fill="var(--surface-2)" stroke="var(--border)" />
        <text x="44" y="211" fontFamily={mono} fontSize="7.5" letterSpacing="1.4" fill="var(--muted-foreground)">
          RANDOM FOREST FARE ESTIMATE
        </text>
        {[24, 38, 30, 46, 34, 52, 40].map((height, index) => (
          <rect
            key={index}
            x={50 + index * 27}
            y={286 - height}
            width="13"
            height={height}
            rx="3"
            fill={index === 5 ? "var(--accent)" : "var(--foreground)"}
            fillOpacity={index === 5 ? 0.85 : 0.14}
          />
        ))}
        <path d="M44 286 h392" stroke="var(--border)" />
        <text
          x="436"
          y="211"
          textAnchor="end"
          fontFamily={mono}
          fontSize="7"
          letterSpacing="0.6"
          fill="var(--muted-foreground)"
        >
          SQLITE → API → JSON
        </text>
      </g>
    </svg>
  );
}

function NluVisual() {
  return (
    <svg
      viewBox="0 0 480 320"
      className="h-full w-full"
      role="img"
      aria-label="A user message being classified into a structured intent and entities, with evaluation metrics"
    >
      <text x="28" y="34" fontFamily={mono} fontSize="7.5" letterSpacing="1.6" fill="var(--muted-foreground)">
        INTENT CLASSIFICATION
      </text>

      <g>
        <rect x="28" y="52" width="300" height="40" rx="12" fill="var(--surface-2)" stroke="var(--border)" />
        <text x="44" y="70" fontFamily={mono} fontSize="7" letterSpacing="1.2" fill="var(--muted-foreground)">
          USER MESSAGE
        </text>
        <text x="44" y="84" fontFamily={mono} fontSize="10.5" fill="var(--foreground)">
          &quot;Book a flight to Delhi tomorrow&quot;
        </text>
      </g>

      <g>
        <rect x="356" y="52" width="96" height="40" rx="12" fill="var(--accent)" fillOpacity="0.1" stroke="var(--accent)" strokeOpacity="0.4" />
        <text x="370" y="70" fontFamily={mono} fontSize="7" letterSpacing="1.2" fill="var(--muted-foreground)">
          MODEL
        </text>
        <text x="370" y="84" fontFamily={mono} fontSize="9" fill="var(--accent)">
          LLaMA 3.1
        </text>
      </g>

      <path d="M178 92 v22" stroke="var(--accent)" strokeWidth="1.2" strokeDasharray="4 4" className="animate-dash" />
      <circle cx="178" cy="114" r="2" fill="var(--accent)" />

      <g>
        <rect x="28" y="122" width="424" height="106" rx="12" fill="var(--surface-2)" stroke="var(--border)" />
        <text x="44" y="143" fontFamily={mono} fontSize="7" letterSpacing="1.2" fill="var(--muted-foreground)">
          STRUCTURED OUTPUT
        </text>
        <text x="44" y="166" fontFamily={mono} fontSize="10" fill="var(--foreground)">
          intent
        </text>
        <text x="112" y="166" fontFamily={mono} fontSize="10" fill="var(--accent)">
          &quot;book_flight&quot;
        </text>
        <text x="44" y="186" fontFamily={mono} fontSize="10" fill="var(--foreground)">
          confidence
        </text>
        <rect x="140" y="178" width="150" height="7" rx="3.5" fill="var(--foreground)" fillOpacity="0.1" />
        <rect x="140" y="178" width="132" height="7" rx="3.5" fill="var(--accent)" fillOpacity="0.8" />
        <text x="44" y="206" fontFamily={mono} fontSize="10" fill="var(--foreground)">
          entities
        </text>
        <rect x="122" y="195" width="62" height="18" rx="9" fill="var(--accent)" fillOpacity="0.1" stroke="var(--accent)" strokeOpacity="0.35" />
        <text x="133" y="207" fontFamily={mono} fontSize="8" fill="var(--accent)">
          Delhi
        </text>
        <rect x="192" y="195" width="70" height="18" rx="9" fill="var(--accent)" fillOpacity="0.1" stroke="var(--accent)" strokeOpacity="0.35" />
        <text x="203" y="207" fontFamily={mono} fontSize="8" fill="var(--accent)">
          tomorrow
        </text>
        <text x="300" y="206" fontFamily={mono} fontSize="7.5" fill="var(--muted-foreground)">
          10 intents
        </text>
      </g>

      <g>
        {["ACC", "PREC", "REC", "F1"].map((metric, index) => (
          <g key={metric}>
            <text
              x={38 + index * 106}
              y="252"
              fontFamily={mono}
              fontSize="7"
              letterSpacing="1.2"
              fill="var(--muted-foreground)"
            >
              {metric}
            </text>
            <rect x={38 + index * 106} y="260" width="86" height="5" rx="2.5" fill="var(--foreground)" fillOpacity="0.1" />
            <rect
              x={38 + index * 106}
              y="260"
              width={[74, 68, 80, 71][index]}
              height="5"
              rx="2.5"
              fill="var(--accent)"
              fillOpacity="0.7"
            />
          </g>
        ))}
        <text x="28" y="298" fontFamily={mono} fontSize="7" letterSpacing="1.4" fill="var(--muted-foreground)">
          EVALUATED WITH SCIKIT-LEARN
        </text>
      </g>
    </svg>
  );
}

const labels: Record<Project["visual"], string> = {
  agents: "SYSTEM MAP / 01",
  flight: "SYSTEM MAP / 02",
  nlu: "SYSTEM MAP / 03",
};

export function ProjectVisual({
  visual,
  className,
}: {
  visual: Project["visual"];
  className?: string;
}) {
  return (
    <Frame label={labels[visual]} className={className}>
      {visual === "agents" && <AgentsVisual />}
      {visual === "flight" && <FlightVisual />}
      {visual === "nlu" && <NluVisual />}
    </Frame>
  );
}
