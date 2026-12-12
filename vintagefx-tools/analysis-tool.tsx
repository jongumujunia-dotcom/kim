import React from 'react';
import './vintagefx-tools.scss';

type Tick = { quote: number; epoch: number; digit: number };
const MARKETS = [
    { label: 'Volatility 10 Index', value: 'R_10' }, { label: 'Volatility 25 Index', value: 'R_25' },
    { label: 'Volatility 50 Index', value: 'R_50' }, { label: 'Volatility 75 Index', value: 'R_75' },
    { label: 'Volatility 100 Index', value: 'R_100' }, { label: 'Volatility 10 (1s)', value: '1HZ10V' },
    { label: 'Volatility 25 (1s)', value: '1HZ25V' }, { label: 'Volatility 50 (1s)', value: '1HZ50V' },
    { label: 'Volatility 75 (1s)', value: '1HZ75V' }, { label: 'Volatility 100 (1s)', value: '1HZ100V' },
];
const AnalysisTool = () => {
    const [market, setMarket] = React.useState('R_10');
    const [ticks, setTicks] = React.useState<Tick[]>([]);
    const [status, setStatus] = React.useState('Connecting');
    const [lastTick, setLastTick] = React.useState<number | null>(null);
    React.useEffect(() => {
        let socket: WebSocket | null = null;
        let reconnectTimer: ReturnType<typeof setTimeout> | undefined;
        let cancelled = false;
        const connect = () => {
            if (cancelled) return;
            setStatus('Connecting');
            socket = new WebSocket('wss://ws.derivws.com/websockets/v3?app_id=1089');
            socket.onopen = () => { setStatus('Live'); socket?.send(JSON.stringify({ ticks: market, subscribe: 1 })); };
            socket.onmessage = event => {
                try {
                    const message = JSON.parse(event.data);
                    if (message.error) { setStatus('Unavailable'); return; }
                    if (message.msg_type === 'tick' && message.tick) {
                        const quote = Number(message.tick.quote);
                        setLastTick(quote);
                        const precision = Number(message.tick.pip_size ?? ((String(message.tick.quote).split('.')[1] || '').length));
                        const formattedQuote = quote.toFixed(Math.max(0, Math.min(precision, 10)));
                        const digit = Number(formattedQuote.slice(-1));
                        setTicks(previous => [...previous, { quote, epoch: message.tick.epoch, digit }].slice(-100));
                    }
                } catch { setStatus('Unavailable'); }
            };
            socket.onerror = () => setStatus('Connection issue');
            socket.onclose = () => { if (!cancelled) { setStatus('Reconnecting'); reconnectTimer = setTimeout(connect, 2500); } };
        };
        setTicks([]); setLastTick(null); connect();
        return () => { cancelled = true; if (reconnectTimer) clearTimeout(reconnectTimer); socket?.close(); };
    }, [market]);
    const counts = Array.from({ length: 10 }, (_, digit) => ticks.reduce((sum, tick) => sum + (tick.digit === digit ? 1 : 0), 0));
    const ranked = counts.map((count, digit) => ({ digit, count })).sort((a, b) => b.count - a.count);
    const total = ticks.length, most = ranked[0], second = ranked[1];
    const least = [...ranked].sort((a, b) => a.count - b.count)[0];
    const probability = (count: number) => total ? count / total * 100 : 0;
    return <section className='vfx-tool-page'>
        <div className='vfx-tool-heading'><div><span className='vfx-eyebrow'>VINTAGEFX.SITE / LIVE MARKET DATA</span><h1>Digit Analysis Lab</h1><p>Track the last 100 ticks and review digit frequency. Statistics are descriptive, not guaranteed predictions.</p></div><span className={`vfx-live-pill ${status === 'Live' ? 'is-live' : ''}`}><i />{status}</span></div>
        <div className='vfx-toolbar'><label htmlFor='vfx-market'>Market</label><select id='vfx-market' value={market} onChange={event => setMarket(event.target.value)}>{MARKETS.map(item => <option value={item.value} key={item.value}>{item.label}</option>)}</select><span className='vfx-tick-count'>{total}/100 ticks collected</span></div>
        <div className='vfx-stat-grid'>
            <article className='vfx-stat-card'><span>Most appearing</span><strong>{total ? most.digit : '—'}</strong><small>{total ? `${probability(most.count).toFixed(1)}% of sample` : 'Waiting for ticks'}</small></article>
            <article className='vfx-stat-card'><span>Second most</span><strong>{total ? second.digit : '—'}</strong><small>{total ? `${probability(second.count).toFixed(1)}% of sample` : 'Waiting for ticks'}</small></article>
            <article className='vfx-stat-card'><span>Least appearing</span><strong>{total ? least.digit : '—'}</strong><small>{total ? `${probability(least.count).toFixed(1)}% of sample` : 'Waiting for ticks'}</small></article>
            <article className='vfx-stat-card'><span>Latest quote</span><strong className='vfx-quote'>{lastTick === null ? '—' : lastTick}</strong><small>{total ? 'Latest received tick' : 'Waiting for ticks'}</small></article>
        </div>
        <div className='vfx-panel'><div className='vfx-panel-title'><div><h2>Deriv-style D Circles</h2><p>Live digit appearance across the collected sample</p></div><span>{total} samples</span></div>
            <div className='vfx-digit-circles'>{counts.map((count, digit) => <div className={`vfx-digit-item ${total && digit === most.digit ? 'is-most' : ''} ${total && digit === least.digit ? 'is-least' : ''}`} key={digit}><div className='vfx-digit-circle'>{digit}</div><b>{total ? probability(count).toFixed(1) : '0.0'}%</b><small>{count} ticks</small></div>)}</div>
            <div className='vfx-probability-list'>{counts.map((count, digit) => <div className='vfx-probability-row' key={digit}><b>{digit}</b><div className='vfx-bar-track'><span style={{ width: `${probability(count)}%` }} /></div><small>{probability(count).toFixed(1)}%</small></div>)}</div>
        </div>
        <div className='vfx-bottom-grid'>
            <div className='vfx-panel'><div className='vfx-panel-title'><div><h2>Entry point indicator</h2><p>Frequency-based observation only</p></div></div><div className='vfx-entry-display'><div className='vfx-entry-number'>{total ? second.digit : '—'}</div><div><b>Second most appearing digit</b><p>{total ? `Digit ${second.digit} currently ranks second in this sample. This is not a trade signal.` : 'Waiting for enough live ticks to calculate a ranking.'}</p></div></div><div className='vfx-caution'>Past digit frequency does not predict the next tick. Use a demo account and manage risk.</div></div>
            <div className='vfx-panel'><div className='vfx-panel-title'><div><h2>Recent ticks</h2><p>Most recent market quotes</p></div></div><div className='vfx-recent-ticks'>{ticks.slice(-8).reverse().map((tick, index) => <div key={`${tick.epoch}-${index}`}><span>{new Date(tick.epoch * 1000).toLocaleTimeString()}</span><b>{tick.quote}</b><em>Digit {tick.digit}</em></div>)}{!ticks.length && <p className='vfx-empty'>Live ticks will appear here.</p>}</div></div>
        </div>
    </section>;
};
export default AnalysisTool;
