import { useEffect, useRef } from "react"
import Hls from "hls.js"

export default function VideoPlayer({ url }) {
    const videoRef = useRef(null)

    useEffect(() => {
        if (!url) return

        const video = videoRef.current

        if (Hls.isSupported()) {
            const hls = new Hls()
            hls.loadSource(url)
            hls.attachMedia(video)

            return () => hls.destroy()
        } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
            // Safari suporta HLS directament
            video.src = url
        }
    }, [url])

    return (
        <video
            ref={videoRef}
            controls
            autoPlay
            style={{ width: "100%", background: "black", height: "400px" }}
        />
    )
}
