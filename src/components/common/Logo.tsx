type LogoProps = {
  className?: string
}

export default function Logo({ className = 'h-8 w-8' }: LogoProps) {
  return (
    <img
      src="/hiresense_ai_logo.svg"
      alt="HireSense AI"
      className={className}
    />
  )
}