import React, { useRef, useState, useEffect } from "react";
import { saveAs } from "file-saver";
import confetti from "canvas-confetti";

const sizes = [16, 32, 48, 64, 128, 256];
const formats = ["png", "ico"];
const shapes = [
    "circle",
    "square",
    "star",
    "triangle",
    "hexagon",
    "heart",
    "diamond",
];

const Generator: React.FC = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const logoImgRef = useRef<HTMLImageElement>(null);

    const [color, setColor] = useState("#1e40af");
    const [gradient, setGradient] = useState(false);
    const [gradientColor, setGradientColor] = useState("#9333ea");
    const [shape, setShape] = useState("circle");
    const [size, setSize] = useState(64);
    const [format, setFormat] = useState("png");
    const [letter, setLetter] = useState("");
    const [logo, setLogo] = useState<string | null>(null);
    const [border, setBorder] = useState(false);
    const [borderColor, setBorderColor] = useState("#000000");
    const [shadow, setShadow] = useState(false);

    const drawFavicon = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // fill style (solid or gradient)
        if (gradient) {
            const grad = ctx.createLinearGradient(0, 0, size, size);
            grad.addColorStop(0, color);
            grad.addColorStop(1, gradientColor);
            ctx.fillStyle = grad;
        } else {
            ctx.fillStyle = color;
        }

        // shadow option
        if (shadow) {
            ctx.shadowColor = "rgba(0,0,0,0.3)";
            ctx.shadowBlur = 6;
        } else {
            ctx.shadowBlur = 0;
        }

        // draw shape
        switch (shape) {
            case "circle":
                ctx.beginPath();
                ctx.arc(size / 2, size / 2, size / 2 - 4, 0, 2 * Math.PI);
                ctx.fill();
                break;
            case "square":
                ctx.fillRect(4, 4, size - 8, size - 8);
                break;
            case "star":
                drawStar(ctx, size / 2, size / 2, size / 2 - 4, 5);
                break;
            case "triangle":
                ctx.beginPath();
                ctx.moveTo(size / 2, 4);
                ctx.lineTo(size - 4, size - 4);
                ctx.lineTo(4, size - 4);
                ctx.closePath();
                ctx.fill();
                break;
            case "hexagon":
                drawPolygon(ctx, size / 2, size / 2, size / 2 - 4, 6);
                break;
            case "heart":
                drawHeart(ctx, size / 2, size / 2, size / 2 - 6);
                break;
            case "diamond":
                ctx.beginPath();
                ctx.moveTo(size / 2, 4);
                ctx.lineTo(size - 4, size / 2);
                ctx.lineTo(size / 2, size - 4);
                ctx.lineTo(4, size / 2);
                ctx.closePath();
                ctx.fill();
                break;
        }

        // border option
        if (border) {
            ctx.strokeStyle = borderColor;
            ctx.lineWidth = 3;
            ctx.stroke();
        }

        // logo overlay
        if (logo && logoImgRef.current) {
            ctx.drawImage(
                logoImgRef.current,
                size * 0.2,
                size * 0.2,
                size * 0.6,
                size * 0.6
            );
        }

        // letter overlay
        if (letter) {
            ctx.font = `bold ${size * 0.6}px sans-serif`;
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillStyle = "#fff";
            ctx.strokeStyle = "#000";
            ctx.lineWidth = 2;
            ctx.strokeText(letter, size / 2, size / 2);
            ctx.fillText(letter, size / 2, size / 2);
        }

        // update favicon live in browser tab
        const link =
            document.querySelector("link[rel='icon']") ||
            document.createElement("link");
        link.setAttribute("rel", "icon");
        link.setAttribute("href", canvas.toDataURL("image/png"));
        document.head.appendChild(link);
    };

    const drawStar = (
        ctx: CanvasRenderingContext2D,
        cx: number,
        cy: number,
        r: number,
        points: number
    ) => {
        ctx.beginPath();
        for (let i = 0; i < points * 2; i++) {
            const angle = (Math.PI * i) / points;
            const radius = i % 2 === 0 ? r : r / 2;
            ctx.lineTo(cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius);
        }
        ctx.closePath();
        ctx.fill();
    };

    const drawPolygon = (
        ctx: CanvasRenderingContext2D,
        cx: number,
        cy: number,
        r: number,
        sides: number
    ) => {
        ctx.beginPath();
        for (let i = 0; i < sides; i++) {
            const angle = (i * 2 * Math.PI) / sides - Math.PI / 2;
            ctx.lineTo(cx + r * Math.cos(angle), cy + r * Math.sin(angle));
        }
        ctx.closePath();
        ctx.fill();
    };

    const drawHeart = (
        ctx: CanvasRenderingContext2D,
        x: number,
        y: number,
        size: number
    ) => {
        ctx.beginPath();
        ctx.moveTo(x, y + size / 4);
        ctx.quadraticCurveTo(x, y, x - size / 2, y);
        ctx.quadraticCurveTo(x - size, y, x - size, y + size / 3);
        ctx.quadraticCurveTo(x - size, y + (size * 2) / 3, x, y + size);
        ctx.quadraticCurveTo(x + size, y + (size * 2) / 3, x + size, y + size / 3);
        ctx.quadraticCurveTo(x + size, y, x + size / 2, y);
        ctx.quadraticCurveTo(x, y, x, y + size / 4);
        ctx.fill();
    };

    useEffect(() => {
        drawFavicon();
    }, [
        color,
        gradient,
        gradientColor,
        shape,
        size,
        letter,
        logo,
        border,
        borderColor,
        shadow,
    ]);

    const handleExport = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        if (format === "png") {
            canvas.toBlob(
                (blob) => blob && saveAs(blob, `favicon-${size}x${size}.png`)
            );
        } else if (format === "ico") {
            canvas.toBlob(
                (blob) => blob && saveAs(blob, `favicon-${size}x${size}.ico`)
            );
        }
        confetti({ particleCount: 100, spread: 70, origin: { y: 0.7 } });
    };

    const handleReset = () => {
        setColor("#1e40af");
        setGradient(false);
        setGradientColor("#9333ea");
        setShape("circle");
        setSize(64);
        setFormat("png");
        setLetter("");
        setLogo(null);
        setBorder(false);
        setBorderColor("#000000");
        setShadow(false);
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 text-gray-900 p-6">
            <h2 className="text-3xl font-bold mb-8">🎨 Favicon Generator</h2>

            <div className="flex flex-col md:flex-row gap-10 w-full max-w-6xl">
                {/* Controls */}
                <div className="flex flex-col gap-5 p-6 bg-white rounded-2xl shadow-lg w-full md:w-1/3">
                    <label className="font-semibold">Shape</label>
                    <select
                        value={shape}
                        onChange={(e) => setShape(e.target.value)}
                        className="px-3 py-2 rounded-lg border border-gray-300"
                    >
                        {shapes.map((s) => (
                            <option key={s} value={s}>
                                {s.charAt(0).toUpperCase() + s.slice(1)}
                            </option>
                        ))}
                    </select>

                    <label className="font-semibold">Solid / Gradient</label>
                    <div className="flex gap-3 items-center">
                        <input
                            type="color"
                            value={color}
                            onChange={(e) => setColor(e.target.value)}
                        />
                        <input
                            type="checkbox"
                            checked={gradient}
                            onChange={(e) => setGradient(e.target.checked)}
                        />
                        <span className="text-sm">Enable Gradient</span>
                        {gradient && (
                            <input
                                type="color"
                                value={gradientColor}
                                onChange={(e) => setGradientColor(e.target.value)}
                            />
                        )}
                    </div>

                    <label className="font-semibold">Border</label>
                    <div className="flex gap-3 items-center">
                        <input
                            type="checkbox"
                            checked={border}
                            onChange={(e) => setBorder(e.target.checked)}
                        />
                        <span className="text-sm">Enable</span>
                        {border && (
                            <input
                                type="color"
                                value={borderColor}
                                onChange={(e) => setBorderColor(e.target.value)}
                            />
                        )}
                    </div>
                    <div className="flex gap-3 items-center">


                        <label className="font-semibold">Shadow</label>
                        <input
                            type="checkbox"
                            checked={shadow}
                            onChange={(e) => setShadow(e.target.checked)}
                        />
                    </div>

                    <label className="font-semibold">Size</label>
                    <select
                        value={size}
                        onChange={(e) => setSize(Number(e.target.value))}
                        className="px-3 py-2 rounded-lg border border-gray-300"
                    >
                        {sizes.map((s) => (
                            <option key={s} value={s}>
                                {s}x{s}
                            </option>
                        ))}
                    </select>

                    <label className="font-semibold">Format</label>
                    <select
                        value={format}
                        onChange={(e) => setFormat(e.target.value)}
                        className="px-3 py-2 rounded-lg border border-gray-300"
                    >
                        {formats.map((f) => (
                            <option key={f} value={f}>
                                {f.toUpperCase()}
                            </option>
                        ))}
                    </select>

                    <label className="font-semibold">Letter</label>
                    <input
                        type="text"
                        maxLength={2}
                        value={letter}
                        onChange={(e) => setLetter(e.target.value.toUpperCase())}
                        placeholder="A"
                        className="px-3 py-2 rounded-lg border border-gray-300 text-center"
                    />

                    <label className="font-semibold">Logo</label>
                    <input
                        type="file"
                        accept="image/png,image/jpeg"
                        onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                                const reader = new FileReader();
                                reader.onload = (ev) => setLogo(ev.target?.result as string);
                                reader.readAsDataURL(file);
                            } else {
                                setLogo(null);
                            }
                        }}
                        className="px-3 py-2 rounded-lg border border-gray-300"
                    />

                    <div className="flex gap-4 mt-4">
                        <button
                            onClick={handleExport}
                            className="px-6 py-3 bg-black text-white font-semibold rounded-xl shadow hover:bg-gray-800 transition"
                        >
                            Export
                        </button>
                        <button
                            onClick={handleReset}
                            className="px-6 py-3 bg-gray-200 text-gray-700 font-semibold rounded-xl shadow hover:bg-gray-300 transition"
                        >
                            Reset
                        </button>
                    </div>
                </div>

                {/* Preview */}
                <div className="flex flex-col items-center justify-center gap-6 p-6 bg-white rounded-2xl shadow-lg w-full md:w-2/3">
                    <canvas
                        ref={canvasRef}
                        width={size}
                        height={size}
                        className="border border-gray-300 rounded-lg bg-white"
                        style={{ width: 128, height: 128 }}
                    />
                    {logo && (
                        <img
                            ref={logoImgRef}
                            src={logo}
                            alt="logo"
                            style={{ display: "none" }}
                            onLoad={drawFavicon}
                        />
                    )}
                    <span className="text-sm text-gray-500">
                        Preview ({size}x{size})
                    </span>

                    {/* Browser Tab Mockup */}
                    <div className="mt-6 w-full max-w-md border rounded-lg shadow-sm p-3 bg-gray-50 flex items-center gap-3">
                        <img
                            src={canvasRef.current?.toDataURL("image/png")}
                            alt="favicon-preview"
                            className="w-6 h-6 border rounded"
                        />
                        <span className="text-gray-700 text-sm truncate">
                            My Website - Favicon Preview
                        </span>
                    </div>
                </div>
            </div>

            <footer className="mt-12 text-sm text-gray-500">
                Create beautiful favicons with custom shapes, gradients, borders, and
                live preview
            </footer>
        </div>
    );
};

export default Generator;
