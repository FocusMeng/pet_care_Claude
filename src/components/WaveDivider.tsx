interface WaveDividerProps {
  bg: string
  fill: string
  path: string
}

export default function WaveDivider({ bg, fill, path }: WaveDividerProps) {
  return (
    <div className="wave-divider" style={{ background: bg }}>
      <svg
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d={path} fill={fill} />
      </svg>
    </div>
  )
}
