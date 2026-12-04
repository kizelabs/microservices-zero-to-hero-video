import React from 'react';
import {
	Easing,
	interpolate,
	spring,
	useCurrentFrame,
	useVideoConfig,
} from 'remotion';
import {
	appear,
	Box,
	C,
	Caption,
	CL,
	Header,
	Label,
	lerp,
	Scene,
} from './ui';

/* ------------------------------------------------------------------ */
/* INTRO                                                               */
/* ------------------------------------------------------------------ */

const TITLE = 'MICROSERVICES'.split('');

export const Intro: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const sub = appear(frame, 55, 20);
	const bar = interpolate(frame, [75, 135], [0, 1], {
		...CL,
		easing: Easing.inOut(Easing.cubic),
	});
	const kick = appear(frame, 5, 20);

	return (
		<Scene>
			{/* kubus-kubus kecil melayang */}
			{Array.from({length: 10}).map((_, i) => {
				const colors = [C.blue, C.green, C.orange, C.purple, C.pink];
				const x = 120 + ((i * 197) % 1700);
				const y = 120 + ((i * 331) % 840);
				const s = spring({frame: frame - i * 3, fps, config: {damping: 14}});
				return (
					<div
						key={i}
						style={{
							position: 'absolute',
							left: x,
							top: y + Math.sin((frame + i * 20) / 18) * 14,
							width: 54,
							height: 54,
							borderRadius: 14,
							border: `3px solid ${colors[i % 5]}`,
							background: `${colors[i % 5]}22`,
							scale: String(s),
							rotate: `${(frame + i * 30) / 2}deg`,
							opacity: 0.7,
						}}
					/>
				);
			})}

			<div
				style={{
					position: 'absolute',
					top: 270,
					left: 0,
					right: 0,
					textAlign: 'center',
					fontSize: 30,
					fontWeight: 800,
					letterSpacing: 14,
					color: C.cyan,
					opacity: kick,
				}}
			>
				SERI BELAJAR ARSITEKTUR SOFTWARE
			</div>

			<div
				style={{
					position: 'absolute',
					top: 350,
					left: 0,
					right: 0,
					display: 'flex',
					justifyContent: 'center',
				}}
			>
				{TITLE.map((ch, i) => {
					const s = spring({
						frame: Math.max(0, frame - 12 - i * 2),
						fps,
						config: {damping: 12, stiffness: 140},
					});
					return (
						<span
							key={i}
							style={{
								fontSize: 160,
								fontWeight: 800,
								display: 'inline-block',
								opacity: Math.min(1, s * 2),
								translate: `0px ${(1 - s) * 120}px`,
								color: i % 2 ? C.text : C.blue,
							}}
						>
							{ch}
						</span>
					);
				})}
			</div>

			<div
				style={{
					position: 'absolute',
					top: 580,
					left: 0,
					right: 0,
					textAlign: 'center',
					fontSize: 72,
					fontWeight: 800,
					opacity: sub,
					translate: `0px ${(1 - sub) * 30}px`,
				}}
			>
				<span style={{color: C.muted}}>From Zero</span>
				<span style={{color: C.muted}}> to </span>
				<span style={{color: C.yellow}}>Hero</span>
			</div>

			{/* progress Zero -> Hero */}
			<div
				style={{
					position: 'absolute',
					left: 460,
					top: 780,
					width: 1000,
					height: 10,
					borderRadius: 10,
					background: C.line,
					opacity: sub,
				}}
			>
				<div
					style={{
						width: `${bar * 100}%`,
						height: '100%',
						borderRadius: 10,
						background: `linear-gradient(90deg, ${C.blue}, ${C.yellow})`,
					}}
				/>
				<div
					style={{
						position: 'absolute',
						left: `${bar * 100}%`,
						top: -11,
						width: 32,
						height: 32,
						marginLeft: -16,
						borderRadius: 32,
						background: C.yellow,
						boxShadow: `0 0 30px 8px ${C.yellow}`,
					}}
				/>
				<div
					style={{
						position: 'absolute',
						left: 0,
						top: 34,
						fontSize: 26,
						fontWeight: 800,
						color: C.muted,
					}}
				>
					ZERO
				</div>
				<div
					style={{
						position: 'absolute',
						right: 0,
						top: 34,
						fontSize: 26,
						fontWeight: 800,
						color: C.yellow,
					}}
				>
					HERO
				</div>
			</div>
		</Scene>
	);
};

