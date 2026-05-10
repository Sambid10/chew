import { useCallback, useRef, useState } from "react"
import gsap from "gsap"

const STAGGER_CONFIG = {
    amount: 0.5,
    from: "random" as const,
}

const BLOCK_TWEEN = {
    duration: 0.05,
    ease: "power2.inOut",
}

interface UseSlideNavOptions {
    total: number
    blocksRef: React.RefObject<HTMLDivElement[]>
}

export function useSlideNav({ total, blocksRef }: UseSlideNavOptions) {
    const [current, setCurrent] = useState(0)
    const [isExiting, setIsExiting] = useState(false)

    const currentRef = useRef(0)
    const isAnimating = useRef(false)

    const goTo = useCallback(
        (next: number) => {
            if (
                isAnimating.current ||
                next === currentRef.current ||
                next < 0 ||
                next >= total
            )
                return

            isAnimating.current = true
            setIsExiting(true)

            const tweenIn = gsap.to(blocksRef.current, {
                opacity: 1,
                delay: 0.6,
                stagger: STAGGER_CONFIG,
                ...BLOCK_TWEEN,
                onComplete: () => {
                    currentRef.current = next
                    setCurrent(next)
                    setIsExiting(false)

                    gsap.to(blocksRef.current, {
                        opacity: 0,
                        stagger: STAGGER_CONFIG,
                        ...BLOCK_TWEEN,
                        onComplete: () => {
                            isAnimating.current = false
                        },
                    })
                },
            })

            return () => tweenIn.kill()
        },
        [blocksRef, total]
    )

    return { current, currentRef, isExiting, goTo }
}