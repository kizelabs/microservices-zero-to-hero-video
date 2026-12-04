import React from 'react';
import {Composition} from 'remotion';
import {MicroservicesVideo, TOTAL_FRAMES} from './MicroservicesVideo';

export const RemotionRoot: React.FC = () => {
	return (
		<Composition
			id="MicroservicesZeroToHero"
			component={MicroservicesVideo}
			durationInFrames={TOTAL_FRAMES}
			fps={30}
			width={1920}
			height={1080}
		/>
	);
};
