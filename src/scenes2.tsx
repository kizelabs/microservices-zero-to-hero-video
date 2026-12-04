import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {
	along,
	appear,
	Box,
	C,
	Caption,
	CL,
	Header,
	Label,
	lerp,
	Packet,
	Scene,
} from './ui';

type Pt = [number, number];

const Mover: React.FC<{
	pts: Pt[];
	from: number;
	to: number;
	color: string;
}> = ({pts, from, to, color}) => {
	const frame = useCurrentFrame();
	if (frame < from || frame > to) return null;
	const t = interpolate(frame, [from, to], [0, 1], CL);
	const [x, y] = along(pts, t);
	return <Packet x={x} y={y} color={color} />;
};

const SvgLine: React.FC<{
	a: Pt;
	b: Pt;
	color?: string;
	at: number;
	dashed?: boolean;
}> = ({a, b, color = C.line, at, dashed}) => {
	const frame = useCurrentFrame();
	const p = appear(frame, at, 20);
	return (
		<line
			x1={a[0]}
			y1={a[1]}
			x2={lerp(a[0], b[0], p)}
			y2={lerp(a[1], b[1], p)}
			stroke={color}
			strokeWidth={4}
			strokeDasharray={dashed ? '12 10' : undefined}
		/>
	);
};

/* ------------------------------------------------------------------ */
/* ARSITEKTUR                                                          */
/* ------------------------------------------------------------------ */

const SVC = [
	{name: 'Pengguna', color: C.blue},
	{name: 'Pesanan', color: C.green},
	{name: 'Pembayaran', color: C.orange},
	{name: 'Stok', color: C.purple},
];
const SY = [250, 410, 570, 730];

export const ArchitectureScene: React.FC = () => {
	const frame = useCurrentFrame();
	const gwGlow = interpolate(frame, [150, 165, 180], [0, 1, 0], CL);

	return (
		<Scene>
			<Header kicker="BAB 3  ·  ARSITEKTUR" title="Bagaimana Bentuknya?" color={C.purple} />

			<svg
				width={1920}
				height={1080}
				style={{position: 'absolute', left: 0, top: 0}}
			>
				<SvgLine a={[320, 530]} b={[480, 530]} at={20} />
				{SVC.map((s, i) => (
					<React.Fragment key={s.name}>
						<SvgLine a={[740, 530]} b={[1000, SY[i] + 50]} at={55 + i * 8} />
						<SvgLine
							a={[1280, SY[i] + 50]}
							b={[1450, SY[i] + 50]}
							at={85 + i * 8}
							color={s.color}
						/>
					</React.Fragment>
				))}
				<SvgLine a={[1140, 510]} b={[1140, 570]} at={95} dashed color={C.yellow} />
			</svg>

			<Box x={100} y={470} w={220} h={120} color={C.cyan} delay={5} dx={-60}>
				<Label main="Client" sub="Web / Mobile" size={32} />
			</Box>

			<Box
				x={480}
				y={440}
				w={260}
				h={180}
				color={C.yellow}
				delay={25}
				style={{boxShadow: `0 0 ${gwGlow * 60}px ${C.yellow}`}}
			>
				<Label main="API Gateway" sub="pintu masuk" size={32} />
			</Box>

			{SVC.map((s, i) => (
				<React.Fragment key={s.name}>
					<Box
						x={1000}
						y={SY[i]}
						w={280}
						h={100}
						color={s.color}
						delay={50 + i * 8}
						dx={80}
					>
						<Label main={s.name} sub="service" size={30} />
					</Box>
					<Box
						x={1450}
						y={SY[i] + 10}
						w={220}
						h={80}
						color={s.color}
						fill="#10172f"
						delay={80 + i * 8}
						dx={60}
						style={{borderRadius: 40}}
					>
						<Label main={`DB ${s.name}`} size={24} color={s.color} />
					</Box>
				</React.Fragment>
			))}

			{/* request mengalir */}
			<Mover pts={[[320, 530], [480, 530], [740, 530]]} from={115} to={150} color={C.cyan} />
			<Mover pts={[[740, 530], [1000, 460]]} from={152} to={180} color={C.cyan} />
			<Mover pts={[[1140, 510], [1140, 570]]} from={185} to={205} color={C.yellow} />
			<Mover pts={[[1280, 620], [1450, 620]]} from={208} to={230} color={C.orange} />
			{/* respons kembali */}
			<Mover
				pts={[[1450, 620], [1140, 620], [1140, 510], [1000, 460], [740, 530], [320, 530]]}
				from={235}
				to={285}
				color={C.green}
			/>

			<div
				style={{
					position: 'absolute',
					left: 1390,
					top: 840,
					width: 380,
					fontSize: 28,
					fontWeight: 800,
					color: C.green,
					opacity: appear(frame, 125),
					textAlign: 'center',
				}}
			>
				Database per service
			</div>

			<Caption
				at={20}
				text={
					frame < 110
						? 'Client hanya bicara dengan API Gateway'
						: 'Antar-service saling memanggil lewat jaringan'
				}
			/>
		</Scene>
	);
};

