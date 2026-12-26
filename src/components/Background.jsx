import React, { useEffect, useRef } from "react"

const AnimatedBackground = () => {
	const blobRefs = useRef([])
	const canvasRef = useRef(null)
	const initialPositions = [
		{ x: -4, y: 0 },
		{ x: -4, y: 0 },
		{ x: 20, y: -8 },
		{ x: 20, y: -8 },
	]

	useEffect(() => {
		let requestId = null

		const updateBlobs = () => {
			const newScroll = window.pageYOffset

			blobRefs.current.forEach((blob, index) => {
				if (!blob) return
				const initialPos = initialPositions[index]

				const xOffset = Math.sin(newScroll / 100 + index * 0.5) * 340
				const yOffset = Math.cos(newScroll / 100 + index * 0.5) * 40

				const x = initialPos.x + xOffset
				const y = initialPos.y + yOffset

				blob.style.transform = `translate(${x}px, ${y}px)`
				blob.style.transition = "transform 1.4s ease-out"
			})

			requestId = null
		}

		const handleScroll = () => {
			if (requestId === null) {
				requestId = requestAnimationFrame(updateBlobs)
			}
		}

		window.addEventListener("scroll", handleScroll, { passive: true })
		return () => {
			window.removeEventListener("scroll", handleScroll)
			if (requestId !== null) {
				cancelAnimationFrame(requestId)
			}
		}
	}, [])

	useEffect(() => {
		const canvas = canvasRef.current
		if (!canvas) return

		const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
		if (reducedMotion.matches) return

		const ctx = canvas.getContext("2d")
		if (!ctx) return

		let width = window.innerWidth
		let height = window.innerHeight
		let animId = null

		const resize = () => {
			const dpr = Math.min(window.devicePixelRatio || 1, 2)
			width = window.innerWidth
			height = window.innerHeight
			canvas.width = width * dpr
			canvas.height = height * dpr
			canvas.style.width = `${width}px`
			canvas.style.height = `${height}px`
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
		}

		resize()

		const starCount = width < 768 ? 34 : 64
		const palette = [
			"255, 255, 255",
			"199, 210, 254",
			"196, 181, 253",
			"165, 243, 252",
		]

		const stars = Array.from({ length: starCount }, () => ({
			x: Math.random() * width,
			y: Math.random() * height,
			r: Math.random() * 1.35 + 0.45,
			vy: -(Math.random() * 0.16 + 0.04),
			vx: (Math.random() - 0.5) * 0.08,
			baseAlpha: Math.random() * 0.45 + 0.18,
			twinkleSpeed: Math.random() * 0.02 + 0.008,
			phase: Math.random() * Math.PI * 2,
			color: palette[Math.floor(Math.random() * palette.length)],
		}))

		const meteors = []
		let nextMeteorAt = performance.now() + 2200

		const spawnMeteor = () => {
			const startX = Math.random() * width * 0.85 + width * 0.1
			const startY = Math.random() * height * 0.35
			const speed = Math.random() * 5 + 7
			const angle = (Math.PI / 180) * (135 + (Math.random() * 14 - 7))
			meteors.push({
				x: startX,
				y: startY,
				vx: Math.cos(angle) * speed,
				vy: Math.sin(angle) * speed,
				length: Math.random() * 70 + 75,
				alpha: 1,
			})
		}

		const render = (now) => {
			if (document.hidden) {
				animId = requestAnimationFrame(render)
				return
			}

			ctx.clearRect(0, 0, width, height)

			for (let i = 0; i < stars.length; i++) {
				const s = stars[i]
				s.x += s.vx
				s.y += s.vy
				s.phase += s.twinkleSpeed

				if (s.y < -4) {
					s.y = height + 4
					s.x = Math.random() * width
				}
				if (s.x < -4) s.x = width + 4
				if (s.x > width + 4) s.x = -4

				const alpha = Math.max(
					0.06,
					s.baseAlpha + Math.sin(s.phase) * 0.22
				)
				ctx.beginPath()
				ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
				ctx.fillStyle = `rgba(${s.color}, ${alpha.toFixed(3)})`
				ctx.fill()
			}

			if (now >= nextMeteorAt && meteors.length < 2) {
				spawnMeteor()
				nextMeteorAt = now + 3200 + Math.random() * 3800
			}

			for (let i = meteors.length - 1; i >= 0; i--) {
				const m = meteors[i]
				m.x += m.vx
				m.y += m.vy
				m.alpha -= 0.014

				if (m.alpha <= 0 || m.x < -150 || m.y > height + 150) {
					meteors.splice(i, 1)
					continue
				}

				const mag = Math.hypot(m.vx, m.vy)
				const tailX = m.x - (m.vx / mag) * m.length
				const tailY = m.y - (m.vy / mag) * m.length

				const grad = ctx.createLinearGradient(m.x, m.y, tailX, tailY)
				grad.addColorStop(0, `rgba(224, 231, 255, ${(m.alpha * 0.9).toFixed(3)})`)
				grad.addColorStop(0.35, `rgba(168, 85, 247, ${(m.alpha * 0.45).toFixed(3)})`)
				grad.addColorStop(1, "rgba(99, 102, 241, 0)")

				ctx.beginPath()
				ctx.moveTo(m.x, m.y)
				ctx.lineTo(tailX, tailY)
				ctx.strokeStyle = grad
				ctx.lineWidth = 1.6
				ctx.lineCap = "round"
				ctx.stroke()

				ctx.beginPath()
				ctx.arc(m.x, m.y, 1.8, 0, Math.PI * 2)
				ctx.fillStyle = `rgba(255, 255, 255, ${(m.alpha * 0.95).toFixed(3)})`
				ctx.fill()
			}

			animId = requestAnimationFrame(render)
		}

		animId = requestAnimationFrame(render)
		window.addEventListener("resize", resize)

		return () => {
			if (animId !== null) cancelAnimationFrame(animId)
			window.removeEventListener("resize", resize)
		}
	}, [])

	return (
		<div className="fixed inset-0 ">
			<div className="absolute inset-0">
				<div
					ref={(ref) => (blobRefs.current[0] = ref)}
					className="absolute top-0 -left-4 md:w-96 md:h-96 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-[128px] opacity-40 md:opacity-20 "></div>
				<div
					ref={(ref) => (blobRefs.current[1] = ref)}
					className="absolute top-0 -right-4 w-96 h-96 bg-cyan-500 rounded-full mix-blend-multiply filter blur-[128px] opacity-40 md:opacity-20 hidden sm:block"></div>
				<div
					ref={(ref) => (blobRefs.current[2] = ref)}
					className="absolute -bottom-8 left-[-40%] md:left-20 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-[128px] opacity-40 md:opacity-20 "></div>
					<div
					ref={(ref) => (blobRefs.current[3] = ref)}
					className="absolute -bottom-10 right-20 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-[128px] opacity-20 md:opacity-10 hidden sm:block"></div>
			</div>
			<div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f10_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f10_1px,transparent_1px)] bg-[size:24px_24px]"></div>
			<canvas
				ref={canvasRef}
				aria-hidden="true"
				className="pointer-events-none absolute inset-0"
			/>
		</div>
	)
}

export default AnimatedBackground

