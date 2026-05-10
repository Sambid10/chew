"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import Tilt from "react-parallax-tilt"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"

gsap.registerPlugin(useGSAP)

interface TitleProps {
  text: string[]
  className?: string
  isExiting?: boolean
}

function Title({ text, className, isExiting }: TitleProps) {
  const ref = useRef<HTMLHeadingElement>(null)
  const lines = Array.isArray(text) ? text : [text]

  // enter
  useGSAP(
    () => {
      const letters = ref.current?.querySelectorAll(".letter")
      if (!letters?.length) return

      gsap.fromTo(
        letters,
        { yPercent: 100, opacity: 0, filter: "blur(8px)" },
        {
          yPercent: 0,
          opacity: 1,
          filter: "blur(0px)",
          duration: 0.8,
          ease: "power4.out",
          stagger: 0.025,
          delay: 0.5,
        }
      )
    },
    { scope: ref }
  )

  // exit
  useEffect(() => {
    if (!isExiting) return
    const letters = ref.current?.querySelectorAll(".letter")
    if (!letters?.length) return

    gsap.to(letters, {
      yPercent: 100,
      opacity: 0,
      filter: "blur(8px)",
      duration: 0.5,
      ease: "power3.in",
      stagger: 0.02,
    })
  }, [isExiting])

  return (
    <h1
      ref={ref}
      className={`uppercase text-[#092d0b] leading-none ${className}`}
    >
      {lines.map((line, li) => (
        <span key={li} className="flex justify-center flex-wrap overflow-hidden">
          {line.split("").map((char, i) => (
            <span key={i} className="overflow-hidden inline-block">
              <span
                className="letter inline-block"
                style={{ whiteSpace: char === " " ? "pre" : "normal" }}
              >
                {char === " " ? "\u00A0" : char}
              </span>
            </span>
          ))}
        </span>
      ))}
    </h1>
  )
}

interface Slide1Props {
  isExiting?: boolean
}

