import React from "react";
import { useEffect, useRef, useState } from "react";
import { detect, init } from "../utils/utils";

export default function FaceExpression({ onClick = () => {} }) {
    const videoRef = useRef(null);
    const landmarkerRef = useRef(null);
    const streamRef = useRef(null);

    // Prevent multiple initializations
    const initializedRef = useRef(false);

    // Track current expression to avoid unnecessary rerenders
    const currentExpressionRef = useRef("Detecting...");

    const [expression, setExpression] = useState("Detecting...");

    useEffect(() => {
        if (initializedRef.current) return;
        initializedRef.current = true;

        let mounted = true;

        const start = async () => {
            if (mounted) {
                await init({
                    landmarkerRef,
                    videoRef,
                    streamRef
                });
            }
        };

        start();

        return () => {
            mounted = false;

            if (landmarkerRef.current) {
                landmarkerRef.current.close();
            }

            if (streamRef.current) {
                streamRef.current
                    .getTracks()
                    .forEach((track) => track.stop());
            }
        };
    }, []);

    const handleClick = () => {
        const detectedExpression = detect({
            landmarkerRef,
            videoRef,
            setExpression,
            currentExpressionRef
        });

        console.log(detectedExpression);
        onClick(detectedExpression);
    };

    return (
        <div className="min-h-screen bg-black flex flex-col items-center pt-10 px-4">
            {/* Face Detection Card */}
            <div className="bg-zinc-900 shadow-xl rounded-2xl p-5 w-full max-w-md border border-zinc-800">
                
                {/* Heading */}
                <h1 className="text-xl font-bold text-white text-center mb-4">
                    Face Expression Detector
                </h1>

                {/* Video */}
                <div className="overflow-hidden rounded-xl border border-zinc-700">
                    <video
                        ref={videoRef}
                        className="w-full h-64 object-cover"
                        playsInline
                    />
                </div>

                {/* Expression Output */}
                <div className="mt-4 text-center">
                    <p className="text-gray-400 text-sm">
                        Current Expression
                    </p>
                    <h2 className="text-xl font-semibold text-green-400 mt-1">
                        {expression}
                    </h2>
                </div>

                {/* Button */}
                <button
                    onClick={handleClick}
                    className="w-full mt-4 bg-white text-black font-semibold py-2 rounded-lg hover:bg-gray-200 transition"
                >
                    Detect Expression
                </button>
            </div>

            {/* Songs Section */}
            <div className="w-full max-w-4xl mt-8">
                {/* Your songs cards go here */}
            </div>
        </div>
    );
}