/* ------------------------------------------------------------------ */
/* KOMUNIKASI                                                          */
/* ------------------------------------------------------------------ */

const Panel: React.FC<{
	x: number;
	title: string;
	color: string;
	at: number;
}> = ({x, title, color, at}) => {
	const frame = useCurrentFrame();
	const a = appear(frame, at, 20);
	return (
		<div
			style={{
				position: 'absolute',
				left: x,
				top: 240,
				width: 800,
				height: 640,
				boxSizing: 'border-box',
				borderRadius: 32,
				border: `3px solid ${color}55`,
				background: '#0f1630aa',
				opacity: a,
				translate: `0px ${(1 - a) * 40}px`,
			}}
		>
			<div
				style={{
					textAlign: 'center',
					marginTop: 28,
					fontSize: 40,
					fontWeight: 800,
					color,
				}}
			>
				{title}
			</div>
		</div>
	);
};

export const CommunicationScene: React.FC = () => {
	const frame = useCurrentFrame();

	// sinkron: siklus 80 frame
	const c = Math.max(0, frame - 60) % 90;
	const syncReq = c < 30 ? c / 30 : null;
	const syncRes = c >= 45 && c < 75 ? (c - 45) / 30 : null;

	// asinkron: siklus 100 frame
	const d = Math.max(0, frame - 70) % 100;
	const toBroker = d < 30 ? d / 30 : null;
	const fan = d >= 40 && d < 75 ? (d - 40) / 35 : null;

	const active = frame >= 60;

	return (
		<Scene>
			<Header kicker="BAB 4  ·  KOMUNIKASI" title="Cara Service Berbicara" color={C.cyan} />

			<Panel x={100} title="Sinkron  (REST / gRPC)" color={C.blue} at={10} />
			<Panel x={1020} title="Asinkron  (Message Broker)" color={C.pink} at={20} />

			<svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
				<SvgLine a={[360, 540]} b={[640, 540]} at={30} color={C.blue} />
				<SvgLine a={[1220, 555]} b={[1330, 555]} at={40} color={C.pink} />
				<SvgLine a={[1510, 555]} b={[1620, 430]} at={45} color={C.pink} />
				<SvgLine a={[1510, 555]} b={[1620, 700]} at={45} color={C.pink} />
			</svg>

			{/* sinkron */}
			<Box x={140} y={480} w={220} h={120} color={C.blue} delay={25}>
				<Label main="Pesanan" size={30} />
			</Box>
			<Box x={640} y={480} w={220} h={120} color={C.green} delay={32}>
				<Label main="Stok" size={30} />
			</Box>
			{active && syncReq !== null ? (
				<>
					<Packet x={lerp(360, 640, syncReq)} y={525} color={C.blue} />
					<div
						style={{
							position: 'absolute',
							left: 400,
							top: 450,
							fontSize: 26,
							fontWeight: 800,
							color: C.blue,
						}}
					>
						GET /stok
					</div>
				</>
			) : null}
			{active && syncRes !== null ? (
				<>
					<Packet x={lerp(640, 360, syncRes)} y={565} color={C.green} />
					<div
						style={{
							position: 'absolute',
							left: 400,
							top: 590,
							fontSize: 26,
							fontWeight: 800,
							color: C.green,
						}}
					>
						200 OK
					</div>
				</>
			) : null}
			<div
				style={{
					position: 'absolute',
					left: 140,
					top: 720,
					width: 720,
					fontSize: 32,
					fontWeight: 600,
					color: C.muted,
					textAlign: 'center',
					opacity: appear(frame, 120),
				}}
			>
				Tanya langsung, <span style={{color: C.text}}>tunggu jawaban</span>.
				<br />
				Sederhana, tapi saling bergantung.
			</div>

			{/* asinkron */}
			<Box x={1050} y={500} w={170} h={110} color={C.blue} delay={35}>
				<Label main="Pesanan" size={26} />
			</Box>
			<Box x={1330} y={475} w={180} h={160} color={C.pink} delay={42}>
				<Label main="Broker" sub="Kafka / MQ" size={28} />
			</Box>
			<Box x={1620} y={380} w={170} h={100} color={C.green} delay={50}>
				<Label main="Email" size={26} />
			</Box>
			<Box x={1620} y={650} w={170} h={100} color={C.orange} delay={56}>
				<Label main="Stok" size={26} />
			</Box>
			{active && toBroker !== null ? (
				<Packet x={lerp(1220, 1330, toBroker)} y={555} color={C.pink} />
			) : null}
			{active && fan !== null ? (
				<>
					<Packet x={lerp(1510, 1620, fan)} y={lerp(555, 430, fan)} color={C.green} />
					<Packet x={lerp(1510, 1620, fan)} y={lerp(555, 700, fan)} color={C.orange} />
				</>
			) : null}
			<div
				style={{
					position: 'absolute',
					left: 1060,
					top: 790,
					width: 720,
					fontSize: 32,
					fontWeight: 600,
					color: C.muted,
					textAlign: 'center',
					opacity: appear(frame, 140),
				}}
			>
				Kirim event, <span style={{color: C.text}}>tidak menunggu</span>.
				<br />
				Longgar & tahan gangguan.
			</div>

			<Caption
				at={30}
				text={
					frame < 160
						? 'Dua gaya komunikasi: sinkron dan asinkron'
						: 'Pilih sesuai kebutuhan, sering dipakai bersamaan'
				}
			/>
		</Scene>
	);
};