export default function Slide1({ isExiting }: Slide1Props) {
  const uiRef = useRef<HTMLDivElement>(null)
  const mountainsRef = useRef<HTMLDivElement>(null)
  const backgroundWrapRef = useRef<HTMLDivElement>(null)

  // enter background — animate the wrapper div, not the image
  useGSAP(
    () => {
      if (!backgroundWrapRef.current) return

      gsap.fromTo(
        backgroundWrapRef.current,
        { scale: 1.5, opacity: 1 },
        {
          scale: 1,
          opacity: 1,
          duration: 1.5,
          ease: "power3.out",
          delay: 0,
        }
      )
    },
    { scope: backgroundWrapRef }
  )
  // exit background
  useEffect(() => {
    if (!isExiting) return
    if (!backgroundWrapRef.current) return

    gsap.to(backgroundWrapRef.current, {
      scale: 1.5,
      opacity: 1,
      duration: 1.5,
      ease: "power3.in",
    })
  }, [isExiting])

  // enter mountains
  useGSAP(
    () => {
      const mountains = mountainsRef.current?.querySelectorAll(".mountain")
      if (!mountains?.length) return

      gsap.fromTo(
        mountains,
        { yPercent: 18, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.1,
          ease: "power3.out",
          stagger: 0.07,
          delay: 0.2,
        }
      )
    },
    { scope: mountainsRef }
  )

  // exit mountains
  useEffect(() => {
    if (!isExiting) return
    const mountains = mountainsRef.current?.querySelectorAll(".mountain")
    if (!mountains?.length) return

    gsap.to(mountains, {
      yPercent: 100,
      opacity: 1,
      duration: 1,
      ease: "power2.in",
      stagger: 0.05,
    })
  }, [isExiting])

  // enter buttons
  useGSAP(
    () => {
      const buttons = uiRef.current?.querySelectorAll("button")
      if (!buttons?.length) return

      gsap.fromTo(
        buttons,
        { yPercent: 20, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.6,
          ease: "power3.out",
          stagger: 0.08,
          delay: 0.4,
        }
      )
    },
    { scope: uiRef }
  )

  // exit buttons
  useEffect(() => {
    if (!isExiting) return
    const buttons = uiRef.current?.querySelectorAll("button")
    if (!buttons?.length) return

    gsap.to(buttons, {
      yPercent: 20,
      opacity: 0,
      duration: 0.4,
      ease: "power2.in",
      stagger: 0.06,
    })
  }, [isExiting])

  // parallax — background wrapper gets translate only (no scale conflict),
  // mountains get Y only, everything else gets full X/Y/Z
  useEffect(() => {
    const parallaxEls = document.querySelectorAll<HTMLElement>(".parallax")

    const handleMouseMove = (e: MouseEvent) => {
      const xValue = e.clientX - window.innerWidth / 2
      const yValue = e.clientY - window.innerHeight / 2

      parallaxEls.forEach((el) => {
        const speedx = parseFloat(el.dataset.speedx || "0")
        const speedy = parseFloat(el.dataset.speedy || "0")
        const speedz = parseFloat(el.dataset.speedz || "0")
        const isMountain = el.classList.contains("mountain")
        const isBackground = el.classList.contains("background")

        if (isMountain) {
          // Y only — preserve GSAP's yPercent by using just translateY
          el.style.transform = `translateY(${yValue * speedy}px)`
        } else if (isBackground) {
          // translate only — GSAP owns scale, we only add translation on the wrapper
          el.style.transform = `translate3d(${xValue * speedx}px, ${yValue * speedy}px, 0px)`
        } else {
          const rect = el.getBoundingClientRect()
          const elCenterX = rect.left + rect.width / 2
          const isLeft = elCenterX < window.innerWidth / 2 ? 1 : -1
          const zValue = (e.clientX - elCenterX) * speedz * isLeft
          el.style.transform = `translate3d(${xValue * speedx}px, ${yValue * speedy}px, ${zValue}px)`
        }
      })
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <div className="relative h-dvh w-dvw overflow-hidden">
      <Tilt
        transitionEasing="cubic-bezier(0.5, 1, 0.89, 1)"
        tiltMaxAngleX={5}
        tiltMaxAngleY={5}
        perspective={6000}
        className="relative h-screen w-screen z-20"
      >
        <div ref={uiRef} className="absolute inset-0 flex flex-col z-50 gap-18 items-center justify-center -mt-24">
          <div className="flex flex-col items-center justify-center gap-8">
            <button className="px-4 py-2 bg-white text-black cursor-pointer">
              <h1 className="font-semibold text-sm">Porte 1</h1>
            </button>
            <Title
              text={["Slide 1"]}
              className="text-[8rem] md:text-[10rem]"
              isExiting={isExiting}
            />
          </div>

          <button
            className="px-12 py-5 bg-[#092d0b] cursor-pointer"
            style={{ boxShadow: "0 4px 24px rgba(9,45,11,0.5)" }}
          >
            <h1 className="font-semibold text-lg text-white">Thorgal entraîne</h1>
          </button>
        </div>

        {/* Background — wrapper owns scale animation + parallax translate, image is plain */}
        <div
          ref={backgroundWrapRef}
          className="parallax background absolute inset-0 z-10"
          data-speedx="0.02"
          data-speedy="0.02"
        >
          <Image className="object-cover" src="/background.png" alt="" fill priority />
        </div>

        <Image className="parallax absolute -bottom-70 w-full object-cover opacity-80 z-10" data-speedx="0.04" data-speedy="0.03" data-speedz="0.03" src="/fog_6.png" alt="" width={1920} height={600} style={{ width: "100%", height: "auto" }} />

        <Image className="parallax absolute -left-80 -bottom-10 object-contain z-20" data-speedx="0.06" data-speedy="0.04" data-speedz="0.06" src="/fog_5.png" alt="" width={800} height={800} style={{ height: "75vh", width: "auto" }} />
        <Image className="parallax absolute -right-10 -bottom-10 object-contain z-20" data-speedx="0.02" data-speedy="0.05" data-speedz="0.09" src="/fog_7.png" alt="" width={800} height={800} style={{ height: "75vh", width: "auto" }} />

        <div ref={mountainsRef}>
          <Image className="parallax mountain absolute -bottom-50 left-60 object-contain z-10" data-speedy="0.03" src="/mountain_1.png" alt="" width={800} height={800} style={{ height: "50vh", width: "auto" }} />
          <Image className="parallax mountain absolute -bottom-10 -left-70 object-contain z-10" data-speedy="0.04" src="/mountain_8.png" alt="" width={800} height={800} style={{ height: "75vh", width: "auto" }} />
          <Image className="parallax mountain absolute -right-20 -bottom-10 object-contain z-20" data-speedy="0.05" src="/mountain_3.png" alt="" width={800} height={800} style={{ height: "75vh", width: "auto" }} />
                    <Image className="parallax mountain absolute -right-20 -bottom-70 object-contain z-10" data-speedy="0.05" src="/mountain_4.png" alt="" width={800} height={800} style={{ height: "75vh", width: "auto" }} />
        </div>
      </Tilt>
        <Image

          src="/background.png" alt="" fill className="object-cover z-0 background" priority />


<div
  className="fixed inset-0 z-30 pointer-events-none"
  style={{ background: "radial-gradient(ellipse at center, transparent 55%, rgba(180,220,190,0.1) 100%, rgba(100,180,120,0.35) 100%)" }}
/>
    </div>
  )
}