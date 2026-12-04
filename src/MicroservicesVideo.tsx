import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {C} from './ui';
import {Intro, MonolithScene, MicroScene} from './scenes1';
import {ArchitectureScene, CommunicationScene, PillarsScene} from './scenes2';
import {TradeoffScene, RoadmapScene, OutroScene} from './scenes3';

const scenes: {name: string; Component: React.FC; duration: number}[] = [
	{name: 'Intro', Component: Intro, duration: 150},
	{name: 'Monolith', Component: MonolithScene, duration: 270},
	{name: 'Apa itu Microservices', Component: MicroScene, duration: 270},
	{name: 'Arsitektur', Component: ArchitectureScene, duration: 300},
	{name: 'Komunikasi', Component: CommunicationScene, duration: 270},
	{name: 'Pilar Pendukung', Component: PillarsScene, duration: 270},
	{name: 'Trade-off', Component: TradeoffScene, duration: 240},
	{name: 'Roadmap', Component: RoadmapScene, duration: 300},
	{name: 'Penutup', Component: OutroScene, duration: 120},
];

export const TOTAL_FRAMES = scenes.reduce((sum, s) => sum + s.duration, 0);

export const MicroservicesVideo: React.FC = () => {
	let from = 0;
	return (
		<AbsoluteFill style={{backgroundColor: C.bg}}>
			{scenes.map((s) => {
				const start = from;
				from += s.duration;
				return (
					<Sequence
						key={s.name}
						name={s.name}
						from={start}
						durationInFrames={s.duration}
					>
						<s.Component />
					</Sequence>
				);
			})}
		</AbsoluteFill>
	);
};
