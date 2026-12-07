'use client'

interface DetectorCodigo {
  detect: (source: CanvasImageSource) => Promise<Array<{ rawValue?: string }>>
}

export function ScanButton({ children }: { children: React.ReactNode }) {
  async function escanear() {
    const Detector = (window as unknown as { BarcodeDetector?: new (opts: { formats: string[] }) => DetectorCodigo }).BarcodeDetector
    if (!Detector || !navigator.mediaDevices?.getUserMedia) {
      window.location.assign('/galeria')
      return
    }

    let stream: MediaStream | null = null
    try {
      stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })
      const video = document.createElement('video')
      video.srcObject = stream
      video.playsInline = true
      await video.play()
      const detector = new Detector({ formats: ['qr_code'] })
      const inicio = Date.now()
      while (Date.now() - inicio < 8000) {
        const codigos = await detector.detect(video)
        const destino = codigos[0]?.rawValue?.match(/\/estatuas\/[a-z0-9-]+/i)?.[0]
        if (destino) {
          window.location.assign(destino)
          return
        }
        await new Promise((resolver) => setTimeout(resolver, 400))
      }
      window.location.assign('/galeria')
    } catch {
      window.location.assign('/galeria')
    } finally {
      stream?.getTracks().forEach((pista) => pista.stop())
    }
  }

  return (
    <button type="button" onClick={escanear}>
      {children}
    </button>
  )
}