/* ------------------------------------------------------------------ */
/* MONOLITH                                                            */
/* ------------------------------------------------------------------ */

const MODULES = [
	'Pengguna',
	'Produk',
	'Keranjang',
	'Pembayaran',
	'Notifikasi',
	'Laporan',
];

const PROBLEMS = [
	'Deploy lambat & berisiko',
	'Scaling harus satu paket penuh',
	'Terkunci pada satu teknologi',
	'Tim saling menunggu & bentrok',
];

export const MonolithScene: React.FC = () => {
	const frame = useCurrentFrame();
	const shakeAmp = interpolate(frame, [140, 150, 215], [0, 10, 0], CL);
	const shake = Math.sin(frame * 2.2) * shakeAmp;
	const bug = frame >= 140;

	return (
		<Scene>
			<Header kicker="BAB 1  ·  ZERO" title="Mulai dari Monolith" color={C.orange} />

			<div style={{position: 'absolute', left: 0, top: 0, translate: `${shake}px 0px`}}>
				<Box
					x={100}
					y={250}
					w={900}
					h={620}
					color={bug ? C.red : C.blue}
					fill="#101733"
					delay={5}
					style={{borderStyle: 'dashed'}}
				/>
				<div
					style={{
						position: 'absolute',
						left: 130,
						top: 270,
						fontSize: 30,
						fontWeight: 800,
						letterSpacing: 6,
						color: bug ? C.red : C.blue,
						opacity: appear(frame, 10),
					}}
				>
					SATU APLIKASI BESAR
				</div>
				{MODULES.map((m, i) => {
					const failed = i === 3 ? frame >= 140 : frame >= 170 + i * 6;
					return (
						<Box
							key={m}
							x={140 + (i % 3) * 280}
							y={340 + Math.floor(i / 3) * 210}
							w={250}
							h={170}
							color={failed ? C.red : C.green}
							fill={failed ? '#3a1520' : C.panel}
							delay={25 + i * 10}
							dy={40}
						>
							<Label main={m} size={30} color={failed ? C.red : C.text} />
						</Box>
					);
				})}
				<div
					style={{
						position: 'absolute',
						left: 130,
						top: 780,
						fontSize: 28,
						color: C.muted,
						fontWeight: 600,
						opacity: appear(frame, 95),
					}}
				>
					1 kode  ·  1 database  ·  1 kali deploy
				</div>
			</div>

			{/* label BUG */}
			{bug ? (
				<div
					style={{
						position: 'absolute',
						left: 190,
						top: 560,
						padding: '8px 22px',
						borderRadius: 14,
						background: C.red,
						color: '#fff',
						fontWeight: 800,
						fontSize: 32,
						opacity: appear(frame, 140, 8),
						scale: String(interpolate(frame, [140, 150], [1.8, 1], CL)),
					}}
				>
					BUG!
				</div>
			) : null}

			{/* daftar masalah */}
			{PROBLEMS.map((p, i) => {
				const a = appear(frame, 160 + i * 20, 18);
				return (
					<div
						key={p}
						style={{
							position: 'absolute',
							left: 1080,
							top: 290 + i * 135,
							width: 740,
							height: 100,
							boxSizing: 'border-box',
							borderRadius: 22,
							border: `3px solid ${C.red}`,
							background: '#2a1220',
							display: 'flex',
							alignItems: 'center',
							gap: 22,
							padding: '0 30px',
							fontSize: 36,
							fontWeight: 600,
							opacity: a,
							translate: `${(1 - a) * 80}px 0px`,
						}}
					>
						<span style={{color: C.red, fontWeight: 800, fontSize: 44}}>!</span>
						{p}
					</div>
				);
			})}

			<Caption
				at={30}
				text={
					frame < 140
						? 'Semua fitur hidup di dalam satu aplikasi besar'
						: 'Satu bug bisa menjatuhkan seluruh aplikasi'
				}
			/>
		</Scene>
	);
};

