import {
    FaceLandmarker,
    FilesetResolver
} from "@mediapipe/tasks-vision";

export const init = async ({ landmarkerRef, videoRef, streamRef }) => {
    try {
        const vision = await FilesetResolver.forVisionTasks(
            "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm"
        );

        landmarkerRef.current = await FaceLandmarker.createFromOptions(
            vision,
            {
                baseOptions: {
                    modelAssetPath:
                        "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/latest/face_landmarker.task"
                },
                outputFaceBlendshapes: true,
                runningMode: "VIDEO",
                numFaces: 1
            }
        );

        streamRef.current = await navigator.mediaDevices.getUserMedia({
            video: true
        });

        if (!videoRef.current) return;

        videoRef.current.srcObject = streamRef.current;

        await new Promise((resolve) => {
            videoRef.current.onloadedmetadata = () => resolve();
        });

        await videoRef.current.play();
    } catch (error) {
        console.log("Init Error:", error);
    }
};

export const detect = ({
    landmarkerRef,
    videoRef,
    setExpression,
    currentExpressionRef
}) => {
    if (!landmarkerRef.current || !videoRef.current) return;

    if (
        videoRef.current.readyState < 2 ||
        videoRef.current.videoWidth === 0 ||
        videoRef.current.videoHeight === 0
    ) {
        console.log("Video not ready yet");
        return "Loading...";
    }

    const results = landmarkerRef.current.detectForVideo(
        videoRef.current,
        performance.now()
    );

    if (results.faceBlendshapes?.length > 0) {
        const blendshapes = results.faceBlendshapes[0].categories;

        const getScore = (name) =>
            blendshapes.find((b) => b.categoryName === name)?.score || 0;

        const smileLeft = getScore("mouthSmileLeft");
        const smileRight = getScore("mouthSmileRight");
        const jawOpen = getScore("jawOpen");
        const browUp = getScore("browInnerUp");
        const frownLeft = getScore("mouthFrownLeft");
        const frownRight = getScore("mouthFrownRight");

        let currentExpression = "Neutral";

        if (smileLeft > 0.5 && smileRight > 0.5) {
            currentExpression = "happy";
        } else if (jawOpen > 0.2 && browUp > 0.2) {
            currentExpression = "surprised";
        } else if (frownLeft > 0.2 && frownRight > 0.2) {
            currentExpression = "sad";
        }

        // Update only if expression changes
        if (currentExpressionRef.current !== currentExpression) {
            currentExpressionRef.current = currentExpression;
            setExpression(currentExpression);
        }

        return currentExpression;
    }

    return "Neutral";
};