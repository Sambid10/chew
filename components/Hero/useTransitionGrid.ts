"use client"
import { useEffect, useRef } from "react"
import gsap from "gsap"

const BLOCK_SIZE = 60
const GRID_COLOR = "#092d0b"

export function useTransitionGrid() {
    const containerRef = useRef<HTMLDivElement>(null)
    const blocksRef = useRef<HTMLDivElement[]>([])

    const buildGrid = () => {
        const container = containerRef.current
        if (!container) return

        container.innerHTML = ""
        blocksRef.current = []

        const cols = Math.ceil(window.innerWidth / BLOCK_SIZE)
        const rows = Math.ceil(window.innerHeight / BLOCK_SIZE) + 1
        const offsetX = (window.innerWidth - cols * BLOCK_SIZE) / 2
        const offsetY = (window.innerHeight - rows * BLOCK_SIZE) / 2

        const fragment = document.createDocumentFragment()

        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const block = document.createElement("div")
                block.style.cssText = `
                    width: ${BLOCK_SIZE}px;
                    height: ${BLOCK_SIZE}px;
                    position: absolute;
                    left: ${c * BLOCK_SIZE + offsetX}px;
                    top: ${r * BLOCK_SIZE + offsetY}px;
                    background: ${GRID_COLOR};
                `
                fragment.appendChild(block)
                blocksRef.current.push(block)
            }
        }

        container.appendChild(fragment)
        gsap.set(blocksRef.current, { opacity: 0 })
    }

    useEffect(() => {
        buildGrid()
        window.addEventListener("resize", buildGrid)
        return () => window.removeEventListener("resize", buildGrid)
    }, [])

    return { containerRef, blocksRef }
}