import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { DonationButton } from './components/DonationButton';
import { DonationFeed } from './components/DonationFeed';
import { DonationModal } from './components/DonationModal';
import { DuckIcon } from './components/DuckIcon';
import { DuckPool } from './components/DuckPool';
import { Header } from './components/Header';
import { Leaderboard } from './components/Leaderboard';
import { MilestoneCard } from './components/MilestoneCard';
import { DUCK_LEVELS, MILESTONES, formatEuros, levelForAmount } from './levels';
import { AchievementsCard } from './components/AchievementsCard';
import type { Donation, DonorSummary, DuckData } from './types';

const STORAGE_KEY = 'duckforabuck:v1';
const SHARE_URL = 'https://atuch17.github.io/DuckForABuck/';

interface StoredState {
  ducks: DuckData[];
  donations: Donation[];
  soundOn: boolean;
  night: boolean;
  nextId: number;
}

/** Posición aleatoria dentro del círculo de la piscina (con margen). */
const randomPoolPosition = (): { x: number; y: number } => {
  const radius = 40;
  let x = 50;
  let y = 50;
  do {
    x = 50 + (Math.random() * 2 - 1) * radius;
    y = 50 + (Math.random() * 2 - 1) * radius;
  } while (Math.hypot(x - 50, y - 50) > radius);
  return { x, y };
};

const scaleForAmount = (amount: number): number =>
  Math.min(2.6, 0.75 + Math.log10(amount + 1) * 0.85);

const makeDuck = (id: number, name: string, amount: number, at: number): DuckData => {
  const { x, y } = randomPoolPosition();
  return {
    id,
    x,
    y,
    rotation: Math.round(Math.random() * 40 - 20),
    scale: scaleForAmount(amount),
    animationDelay: `${(Math.random() * 2).toFixed(2)}s`,
    animationDuration: `${(6 + Math.random() * 6).toFixed(1)}s`,
    donorName: name,
    amount,
    variant: levelForAmount(amount).variant,
    createdAt: at,
  };
};

/** Estado inicial de la demo: unos patos de ejemplo para que la piscina no dé pena. */
const seedState = (): StoredState => {
  const now = Date.now();
  const examples: Array<[string, number, number]> = [
    ['La vecina del 3º', 5, 1000 * 60 * 60 * 26],
    ['Capitán Cuac', 10, 1000 * 60 * 60 * 5],
    ['Pato Anónimo', 1, 1000 * 60 * 60 * 3],
    ['Marina', 3, 1000 * 60 * 47],
    ['El primo de Cuenca', 20, 1000 * 60 * 12],
  ];
  const ducks: DuckData[] = [];
  const donations: Donation[] = [];
  examples.forEach(([name, amount, ago], index) => {
    const at = now - ago;
    const level = levelForAmount(amount);
    ducks.push(makeDuck(index + 1, name, amount, at));
    donations.push({
      id: index + 1,
      name,
      amount,
      variant: level.variant,
      levelName: level.name,
      at,
    });
  });
  donations.sort((a, b) => b.at - a.at);
  return { ducks, donations, soundOn: true, night: window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false, nextId: examples.length + 1 };
};

const loadState = (): StoredState => {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return seedState();
    const parsed = JSON.parse(raw) as Partial<StoredState>;
    if (!Array.isArray(parsed.ducks) || !Array.isArray(parsed.donations)) return seedState();
    return {
      ducks: parsed.ducks,
      donations: parsed.donations,
      soundOn: parsed.soundOn !== false,
      night: parsed.night === true,
      nextId: typeof parsed.nextId === 'number' ? parsed.nextId : parsed.ducks.length + 1,
    };
  } catch {
    return seedState();
  }
};

/** Chapuzón + cuac sintetizados con WebAudio, sin archivos de sonido. */
const playSplashSound = () => {
  try {
    const AudioCtor =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtor) return;
    const context = new AudioCtor();
    const now = context.currentTime;
    const duration = 0.55;

    const buffer = context.createBuffer(1, context.sampleRate * duration, context.sampleRate);
    const channel = buffer.getChannelData(0);
    for (let i = 0; i < channel.length; i += 1) {
      channel[i] = (Math.random() * 2 - 1) * (1 - i / channel.length);
    }
    const noise = context.createBufferSource();
    noise.buffer = buffer;
    const filter = context.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2200, now);
    filter.frequency.exponentialRampToValueAtTime(140, now + duration * 0.8);
    const noiseGain = context.createGain();
    noiseGain.gain.setValueAtTime(0.0001, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.45, now + 0.05);
    noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    noise.connect(filter).connect(noiseGain).connect(context.destination);
    noise.start(now);

    // Cuac: dos tonos cortos descendentes con un toque de sierra.
    [0.08, 0.24].forEach((offset) => {
      const osc = context.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(520, now + offset);
      osc.frequency.exponentialRampToValueAtTime(240, now + offset + 0.11);
      const quackFilter = context.createBiquadFilter();
      quackFilter.type = 'bandpass';
      quackFilter.frequency.value = 900;
      quackFilter.Q.value = 2.5;
      const quackGain = context.createGain();
      quackGain.gain.setValueAtTime(0.0001, now + offset);
      quackGain.gain.exponentialRampToValueAtTime(0.16, now + offset + 0.02);
      quackGain.gain.exponentialRampToValueAtTime(0.0001, now + offset + 0.13);
      osc.connect(quackFilter).connect(quackGain).connect(context.destination);
      osc.start(now + offset);
      osc.stop(now + offset + 0.15);
    });

    window.setTimeout(() => {
      void context.close().catch(() => undefined);
    }, 900);
  } catch {
    // Sin sonido no pasa nada: el pato cae igual.
  }
};

