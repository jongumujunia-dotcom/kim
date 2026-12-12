import React from 'react';
import './vintagefx-tools.scss';
const FreeBots = ({ onOpenBotBuilder }: { onOpenBotBuilder: () => void }) => <section className='vfx-tool-page'>
    <div className='vfx-tool-heading'><div><span className='vfx-eyebrow'>VINTAGEFX.SITE / STRATEGY CENTRE</span><h1>Free Bots</h1><p>Explore starter bot ideas and open the existing Deriv Bot Builder to inspect or customise a strategy.</p></div></div>
    <div className='vfx-feature-grid'>{[
        ['Digit Over / Under', 'A starter concept for digit contracts with configurable prediction and stake settings.', 'DIGITS'],
        ['Even / Odd', 'A simple even-or-odd strategy template concept. Test carefully on a demo account.', 'DIGITS'],
        ['Rise / Fall', 'A directional contract starter concept with configurable duration and risk limits.', 'DIRECTION'],
    ].map(([title, description, tag]) => <article className='vfx-feature-card' key={title}><span className='vfx-card-tag'>{tag}</span><h2>{title}</h2><p>{description}</p><button onClick={onOpenBotBuilder}>Open Bot Builder <span>↗</span></button></article>)}</div>
    <div className='vfx-info-strip'><b>Important</b><span>These are starter categories, not pre-built profitable bots. No bot is guaranteed to make money. Review every block, set stop-loss limits, and test in demo first.</span></div>
</section>;
export default FreeBots;