/* ------------------------------------------------------------------ */
/* PILAR PENDUKUNG                                                     */
/* ------------------------------------------------------------------ */

const PILLARS = [
	{t: 'Containerization', s: 'Docker membungkus tiap service agar jalan di mana saja', c: C.blue},
	{t: 'Orkestrasi', s: 'Kubernetes mengatur, scaling & memulihkan container', c: C.cyan},
	{t: 'API Gateway', s: 'Satu pintu: routing, autentikasi, rate limit', c: C.yellow},
	{t: 'CI/CD', s: 'Build, tes & deploy otomatis untuk tiap service', c: C.green},
	{t: 'Observability', s: 'Log, metrics & tracing untuk melacak masalah', c: C.purple},
	{t: 'Resilience', s: 'Circuit breaker, retry & timeout agar tahan gagal', c: C.pink},
];

export const PillarsScene: React.FC = () => {
	return (
		<Scene>
			<Header kicker="BAB 5  ·  FONDASI" title="Enam Pilar Pendukung" color={C.yellow} />
			{PILLARS.map((p, i) => (
				<Box
					key={p.t}
					x={100 + (i % 3) * 590}
					y={250 + Math.floor(i / 3) * 330}
					w={540}
					h={290}
					color={p.c}
					delay={15 + i * 22}
					dy={50}
					style={{alignItems: 'flex-start', padding: '0 36px'}}
				>
					<div
						style={{
							width: 64,
							height: 64,
							borderRadius: 20,
							background: p.c,
							color: C.bg,
							fontSize: 38,
							fontWeight: 800,
							display: 'flex',
							alignItems: 'center',
							justifyContent: 'center',
							marginBottom: 20,
						}}
					>
						{i + 1}
					</div>
					<div style={{fontSize: 42, fontWeight: 800, marginBottom: 10}}>{p.t}</div>
					<div style={{fontSize: 28, color: C.muted, lineHeight: 1.35}}>{p.s}</div>
				</Box>
			))}
			<Caption at={150} text="Tanpa fondasi ini, microservices cepat jadi kekacauan" y={970} />
		</Scene>
	);
};