const App: React.FC = () => {
  const [state, setState] = useState<StoredState>(loadState);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLaunching, setIsLaunching] = useState(false);
  const [donorName, setDonorName] = useState('');
  const [amount, setAmount] = useState(5);
  const [splashDuckId, setSplashDuckId] = useState<number | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [confetti, setConfetti] = useState<number>(0);
  const toastTimer = useRef<number | null>(null);
  const launchTimer = useRef<number | null>(null);

  const { ducks, donations, soundOn, night } = state;
  const total = useMemo(
    () => donations.reduce((sum, donation) => sum + donation.amount, 0),
    [donations],
  );

  const donors = useMemo<DonorSummary[]>(() => {
    const byName = new Map<string, DonorSummary>();
    for (const donation of donations) {
      const existing = byName.get(donation.name);
      if (!existing) {
        byName.set(donation.name, {
          name: donation.name,
          total: donation.amount,
          ducks: 1,
          bestVariant: donation.variant,
        });
      } else {
        existing.total += donation.amount;
        existing.ducks += 1;
      }
    }
    // Mejor variante = la de su donación individual más grande.
    for (const summary of byName.values()) {
      const best = donations
        .filter((donation) => donation.name === summary.name)
        .reduce((max, donation) => Math.max(max, donation.amount), 0);
      summary.bestVariant = levelForAmount(best).variant;
    }
    return [...byName.values()].sort((a, b) => b.total - a.total || b.ducks - a.ducks);
  }, [donations]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Modo privado o almacenamiento lleno: la demo sigue en memoria.
    }
  }, [state]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;
      if (event.key.toLowerCase() === 'd' && !isModalOpen) setIsModalOpen(true);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isModalOpen]);

  useEffect(
    () => () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current);
      if (launchTimer.current) window.clearTimeout(launchTimer.current);
    },
    [],
  );

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 3600);
  }, []);

  const handleConfirmDonation = useCallback(
    (confirmedAmount: number) => {
      const finalAmount = Math.min(500, Math.max(1, Math.round(confirmedAmount) || 1));
      const name = donorName.trim() === '' ? 'Pato Anónimo' : donorName.trim();
      const level = levelForAmount(finalAmount);
      setIsModalOpen(false);
      setIsLaunching(true);

      const previousTotal = donations.reduce((sum, d) => sum + d.amount, 0);
      const crossed = MILESTONES.find((m) => previousTotal < m.target && previousTotal + finalAmount >= m.target);
      launchTimer.current = window.setTimeout(() => {
        const at = Date.now();
        setState((previous) => {
          const duck = makeDuck(previous.nextId, name, finalAmount, at);
          setSplashDuckId(duck.id);
          return {
            ...previous,
            ducks: [...previous.ducks, duck],
            donations: [
              {
                id: previous.nextId,
                name,
                amount: finalAmount,
                variant: level.variant,
                levelName: level.name,
                at,
              },
              ...previous.donations,
            ],
            nextId: previous.nextId + 1,
          };
        });
        if (soundOn) playSplashSound();
        setIsLaunching(false);
        setDonorName('');
        setAmount(5);
        if (crossed) {
          setConfetti(Date.now());
          window.setTimeout(() => setConfetti(0), 3200);
          showToast(`${crossed.emoji} ¡HITO CONSEGUIDO: ${crossed.name}! ${name} lo ha desbloqueado con su ${level.name.toLowerCase()}.`);
        } else {
          showToast(
            `${level.emoji} ¡${name} ha lanzado un ${level.name.toLowerCase()} de ${formatEuros(finalAmount)}!`,
          );
        }
        window.setTimeout(() => setSplashDuckId(null), 1800);
      }, 650);
    },
    [donations, donorName, showToast, soundOn],
  );

  const handleDuckClick = useCallback((duck: DuckData) => {
    if (soundOn) playSplashSound();
    const level = levelForAmount(duck.amount);
    showToast(`${level.emoji} ${duck.donorName} · ${level.name} · ${formatEuros(duck.amount)} de mentira. ¡Cuac!`);
  }, [showToast, soundOn]);

  const handleShare = useCallback(async () => {
    const text = `🦆 Ya hay ${ducks.length} patos y ${formatEuros(total)} de mentira en la piscina de DuckForABuck. ¿Añades el tuyo?`;
    const shareData = { title: 'DuckForABuck 🦆', text, url: SHARE_URL };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
        return;
      }
      throw new Error('Web Share no disponible');
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return;
      try {
        await navigator.clipboard.writeText(`${text} ${SHARE_URL}`);
        showToast('🔗 Enlace copiado. ¡A repartir patos!');
      } catch {
        showToast(`Copia este enlace: ${SHARE_URL}`);
      }
    }
  }, [ducks.length, showToast, total]);

  const handleReset = useCallback(() => {
    const confirmed = window.confirm(
      '¿Reiniciar la demo? Se vaciará tu piscina y volverán los patos de ejemplo.',
    );
    if (!confirmed) return;
    setState((previous) => ({ ...seedState(), soundOn: previous.soundOn, night: previous.night }));
    setSplashDuckId(null);
    showToast('🧹 Piscina reiniciada. Patos de ejemplo de vuelta al agua.');
  }, [showToast]);

  return (
    <div className={`page${night ? ' page--night' : ''}`}>
      <Header totalAmountRaised={total} duckCount={ducks.length} donorCount={donors.length} />

      <main className="layout">
        <section className="pool-column" aria-label="Piscina de patos">
          <DuckPool ducks={ducks} splashDuckId={splashDuckId} onDuckClick={handleDuckClick} />
          <p className="pool-hint">👆 Toca un pato para saludarlo</p>
          <DonationButton onClick={() => setIsModalOpen(true)} isLoading={isLaunching} />
          <div className="toolbar">
            <button type="button" className="button button--soft" onClick={handleShare}>
              📤 Compartir
            </button>
            <button
              type="button"
              className="button button--soft"
              onClick={() =>
                setState((previous) => ({ ...previous, soundOn: !previous.soundOn }))
              }
              aria-pressed={soundOn}
            >
              {soundOn ? '🔊 Sonido sí' : '🔇 Sonido no'}
            </button>
            <button
              type="button"
              className="button button--soft"
              onClick={() => setState((previous) => ({ ...previous, night: !previous.night }))}
              aria-pressed={night}
            >
              {night ? '☀️ Modo día' : '🌙 Modo noche'}
            </button>
            <a
              className="button button--soft button--link"
              href={`https://wa.me/?text=${encodeURIComponent(`🦆 Ya hay ${ducks.length} patos en DuckForABuck. Añade el tuyo (es demo, sin pagos reales): ${SHARE_URL}`)}`}
              target="_blank"
              rel="noreferrer"
            >
              💬 WhatsApp
            </a>
            <button type="button" className="button button--soft" onClick={handleReset}>
              🔄 Reiniciar demo
            </button>
          </div>
          <p className="demo-note">
            🎭 <strong>Demo sin pagos reales:</strong> no se cobra dinero ni se guarda nada fuera
            de tu navegador. Tu piscina se guarda en este dispositivo (localStorage).
          </p>
        </section>

        <div className="side-column">
          <MilestoneCard total={total} />
          <AchievementsCard ducks={ducks} donations={donations} donorCount={donors.length} total={total} />
          <Leaderboard donors={donors} latestDonorName={donations[0]?.name ?? null} />
          <DonationFeed donations={donations} />
        </div>
      </main>

      <section className="levels" aria-labelledby="levels-title">
        <h2 id="levels-title">🦆 Niveles de pato</h2>
        <p>Según el importe de mentira, tu pato sube de categoría. Consejo de socorrista: pulsa la tecla <kbd>D</kbd> para lanzar uno sin tocar el ratón.</p>
        <ul className="levels-grid">
          {[...DUCK_LEVELS].reverse().map((level) => (
            <li key={level.variant} className={`level-card${donations.some((d) => d.variant === level.variant) ? ' level-card--unlocked' : ''}`}>
              {donations.some((d) => d.variant === level.variant) && <span className="level-unlocked">✅ En tu piscina</span>}
              <div className="level-icon">
                <DuckIcon variant={level.variant} />
              </div>
              <strong>
                {level.emoji} {level.name}
              </strong>
              <span>desde {formatEuros(level.min)}</span>
              <small>{level.blurb}</small>
            </li>
          ))}
        </ul>
      </section>

      <footer className="footer">
        <p>
          Hecho con 🦆 por Adrián ·{' '}
          <a href="https://github.com/atuch17/DuckForABuck" target="_blank" rel="noreferrer">
            Código en GitHub
          </a>{' '}
          · Ningún pato de verdad ha sido lanzado a ninguna piscina.
        </p>
      </footer>

      <DonationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={handleConfirmDonation}
        name={donorName}
        setName={setDonorName}
        amount={amount}
        setAmount={setAmount}
      />

      {confetti > 0 && (
        <div className="confetti" aria-hidden="true" key={confetti}>
          {['🦆','✨','🎉','💦','🦆','⭐','🎊','🦢','💛','🦆','✨','🎉'].map((emoji, i) => (
            <span key={i} style={{ left: `${4 + i * 8}%`, animationDelay: `${(i % 5) * 0.16}s` }}>{emoji}</span>
          ))}
        </div>
      )}

      <button type="button" className="sticky-cta" onClick={() => setIsModalOpen(true)}>
        🦆 Añadir mi pato
      </button>

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </div>
  );
};

export default App;
