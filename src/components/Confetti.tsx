import type { ComponentProps, ReactElement } from 'react'

import { useState } from 'react'
import Confetti from 'react-confetti'
import { useWindowSize } from 'react-use'

type ConfettiOptions = ComponentProps<typeof Confetti>

function useConfetti(
  options?: Partial<ConfettiOptions>
): [() => void, ReactElement | null] {
  const { width, height } = useWindowSize()
  const [confetti, setConfetti] = useState<ReactElement | null>(null)

  function createConfetti() {
    const confetti = (
      <Confetti
        width={width}
        height={height}
        recycle={false}
        onConfettiComplete={() => setConfetti(null)}
        {...options}
      />
    )
    setConfetti(confetti)
  }

  return [createConfetti, confetti]
}

export default useConfetti
