import React from 'react';
import './vintagefx-tools.scss';
const CopyTrading = () => <section className='vfx-tool-page'>
    <div className='vfx-tool-heading'><div><span className='vfx-eyebrow'>VINTAGEFX.SITE / COMMUNITY</span><h1>Copy Trading</h1><p>Follow a trader's strategy only after reviewing their verified performance and risk profile.</p></div><span className='vfx-coming-pill'>CONNECTOR REQUIRED</span></div>
    <div className='vfx-copy-hero'><div><span className='vfx-eyebrow'>TRADE WITH A PLAN</span><h2>Learn from strategies.<br/>Stay in control.</h2><p>Copy trading is not connected to this website yet. This section is a ready interface placeholder; it does not copy trades or access Deriv accounts.</p></div><div className='vfx-copy-orbit'><span>VFX</span><i>↗</i><i>↘</i><i>↗</i></div></div>
    <div className='vfx-feature-grid'>{[['01 / REVIEW','Check performance','Review verified history, drawdown, trading frequency and risk before choosing any provider.'],['02 / CONTROL','Set your limits','Choose a maximum allocation and loss limit. Never risk money you cannot afford to lose.'],['03 / MONITOR','Track activity','Monitor copied positions and pause or disconnect when the service integration is available.']].map(([tag,title,desc]) => <article className='vfx-feature-card' key={tag}><span className='vfx-card-tag'>{tag}</span><h2>{title}</h2><p>{desc}</p></article>)}</div>
    <div className='vfx-info-strip'><b>Integration status</b><span>Live copy trading requires a supported provider/API, secure account authorisation and explicit user consent. No account credentials should be entered into this placeholder.</span></div>
</section>;
export default CopyTrading;
