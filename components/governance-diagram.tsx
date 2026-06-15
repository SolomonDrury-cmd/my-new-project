'use client'

import { motion } from 'framer-motion'

const nodes = [
  { id: 'audit',    label: 'Audit Readiness',   x: 200, y: 200, r: 40, primary: true },
  { id: 'security', label: 'Security Controls',  x: 200, y: 60,  r: 30, primary: false },
  { id: 'gov',      label: 'Governance',         x: 80,  y: 270, r: 30, primary: false },
  { id: 'docs',     label: 'Documentation',      x: 320, y: 270, r: 30, primary: false },
  { id: 'assess',   label: 'Assessment',         x: 200, y: 355, r: 30, primary: false },
]

const edges = [
  ['audit', 'security'],
  ['audit', 'gov'],
  ['audit', 'docs'],
  ['audit', 'assess'],
  ['security', 'gov'],
  ['security', 'docs'],
  ['gov', 'assess'],
  ['docs', 'assess'],
]

function getNode(id: string) {
  return nodes.find((n) => n.id === id)!
}

export function GovernanceDiagram() {
  return (
    <div className="flex items-center justify-center w-full">
      <svg
        viewBox="0 0 400 420"
        className="w-full max-w-[380px]"
        aria-hidden="true"
      >
        {/* Edges */}
        {edges.map(([a, b], i) => {
          const na = getNode(a)
          const nb = getNode(b)
          return (
            <motion.line
              key={`${a}-${b}`}
              x1={na.x} y1={na.y}
              x2={nb.x} y2={nb.y}
              stroke="#CBD5E1"
              strokeWidth="1"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0.3, 0.7, 0.3] }}
              transition={{
                delay: i * 0.15,
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          )
        })}

        {/* Nodes */}
        {nodes.map((node, i) => (
          <g key={node.id}>
            {/* Outer pulse ring for primary node */}
            {node.primary && (
              <motion.circle
                cx={node.x}
                cy={node.y}
                r={node.r + 10}
                fill="none"
                stroke="#D4AF37"
                strokeWidth="1"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: [0, 0.4, 0], scale: [0.9, 1.2, 0.9] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                style={{ originX: `${node.x}px`, originY: `${node.y}px` }}
              />
            )}

            {/* Node circle */}
            <motion.circle
              cx={node.x}
              cy={node.y}
              r={node.r}
              fill={node.primary ? '#0F172A' : 'white'}
              stroke={node.primary ? '#D4AF37' : '#CBD5E1'}
              strokeWidth={node.primary ? 1.5 : 1}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 + 0.2, duration: 0.5 }}
            />

            {/* Label inside node */}
            <motion.text
              x={node.x}
              y={node.y}
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize={node.primary ? 8 : 7}
              fontFamily="var(--font-inter-tight), sans-serif"
              fontWeight={node.primary ? '600' : '500'}
              fill={node.primary ? '#D4AF37' : '#64748B'}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.1 + 0.4 }}
            >
              {/* Split long labels into two lines */}
              {node.label.includes(' ') ? (
                <>
                  <tspan x={node.x} dy="-5">{node.label.split(' ')[0]}</tspan>
                  <tspan x={node.x} dy="10">{node.label.split(' ').slice(1).join(' ')}</tspan>
                </>
              ) : (
                node.label
              )}
            </motion.text>
          </g>
        ))}
      </svg>
    </div>
  )
}
