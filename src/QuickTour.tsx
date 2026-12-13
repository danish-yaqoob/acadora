import { useEffect, useRef, useState, type Ref } from 'react';
import { ArrowLeft, ArrowRight, Check, CirclePlay, Compass, X } from 'lucide-react';
import type { Navigation } from './App';
import { tr, useLocale } from './i18n';
import { Modal } from './ui';
import './QuickTour.css';

type Page = Navigation[number][0];

const tips: Record<Page, string> = {
    Dashboard: 'Check what’s due today and see how close you are to your daily study goal.',
    'My Courses': 'Give each course a color. Select its name to see tasks, notes and study hours together.',
    Tasks: 'Add a due date to a task. Choose Today to see which deadlines still need your attention.',
    'Study Planner': 'Schedule a study session for a task, then compare planned hours with the time you studied.',
    Calendar: 'Switch between day, week and month to see events, study sessions and deadlines together.',
    'Focus Timer': 'Pick a course or task and start the timer. Pause for interruptions so only study time counts.',
    Analytics: 'Choose a date range to see which courses took the most time and when you studied most.',
    Notes: 'Link a note to a course, preview its Markdown or pin it for quick access before an exam.',
    Settings: 'Set your language and daily goal here. Download a JSON backup before changing devices.',
};

export function TourButton({ ref, start }: { ref: Ref<HTMLButtonElement>; start: () => void }) {
    return <button type="button" ref={ref} className="tour-start" onClick={start}>
        <Compass size={15} aria-hidden="true"/>{tr('Quick tour')}
    </button>;
}

const chapters = [
    [0, 'Introducing Acadora'], [4, 'Dashboard'], [8, 'Tasks'], [12, 'Calendar'],
    [16, 'Focus Timer'], [22, 'Notes'], [26, 'Analytics'], [30, 'Themes and languages'],
    [36, 'Open source'],
] as const;

function TourFilm({ close }: { close: () => void }) {
    const language = useLocale(state => state.language);
    const media = import.meta.env.BASE_URL + 'media/';
    const player = useRef<HTMLVideoElement>(null);
    const [failed, setFailed] = useState(false);
    return <Modal title={tr('Introducing Acadora')} close={close}>
        <video ref={player} className="tour-film" controls playsInline autoPlay aria-label={tr('Introducing Acadora')}
            src={media + 'acadora.mp4'} poster={media + 'poster.webp'} onError={() => setFailed(true)}>
            <track kind="captions" srcLang="en" label="English" src={media + 'acadora.en.vtt'} default={language === 'en'}/>
            <track kind="captions" srcLang="zh-CN" label="简体中文" src={media + 'acadora.zh-CN.vtt'} default={language === 'zh-CN'}/>
        </video>
        {failed ? <p className="tour-film-error" role="status">
            {tr('The film couldn’t load. Check your connection or continue the tour.')} {' '}
            <a href={media + 'acadora.mp4'} download>{tr('Download film')}</a>
        </p> : <div className="film-controls">
            <select aria-label={tr('Jump to chapter')} value="" onChange={event => {
                const video = player.current;
                if (!video || !event.target.value) return;
                video.currentTime = Number(event.target.value);
                // Native play controls remain available if autoplay is blocked.
                void video.play().catch(() => {});
            }}>
                <option value="" disabled>{tr('Jump to chapter')}</option>
                {chapters.map(([seconds, name]) => <option key={seconds} value={seconds}>
                    0:{String(seconds).padStart(2, '0')} · {tr(name)}
                </option>)}
            </select>
            <a href={media + 'acadora.mp4'} download>{tr('Download film')}</a>
        </div>}
    </Modal>;
}

export default function QuickTour({ navigation, page, navigate, close }: {
    navigation: Navigation;
    page: Page;
    navigate: (page: Page) => void;
    close: () => void;
}) {
    const [filmOpen, setFilmOpen] = useState(false);
    const watchButton = useRef<HTMLButtonElement>(null);
    const nextButton = useRef<HTMLButtonElement>(null);
    const strip = useRef<HTMLElement>(null);
    const index = navigation.findIndex(([name]) => name === page);
    const Icon = navigation[index][1];
    const first = index === 0;
    const last = index === navigation.length - 1;

    useEffect(() => { nextButton.current?.focus({ preventScroll: true }); }, []);
    useEffect(() => { strip.current?.scrollIntoView({ block: 'nearest' }); }, [page]);

    return <>
        <section ref={strip} className="quick-tour" aria-label={tr('Quick tour')}
            onKeyDown={event => { if (event.key === 'Escape') close(); }}>
            <div className="tour-mark" aria-hidden="true">
                <Icon size={21} strokeWidth={1.8}/>
                <svg viewBox="0 0 60 60" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="30" cy="30" r="26" opacity=".18"/>
                    <circle cx="30" cy="30" r="26" pathLength="1" strokeDasharray="1" strokeLinecap="round"
                        transform="rotate(-90 30 30)" strokeDashoffset={1 - (index + 1) / navigation.length}/>
                    <path d="M51 2 Q51 9 58 9 Q51 9 51 16 Q51 9 44 9 Q51 9 51 2" fill="currentColor" stroke="none"/>
                </svg>
            </div>
            <div className="tour-copy" id="tour-step" aria-live="polite" aria-atomic="true">
                <div className="tour-step">{tr('Quick tour')} <span>{index + 1} / {navigation.length}</span></div>
                <strong>{tr(page)}</strong>
                <p>{tr(tips[page])}</p>
            </div>
            <div className="tour-actions">
                {first ? <button type="button" className="secondary" ref={watchButton} aria-haspopup="dialog"
                    onClick={() => setFilmOpen(true)}>
                    <CirclePlay size={16} aria-hidden="true"/>{tr('Watch film')}
                </button> : <button type="button" className="secondary" onClick={() => {
                    if (index === 1) nextButton.current?.focus();
                    navigate(navigation[index - 1][0]);
                }}>
                    <ArrowLeft size={15} aria-hidden="true"/>{tr('Back')}
                </button>}
                <button type="button" className="primary" ref={nextButton} aria-describedby="tour-step"
                    onClick={() => last ? close() : navigate(navigation[index + 1][0])}>
                    {last ? <>{tr('Finish tour')}<Check size={15} aria-hidden="true"/></>
                        : <>{tr('Next')}<ArrowRight size={15} aria-hidden="true"/></>}
                </button>
            </div>
            <button type="button" className="tour-close" aria-label={tr('Close tour')} onClick={close}>
                <X size={17} aria-hidden="true"/>
            </button>
        </section>
        {filmOpen && <TourFilm close={() => {
            setFilmOpen(false);
            requestAnimationFrame(() => watchButton.current?.focus());
        }}/>}
    </>;
}
