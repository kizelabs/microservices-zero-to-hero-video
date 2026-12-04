import React from 'react';
import {
	AbsoluteFill,
	Easing,
	interpolate,
	spring,
	useCurrentFrame,
	useVideoConfig,
} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Inter';

const {fontFamily} = loadFont('normal', {
	weights: ['400', '600', '800'],
	subsets: ['latin'],
});

export const FONT = fontFamily;

export const C = {
	bg: '#0b1020',
	panel: '#151c36',
	line: '#2a3566',
	text: '#f1f5ff',
	muted: '#9aa7d1',
	blue: '#4da3ff',
	green: '#34d399',
	orange: '#fb923c',
	purple: '#a78bfa',
	pink: '#f472b6',
	red: '#f87171',
	yellow: '#fbbf24',
	cyan: '#22d3ee',
};

export const CL = {
	extrapolateLeft: 'clamp',
	extrapolateRight: 'clamp',
} as const;

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export const appear = (frame: number, at: number, dur = 15) =>
	interpolate(frame, [at, at + dur], [0, 1], CL);

type Pt = [number, number];

/** Posisi pada polyline untuk t di 0..1 */
export const along = (pts: Pt[], t: number): Pt => {
	const lens: number[] = [];
	let total = 0;
	for (let i = 0; i < pts.length - 1; i++) {
		const l = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
		lens.push(l);
		total += l;
	}
	let d = Math.min(1, Math.max(0, t)) * total;
	for (let i = 0; i < lens.length; i++) {
		if (d <= lens[i] || i === lens.length - 1) {
			const k = lens[i] === 0 ? 0 : Math.min(1, d / lens[i]);
			return [lerp(pts[i][0], pts[i + 1][0], k), lerp(pts[i][1], pts[i + 1][1], k)];
		}
		d -= lens[i];
	}
	return pts[0];
};

export const Background: React.FC = () => {
	const frame = useCurrentFrame();
	const shift = (frame * 0.4) % 80;
	return (
		<AbsoluteFill
			style={{
				background: `radial-gradient(circle at 20% 10%, #17234d 0%, ${C.bg} 60%)`,
			}}
		>
			<AbsoluteFill
				style={{
					backgroundImage: `linear-gradient(${C.line}44 1px, transparent 1px), linear-gradient(90deg, ${C.line}44 1px, transparent 1px)`,
					backgroundSize: '80px 80px',
					backgroundPosition: `${shift}px ${shift}px`,
				}}
			/>
			<div
				style={{
					position: 'absolute',
					left: 1300 + Math.sin(frame / 40) * 60,
					top: 600 + Math.cos(frame / 50) * 50,
					width: 700,
					height: 700,
					borderRadius: 700,
					background: `radial-gradient(circle, ${C.purple}22, transparent 65%)`,
				}}
			/>
			<div
				style={{
					position: 'absolute',
					left: -150 + Math.cos(frame / 45) * 50,
					top: -200 + Math.sin(frame / 55) * 40,
					width: 800,
					height: 800,
					borderRadius: 800,
					background: `radial-gradient(circle, ${C.blue}22, transparent 65%)`,
				}}
			/>
		</AbsoluteFill>
	);
};

export const Scene: React.FC<{children: React.ReactNode}> = ({children}) => {
	const frame = useCurrentFrame();
	const {durationInFrames} = useVideoConfig();
	const opacity = interpolate(
		frame,
		[0, 12, durationInFrames - 12, durationInFrames],
		[0, 1, 1, 0],
		CL,
	);
	return (
		<AbsoluteFill style={{opacity, fontFamily: FONT, color: C.text}}>
			<Background />
			{children}
		</AbsoluteFill>
	);
};

