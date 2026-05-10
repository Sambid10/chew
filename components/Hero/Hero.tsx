"use client"

import { useEffect, useState, useRef, useCallback } from "react"
import gsap from "gsap"

import Slide1 from "../Slide1"
import Slide2 from "../Slide2"
import Slide3 from "../Slide3"

const colors = ["#092d0b"]
const slideComponents = [Slide1, Slide2, Slide3]
const BLOCKSIZE = 60

export default function Hero() {
    const [displayed, setDisplayed] = useState(0)
    const [heroDone, setHeroDone] = useState(false)
    const [isExiting, setIsExiting] = useState(false)

    const transitionGridRef = useRef<HTMLDivElement>(null)
    const blockRef = useRef<HTMLDivElement[]>([])
    const isAnimating = useRef(false)
    const displayedRef = useRef(0)

    const createTransitionGrid = () => {
        if (!transitionGridRef.current) return

        const container = transitionGridRef.current

        container.innerHTML = ""
        blockRef.current = []

        const col = Math.ceil(window.innerWidth / BLOCKSIZE)
        const row = Math.ceil(window.innerHeight / BLOCKSIZE) + 1

        const offSetX = (window.innerWidth - col * BLOCKSIZE) / 2
        const offSetY = (window.innerHeight - row * BLOCKSIZE) / 2

        for (let r = 0; r < row; r++) {
            for (let c = 0; c < col; c++) {
                const block = document.createElement("div")

                block.style.cssText = `
                    width:${BLOCKSIZE}px;
                    height:${BLOCKSIZE}px;
                    position:absolute;
                    left:${c * BLOCKSIZE + offSetX}px;
                    top:${r * BLOCKSIZE + offSetY}px;
                    background:${colors[0]};
                `

                container.appendChild(block)
                blockRef.current.push(block)
            }
        }

        gsap.set(blockRef.current, { opacity: 0 })
    }

    useEffect(() => {
        createTransitionGrid()

        window.addEventListener("resize", createTransitionGrid)

        return () => {
            window.removeEventListener("resize", createTransitionGrid)
        }
    }, [])

    const goTo = useCallback((next: number) => {
        if (isAnimating.current) return

        if (
            next === displayedRef.current ||
            next < 0 ||
            next >= slideComponents.length
        ) {
            return
        }

        isAnimating.current = true
        setIsExiting(true)

        const tweenIn = gsap.to(blockRef.current, {
            opacity: 1,
            duration: 0.05,
            delay: 0.6,
            ease: "power2.inOut",
            stagger: {
                amount: 0.5,
                from: "random",
            },

            onComplete: () => {
                displayedRef.current = next
                setDisplayed(next)
                setIsExiting(false)

                gsap.to(blockRef.current, {
                    opacity: 0,
                    duration: 0.05,
                    ease: "power2.inOut",
                    stagger: {
                        amount: 0.5,
                        from: "random",
                    },

                    onComplete: () => {
                        isAnimating.current = false
                    },
                })
            },
        })

        return () => tweenIn.kill()
    }, [])

    useEffect(() => {
        const listener = (e: WheelEvent) => {
            const current = displayedRef.current
            const isLast = current === slideComponents.length - 1

            // Leave hero section
            if (isLast && e.deltaY > 0) {
                document.body.style.overflow = "auto"

                setHeroDone(true)

                window.scrollTo({
                    top: window.innerHeight,
                    behavior: "smooth",
                })

                return
            }

            e.preventDefault()

            const next =
                e.deltaY > 0
                    ? Math.min(current + 1, slideComponents.length - 1)
                    : Math.max(current - 1, 0)

            goTo(next)
        }

        const handleScroll = () => {
            // Re-enter hero when back at top
            if (heroDone && window.scrollY <= 10) {
                window.scrollTo(0, 0)

                setHeroDone(false)

                document.body.style.overflow = "hidden"
            }
        }

        if (!heroDone) {
            document.body.style.overflow = "hidden"

            window.addEventListener("wheel", listener, {
                passive: false,
            })
        }

        window.addEventListener("scroll", handleScroll)

        return () => {
            window.removeEventListener("wheel", listener)
            window.removeEventListener("scroll", handleScroll)

            document.body.style.overflow = "auto"
        }
    }, [goTo, heroDone])

    const SlideComponent = slideComponents[displayed]

    return (
        <div
            className={`w-screen h-screen overflow-hidden transition-none ${
                heroDone
                    ? "relative"
                    : "fixed top-0 left-0 z-50"
            }`}
        >
            <SlideComponent isExiting={isExiting} />

            <div
                ref={transitionGridRef}
                className="fixed top-0 left-0 w-full h-full overflow-hidden z-[10000] pointer-events-none"
            />
        </div>
    )
}