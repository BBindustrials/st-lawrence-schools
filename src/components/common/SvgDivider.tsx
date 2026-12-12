type SvgDividerProps = {
    position?: "top" | "bottom";
    color?: string;
    flip?: boolean;
  };
  
  export default function SvgDivider({
    position = "bottom",
    color = "var(--color-white)",
    flip = false,
  }: SvgDividerProps) {
    return (
      <div 
        className={`svg-divider svg-divider--${position}`} 
        style={{ 
          transform: flip ? "scaleX(-1)" : "none",
          color: color
        }}
        aria-hidden="true"
      >
        <svg 
          viewBox="0 0 1440 320" 
          preserveAspectRatio="none" 
          fill="currentColor"
          style={{ 
            display: "block", 
            width: "100%", 
            height: "200px", 
            minHeight: "100px" 
          }}
        >
          <path d="M0,320 L0,220 C 700,220 1200,0 1440,0 L1440,320 Z" />
        </svg>
      </div>
    );
  }