export const Header: React.FC<{
	kicker: string;
	title: string;
	color?: string;
}> = ({kicker, title, color = C.blue}) => {
	const frame = useCurrentFrame();
	const p = interpolate(frame, [0, 22], [0, 1], {
		...CL,
		easing: Easing.out(Easing.cubic),
	});
	return (
		<div
			style={{
				position: 'absolute',
				left: 100,
				top: 56,
				opacity: p,
				translate: `0px ${(1 - p) * -30}px`,
			}}
		>
			<div
				style={{
					fontSize: 26,
					fontWeight: 800,
					letterSpacing: 8,
					color,
					marginBottom: 6,
				}}
			>
				{kicker}
			</div>
			<div style={{fontSize: 72, fontWeight: 800, lineHeight: 1.05}}>{title}</div>
		</div>
	);
};

export const Caption: React.FC<{text: string; at: number; y?: number}> = ({
	text,
	at,
	y = 950,
}) => {
	const frame = useCurrentFrame();
	const p = appear(frame, at, 18);
	return (
		<div
			style={{
				position: 'absolute',
				left: 0,
				right: 0,
				top: y,
				display: 'flex',
				justifyContent: 'center',
				opacity: p,
				translate: `0px ${(1 - p) * 24}px`,
			}}
		>
			<div
				style={{
					fontSize: 36,
					fontWeight: 600,
					padding: '14px 36px',
					borderRadius: 100,
					background: '#0b1020cc',
					border: `2px solid ${C.line}`,
				}}
			>
				{text}
			</div>
		</div>
	);
};

type BoxProps = {
	x: number;
	y: number;
	w: number;
	h: number;
	color: string;
	children?: React.ReactNode;
	style?: React.CSSProperties;
	fill?: string;
	/** Jika diisi, kotak muncul dengan efek pegas pada frame ini */
	delay?: number;
	dx?: number;
	dy?: number;
};

export const Box: React.FC<BoxProps> = ({
	x,
	y,
	w,
	h,
	color,
	children,
	style,
	fill,
	delay,
	dx = 0,
	dy = 0,
}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const s =
		delay === undefined
			? 1
			: spring({
					frame: Math.max(0, frame - delay),
					fps,
					config: {damping: 15, stiffness: 120},
				});
	const op = delay === undefined ? 1 : Math.min(1, Math.max(0, s * 3));
	const visible = delay === undefined || frame >= delay;
	return (
		<div
			style={{
				position: 'absolute',
				left: x,
				top: y,
				width: w,
				height: h,
				boxSizing: 'border-box',
				borderRadius: 24,
				border: `3px solid ${color}`,
				background: fill ?? C.panel,
				boxShadow: '0 12px 40px rgba(0,0,0,0.35)',
				display: 'flex',
				flexDirection: 'column',
				alignItems: 'center',
				justifyContent: 'center',
				color: C.text,
				fontFamily: FONT,
				opacity: visible ? op : 0,
				scale: String(lerp(0.6, 1, s)),
				translate: `${(1 - s) * dx}px ${(1 - s) * dy}px`,
				...style,
			}}
		>
			{children}
		</div>
	);
};

export const Packet: React.FC<{
	x: number;
	y: number;
	color: string;
	size?: number;
}> = ({x, y, color, size = 26}) => (
	<div
		style={{
			position: 'absolute',
			left: x - size / 2,
			top: y - size / 2,
			width: size,
			height: size,
			borderRadius: size,
			background: color,
			boxShadow: `0 0 24px 6px ${color}`,
		}}
	/>
);

export const Label: React.FC<{
	main: string;
	sub?: string;
	size?: number;
	color?: string;
}> = ({main, sub, size = 34, color = C.text}) => (
	<>
		<div style={{fontSize: size, fontWeight: 800, color, textAlign: 'center'}}>
			{main}
		</div>
		{sub ? (
			<div
				style={{
					fontSize: Math.round(size * 0.75),
					fontWeight: 400,
					color: C.muted,
					textAlign: 'center',
				}}
			>
				{sub}
			</div>
		) : null}
	</>
);
