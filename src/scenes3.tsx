import React from 'react';
import {
	Easing,
	interpolate,
	spring,
	useCurrentFrame,
	useVideoConfig,
} from 'remotion';
import {
	along,
	appear,
	Box,
	C,
	Caption,
	CL,
	Header,
	Label,
	Packet,
	Scene,
} from './ui';

/* ------------------------------------------------------------------ */
/* TRADE-OFF                                                           */
/* ------------------------------------------------------------------ */

const PROS = [
	'Scaling per service',
	'Deploy independen & cepat',
	'Bebas pilih teknologi',
	'Gangguan terisolasi',
];
const CONS = [
	'Operasional lebih rumit',
	'Latensi jaringan',
	'Konsistensi data sulit',
	'Debugging terdistribusi',
];

const Column: React.FC<{
	x: number;
	title: string;
	color: string;
	items: string[];
	mark: string;
	at: number;
}> = ({x, title, color, items, mark, at}) => {
	const frame = useCurrentFrame();
	const a = appear(frame, at, 20);
	return (
		<>
			<div
				style={{
					position: 'absolute',
					left: x,
					top: 240,
					width: 800,
					textAlign: 'center',
					fontSize: 48,
					fontWeight: 800,
					color,
					opacity: a,
				}}
			>
				{title}
			</div>
			{items.map((it, i) => {
				const p = appear(frame, at + 20 + i * 22, 18);
				return (
					<div
						key={it}
						style={{
							position: 'absolute',
							left: x,
							top: 330 + i * 120,
							width: 800,
							height: 95,
							boxSizing: 'border-box',
							borderRadius: 22,
							border: `3px solid ${color}`,
							background: `${color}18`,
							display: 'flex',
							alignItems: 'center',
							gap: 24,
							padding: '0 30px',
							fontSize: 36,
							fontWeight: 600,
							opacity: p,
							translate: `${(1 - p) * (x < 500 ? -80 : 80)}px 0px`,
						}}
					>
						<span style={{color, fontSize: 46, fontWeight: 800}}>{mark}</span>
						{it}
					</div>
				);
			})}
		</>
	);
};

export const TradeoffScene: React.FC = () => {
	const frame = useCurrentFrame();
	const tilt = interpolate(frame, [20, 60], [0, 1], CL);
	return (
		<Scene>
			<Header kicker="BAB 6  ·  REALITA" title="Kelebihan vs Tantangan" color={C.red} />
			<Column x={100} title="Kelebihan" color={C.green} items={PROS} mark="+" at={15} />
			<Column x={1020} title="Tantangan" color={C.red} items={CONS} mark="-" at={35} />
			<div
				style={{
					position: 'absolute',
					left: 910,
					top: 300,
					width: 4,
					height: 560,
					background: C.line,
					opacity: tilt,
				}}
			/>
			<Caption
				at={140}
				text="Bukan peluru perak: jangan mulai dari microservices untuk aplikasi kecil"
				y={930}
			/>
		</Scene>
	);
};

/* ------------------------------------------------------------------ */
/* ROADMAP                                                             */
/* ------------------------------------------------------------------ */

const STEPS = [
	{t: 'Dasar', s: 'HTTP, REST, Git, SQL', c: C.blue},
	{t: 'Monolith Rapi', s: 'Modular monolith & DDD', c: C.cyan},
	{t: 'Container', s: 'Docker & Compose', c: C.green},
	{t: 'Orkestrasi', s: 'Kubernetes, Kafka, CI/CD', c: C.orange},
	{t: 'HERO', s: 'Observability & Resilience', c: C.yellow},
];

const STEP_X = (i: number) => 100 + i * 350;
const STEP_Y = (i: number) => 690 - i * 110;

