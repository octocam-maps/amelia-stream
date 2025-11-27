"use client"

import { useState } from "react"
import VideoPlayer from "./VideoPlayer.jsx"

function App() {
    const [url, setUrl] = useState(
        "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8" // URL de test
    )

    return (
        <div style={{ padding: "20px" }}>
            <h1>Amelia Streaming Viewer</h1>

            <input
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="Entra URL HLS (.m3u8)"
                style={{ width: "100%", marginBottom: "20px" }}
            />

            <VideoPlayer url={url} />
        </div>
    )
}

export default App