/* ------------------------------------------------------------------ */
/* APA ITU MICROSERVICES                                               */
/* ------------------------------------------------------------------ */

const SERVICE_COLORS = [C.blue, C.green, C.orange, C.purple, C.pink];
const SERVICES = ['Pengguna', 'Produk', 'Keranjang', 'Pembayaran', 'Notifikasi'];
const CHIPS = [
	'Berdiri sendiri',
	'Database sendiri',
	'Deploy independen',
];

export const MicroScene: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const split = spring({
		frame: Math.max(0, frame - 45),
		fps,
		config: {damping: 16, stiffness: 70},
	});
	const outer = interpolate(frame, [45, 70], [1, 0], CL);

	return (
		<Scene>
			<Header kicker="BAB 2  ·  APA ITU?" title="Microservices" color={C.green} />

			<div
				style={{
					position: 'absolute',
					left: 540,
					top: 290,
					width: 860,
					height: 360,
					borderRadius: 28,
					border: `3px dashed ${C.blue}`,
					opacity: outer * appear(frame, 0, 10),
				}}
			/>

			{SERVICES.map((s, i) => {
				const sx = 570 + (i % 3) * 280;
				const sy = 320 + Math.floor(i / 3) * 160;
				const ex = 100 + i * 350;
				const ey = 400;
				const appearS = spring({
					frame: Math.max(0, frame - i * 5),
					fps,
					config: {damping: 14},
				});
				return (
					<React.Fragment key={s}>
						<Box
							x={lerp(sx, ex, split)}
							y={lerp(sy, ey, split)}
							w={lerp(250, 300, split)}
							h={lerp(130, 150, split)}
							color={SERVICE_COLORS[i]}
							style={{scale: String(appearS)}}
						>
							<Label main={s} size={30} />
							<div
								style={{
									fontSize: 22,
									color: SERVICE_COLORS[i],
									fontWeight: 600,
									opacity: appear(frame, 90 + i * 4),
								}}
							>
								service
							</div>
						</Box>
						{/* database */}
						<Box
							x={ex + 50}
							y={640}
							w={200}
							h={90}
							color={SERVICE_COLORS[i]}
							fill="#10172f"
							delay={105 + i * 8}
							dy={-40}
							style={{borderRadius: 45}}
						>
							<Label main="DB" size={28} color={SERVICE_COLORS[i]} />
						</Box>
						{/* garis ke DB */}
						<div
							style={{
								position: 'absolute',
								left: ex + 148,
								top: 550,
								width: 4,
								height: 90,
								background: SERVICE_COLORS[i],
								opacity: appear(frame, 110 + i * 8) * 0.8,
							}}
						/>
					</React.Fragment>
				);
			})}

			{CHIPS.map((c, i) => {
				const a = appear(frame, 160 + i * 22, 18);
				return (
					<div
						key={c}
						style={{
							position: 'absolute',
							left: 330 + i * 450,
							top: 800,
							width: 400,
							height: 80,
							borderRadius: 40,
							background: `${C.green}22`,
							border: `3px solid ${C.green}`,
							display: 'flex',
							alignItems: 'center',
							justifyContent: 'center',
							fontSize: 34,
							fontWeight: 800,
							color: C.green,
							opacity: a,
							scale: String(lerp(0.7, 1, a)),
						}}
					>
						{c}
					</div>
				);
			})}

			<Caption
				at={20}
				y={950}
				text={
					frame < 90
						? 'Pecah aplikasi besar menjadi layanan-layanan kecil'
						: 'Setiap layanan fokus pada satu tugas bisnis'
				}
			/>
		</Scene>
	);
};