export const RoadmapScene: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();

	const climb = interpolate(frame, [60, 250], [0, 1], {
		...CL,
		easing: Easing.inOut(Easing.quad),
	});
	const pts = STEPS.map((_, i) => [STEP_X(i) + 160, STEP_Y(i) - 40] as [
		number,
		number,
	]);
	const [px, py] = along(pts, climb);

	return (
		<Scene>
			<Header kicker="BAB 7  ·  ROADMAP" title="Dari Zero ke Hero" color={C.yellow} />

			{STEPS.map((s, i) => {
				const reached = climb >= i / (STEPS.length - 1) - 0.001 && frame > 60;
				const pop = spring({
					frame: Math.max(0, frame - 15 - i * 12),
					fps,
					config: {damping: 14},
				});
				const y = STEP_Y(i);
				return (
					<React.Fragment key={s.t}>
						{/* anak tangga */}
						<div
							style={{
								position: 'absolute',
								left: STEP_X(i),
								top: y + 150,
								width: 320,
								height: 1000 - (y + 150),
								background: `linear-gradient(${s.c}33, transparent)`,
								borderTop: `3px solid ${s.c}66`,
								opacity: pop,
							}}
						/>
						<Box
							x={STEP_X(i)}
							y={y}
							w={320}
							h={150}
							color={s.c}
							fill={reached ? `${s.c}33` : C.panel}
							style={{
								scale: String(pop),
								boxShadow: reached
									? `0 0 40px ${s.c}88`
									: '0 12px 40px rgba(0,0,0,0.35)',
							}}
						>
							<div style={{fontSize: 24, fontWeight: 800, color: s.c}}>
								LANGKAH {i + 1}
							</div>
							<Label main={s.t} sub={s.s} size={34} />
						</Box>
					</React.Fragment>
				);
			})}

			{frame >= 60 ? <Packet x={px} y={py} color={C.yellow} size={34} /> : null}

			<Caption
				at={40}
				text={
					climb < 0.99
						? 'Naik satu anak tangga setiap kali, jangan loncat'
						: 'Kamu sudah sampai puncak. Selamat, Hero!'
				}
			/>
		</Scene>
	);
};

/* ------------------------------------------------------------------ */
/* PENUTUP                                                             */
/* ------------------------------------------------------------------ */

const RECAP = [
	{t: 'Pecah berdasarkan domain bisnis', c: C.blue},
	{t: 'Mandiri & longgar antar-service', c: C.green},
	{t: 'Otomasi + observability sejak awal', c: C.orange},
];

export const OutroScene: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const title = spring({frame: Math.max(0, frame - 55), fps, config: {damping: 12}});
	return (
		<Scene>
			<div
				style={{
					position: 'absolute',
					top: 130,
					left: 0,
					right: 0,
					textAlign: 'center',
					fontSize: 34,
					fontWeight: 800,
					letterSpacing: 10,
					color: C.cyan,
					opacity: appear(frame, 0, 15),
				}}
			>
				RINGKASAN
			</div>
			{RECAP.map((r, i) => {
				const a = appear(frame, 8 + i * 14, 16);
				return (
					<div
						key={r.t}
						style={{
							position: 'absolute',
							left: 400,
							top: 210 + i * 120,
							width: 1120,
							height: 94,
							boxSizing: 'border-box',
							borderRadius: 24,
							border: `3px solid ${r.c}`,
							background: `${r.c}18`,
							display: 'flex',
							alignItems: 'center',
							gap: 26,
							padding: '0 36px',
							fontSize: 40,
							fontWeight: 600,
							opacity: a,
							translate: `0px ${(1 - a) * 30}px`,
						}}
					>
						<span style={{color: r.c, fontWeight: 800}}>{i + 1}</span>
						{r.t}
					</div>
				);
			})}
			<div
				style={{
					position: 'absolute',
					top: 640,
					left: 0,
					right: 0,
					textAlign: 'center',
					fontSize: 110,
					fontWeight: 800,
					opacity: Math.min(1, title * 2),
					scale: String(0.7 + 0.3 * title),
				}}
			>
				<span style={{color: C.text}}>Kamu sekarang </span>
				<span style={{color: C.yellow}}>HERO!</span>
			</div>
			<div
				style={{
					position: 'absolute',
					top: 800,
					left: 0,
					right: 0,
					textAlign: 'center',
					fontSize: 40,
					color: C.muted,
					fontWeight: 600,
					opacity: appear(frame, 80, 20),
				}}
			>
				Terima kasih sudah menonton  ·  Microservices From Zero to Hero
			</div>
		</Scene>
	);
};
