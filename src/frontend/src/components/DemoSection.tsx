import { Button } from "@/components/ui/button";
import { Info, Trash2, Video, VideoOff, Volume2 } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import SectionHeading from "./SectionHeading";
import SectionWrapper from "./SectionWrapper";

// Flask backend URL — run app.py locally to enable real detection
const FLASK_URL = "http://localhost:5000/predict";

export default function DemoSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const [isRunning, setIsRunning] = useState(false);
  const [permError, setPermError] = useState<string | null>(null);
  const [backendError, setBackendError] = useState(false);
  const [detectedSign, setDetectedSign] = useState<string | null>(null);
  const [confidence, setConfidence] = useState<string | null>(null);
  const [transcription, setTranscription] = useState("");

  const stopCamera = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (streamRef.current) {
      for (const t of streamRef.current.getTracks()) t.stop();
    }
    streamRef.current = null;
    if (videoRef.current) videoRef.current.srcObject = null;
    setIsRunning(false);
    setDetectedSign(null);
    setConfidence(null);
    setBackendError(false);
  }, []);

  const sendFrameToBackend = useCallback(async () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    // Draw current video frame onto hidden canvas
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    canvas.width = video.videoWidth || 320;
    canvas.height = video.videoHeight || 240;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    // Convert canvas to base64 JPEG
    const imageData = canvas.toDataURL("image/jpeg", 0.8);

    try {
      const res = await fetch(FLASK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image: imageData }),
      });

      if (!res.ok) throw new Error("Backend error");

      const data = await res.json();

      // Update detected sign and confidence from backend
      setDetectedSign(data.prediction);
      setConfidence(Number(data.confidence).toFixed(1));
      setBackendError(false);

      // Smart transcription — avoid repeating the same letter continuously
      setTranscription((prev) => {
        if (prev.slice(-1) !== data.prediction) {
          return prev + data.prediction;
        }
        return prev;
      });
    } catch {
      // Backend not reachable — show warning but keep camera on
      setBackendError(true);
    }
  }, []);

  const startCamera = async () => {
    setPermError(null);
    setBackendError(false);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
      setIsRunning(true);

      // Send a frame to the backend every 1.5 seconds
      intervalRef.current = setInterval(sendFrameToBackend, 1500);
    } catch {
      setPermError(
        "Camera access was denied. Please allow camera permission and try again.",
      );
    }
  };

  useEffect(() => () => stopCamera(), [stopCamera]);

  const speak = () => {
    if (!transcription.trim()) return;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(new SpeechSynthesisUtterance(transcription));
  };

  return (
    <SectionWrapper id="demo">
      {/* Hidden canvas used to capture video frames */}
      <canvas ref={canvasRef} style={{ display: "none" }} />

      <section className="py-20 bg-card">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <SectionHeading
            eyebrow="Live Demo"
            title="Try Sign Language Detection"
            subtitle="Activate your webcam to see real-time ASL detection powered by your Python Flask backend."
          />
          <div className="bg-background border border-border rounded-2xl overflow-hidden">
            <div className="grid lg:grid-cols-2">
              {/* Video feed */}
              <div className="relative bg-[oklch(0.10_0.02_240)] aspect-video flex items-center justify-center">
                <div className="absolute top-3 left-3 w-7 h-7 border-t-2 border-l-2 border-teal rounded-tl" />
                <div className="absolute top-3 right-3 w-7 h-7 border-t-2 border-r-2 border-teal rounded-tr" />
                <div className="absolute bottom-3 left-3 w-7 h-7 border-b-2 border-l-2 border-teal rounded-bl" />
                <div className="absolute bottom-3 right-3 w-7 h-7 border-b-2 border-r-2 border-teal rounded-br" />
                <video
                  ref={videoRef}
                  autoPlay
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                  style={{ display: isRunning ? "block" : "none" }}
                />
                {!isRunning && (
                  <div className="text-center space-y-3 px-6">
                    <Video className="w-12 h-12 text-muted-foreground mx-auto" />
                    <p className="text-sm text-muted-foreground">
                      {permError ??
                        'Click "Start Camera" to begin real-time sign detection'}
                    </p>
                  </div>
                )}
                {isRunning && (
                  <div className="absolute top-4 left-4 flex items-center gap-1.5 bg-black/60 rounded-full px-3 py-1">
                    <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                    <span className="text-xs font-bold text-white">LIVE</span>
                  </div>
                )}
              </div>

              {/* Controls and output */}
              <div className="p-6 flex flex-col gap-5">
                {/* Detected sign display */}
                <div className="bg-card border border-border rounded-xl p-4">
                  <div className="text-xs text-muted-foreground mb-1">
                    Sign Detected
                  </div>
                  <div className="flex items-end gap-2">
                    <span
                      className="text-4xl font-extrabold text-teal"
                      data-ocid="demo.panel"
                    >
                      {detectedSign ?? "—"}
                    </span>
                    {confidence && (
                      <span className="text-base font-semibold text-muted-foreground mb-1">
                        ({confidence}%)
                      </span>
                    )}
                  </div>
                  <div
                    className={`mt-2 text-xs font-semibold ${
                      isRunning ? "text-teal" : "text-muted-foreground"
                    }`}
                    data-ocid="demo.loading_state"
                  >
                    {isRunning ? "● Detection running" : "○ Detection stopped"}
                  </div>
                </div>

                {/* Start / Stop buttons */}
                <div className="flex gap-3">
                  <Button
                    className="flex-1 bg-teal hover:bg-teal-light text-white font-bold gap-2"
                    onClick={startCamera}
                    disabled={isRunning}
                    data-ocid="demo.primary_button"
                  >
                    <Video className="w-4 h-4" />
                    Start Camera
                  </Button>
                  <Button
                    variant="outline"
                    className="flex-1 gap-2 hover:border-destructive hover:text-destructive"
                    onClick={stopCamera}
                    disabled={!isRunning}
                    data-ocid="demo.secondary_button"
                  >
                    <VideoOff className="w-4 h-4" />
                    Stop
                  </Button>
                </div>

                {/* Transcription box */}
                <div>
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                    Transcription
                  </p>
                  <div
                    id="transcription-display"
                    className="bg-card border border-border rounded-xl px-4 py-3 min-h-[64px] text-foreground font-mono text-base tracking-widest"
                  >
                    {transcription || (
                      <span className="text-muted-foreground text-sm font-sans tracking-normal">
                        Detected signs will appear here...
                      </span>
                    )}
                  </div>
                </div>

                {/* Speak / Clear */}
                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    className="flex-1 gap-2 hover:border-teal hover:text-teal"
                    onClick={speak}
                    disabled={!transcription}
                    data-ocid="demo.button"
                  >
                    <Volume2 className="w-4 h-4" />
                    Speak
                  </Button>
                  <Button
                    variant="outline"
                    className="flex-1 gap-2 hover:border-destructive hover:text-destructive"
                    onClick={() => setTranscription("")}
                    disabled={!transcription}
                    data-ocid="demo.delete_button"
                  >
                    <Trash2 className="w-4 h-4" />
                    Clear
                  </Button>
                </div>

                {/* Backend status info */}
                {backendError ? (
                  <div className="flex items-start gap-2 border border-destructive/30 rounded-xl p-3 bg-destructive/5">
                    <Info className="w-4 h-4 text-destructive shrink-0 mt-0.5" />
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      <strong className="text-destructive">
                        Backend not reachable.
                      </strong>{" "}
                      Run <code className="text-teal">python app.py</code>{" "}
                      locally at{" "}
                      <code className="text-teal">localhost:5000</code> to
                      enable real detection.
                    </p>
                  </div>
                ) : (
                  <div className="flex items-start gap-2 border border-teal/20 rounded-xl p-3 bg-teal/5">
                    <Info className="w-4 h-4 text-teal shrink-0 mt-0.5" />
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      <strong className="text-teal">
                        Requires Python backend.
                      </strong>{" "}
                      Frames are sent to{" "}
                      <code className="text-teal">localhost:5000/predict</code>.
                      Start <code className="text-teal">app.py</code> locally
                      for live ASL recognition.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </SectionWrapper>
  );
}
