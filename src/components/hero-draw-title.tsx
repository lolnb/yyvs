'use client'

import { useEffect, useState } from 'react'
import { DrawLineText } from '@/components/ui/draw-line-text'

type HeroDrawTitleProps = {
  text: string
  compact?: boolean
}

function useHeroFontSize(compact?: boolean) {
  const [fontSize, setFontSize] = useState(compact ? 28 : 36)

  useEffect(() => {
    const update = () => {
      const width = window.innerWidth
      if (compact) {
        setFontSize(width < 640 ? 26 : width < 1024 ? 32 : 38)
        return
      }
      setFontSize(width < 640 ? 30 : width < 1024 ? 44 : 52)
    }
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [compact])

  return fontSize
}

export function HeroDrawTitle({ text, compact }: HeroDrawTitleProps) {
  const fontSize = useHeroFontSize(compact)

  return (
    <h1 className="hero-title">
      <DrawLineText
        key={`${text}-${fontSize}`}
        className="hero-draw-text mx-auto font-medium"
        text={text}
        color="#f5f5f7"
        fontSize={fontSize}
        strokeWidth={0.85}
        letterSpacing={1}
        wordSpacing={Math.round(fontSize * 0.28)}
        oneByOne={false}
        afterFill
      />
    </h1>
  )
}
