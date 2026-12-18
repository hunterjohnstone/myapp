import type { ReactNode } from 'react'
import Link from 'next/link'

const variants = {
  primary: 'bg-ink text-salt hover:bg-jacaranda hover:text-white',
  secondary: 'bg-white text-ink hover:bg-ink hover:text-salt',
} as const

const sizes = {
  md: 'h-11 px-4 text-[0.9375rem] max-[359px]:px-3 max-[359px]:text-sm sm:px-5 md:h-10',
  lg: 'h-12 px-5 text-base sm:px-6',
} as const

type Props = {
  href: string
  children: ReactNode
  variant?: keyof typeof variants
  size?: keyof typeof sizes
}

/** The pill's look, for the few buttons that aren't links. */
export function pillClass(
  variant: keyof typeof variants = 'primary',
  size: keyof typeof sizes = 'lg',
) {
  return `inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold transition-[background-color,color,transform] duration-200 active:scale-95 ${variants[variant]} ${sizes[size]}`
}

export function PillLink({ href, children, variant = 'primary', size = 'lg' }: Props) {
  const className = pillClass(variant, size)

  if (href.startsWith('/')) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    )
  }

  const external = href.startsWith('http')
  return (
    <a
      href={href}
      className={className}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
    >
      {children}
    </a>
  )
}
