import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Music, Sparkles, Sliders, Waves } from 'lucide-react';

export const AmbientAudioPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [volume, setVolume] = useState<number>(0.25);
  const [preset, setPreset] = useState<'peaceful' | 'deep' | 'zen'>('peaceful');
  const [showControls, setShowControls] = useState<boolean>(false);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const oscillatorsRef = useRef<OscillatorNode[]>([]);
  const gainNodesRef = useRef<GainNode[]>([]);
  const lfoRef = useRef<OscillatorNode | null>(null);

  // Frequency presets for ambient chords (Hz)
  const soundscapes = {
    peaceful: {
      name: 'Peaceful Cyber Zen',
      freqs: [174, 261.63, 392.0, 523.25], // C4, G4, C5 solfeggio harmonic
      wave: 'sine' as OscillatorType,
    },
    deep: {
      name: 'Deep Space Drone',
      freqs: [110, 164.81, 220, 329.63], // A2, E3, A3, E4
      wave: 'triangle' as OscillatorType,
    },
    zen: {
      name: 'Ethereal Harmony',
      freqs: [216, 288, 360, 432], // 432Hz tuning harmony
      wave: 'sine' as OscillatorType,
    },
  };

  const stopAudio = () => {
    try {
      oscillatorsRef.current.forEach((osc) => {
        try {
          osc.stop();
          osc.disconnect();
        } catch {
          // ignore
        }
      });
      oscillatorsRef.current = [];
      gainNodesRef.current = [];
      if (lfoRef.current) {
        lfoRef.current.stop();
        lfoRef.current.disconnect();
        lfoRef.current = null;
      }
    } catch {
      // ignore
    }
  };

  const startAudio = () => {
    try {
      if (!audioCtxRef.current) {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        audioCtxRef.current = new AudioCtx();
      }

      if (audioCtxRef.current.state === 'suspended') {
        audioCtxRef.current.resume();
      }

      stopAudio();

      const ctx = audioCtxRef.current;
      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(volume, ctx.currentTime);
      masterGain.connect(ctx.destination);
      masterGainRef.current = masterGain;

      // Lowpass filter for warm ambient sound
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(600, ctx.currentTime);
      filter.Q.setValueAtTime(1.5, ctx.currentTime);
      filter.connect(masterGain);

      // Slow LFO for organic swelling
      const lfo = ctx.createOscillator();
      lfo.frequency.setValueAtTime(0.12, ctx.currentTime); // 0.12 Hz slow swell
      const lfoGain = ctx.createGain();
      lfoGain.gain.setValueAtTime(120, ctx.currentTime);
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);
      lfo.start();
      lfoRef.current = lfo;

      const currentPreset = soundscapes[preset];

      currentPreset.freqs.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();

        osc.type = currentPreset.wave;
        // Subtly detune for warm chorus effect
        const detuneAmount = (idx % 2 === 0 ? 1 : -1) * (idx * 3 + 2);
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        osc.detune.setValueAtTime(detuneAmount, ctx.currentTime);

        // Soft staggered volume gain
        const oscVol = 0.15 / (idx + 1);
        g.gain.setValueAtTime(0.001, ctx.currentTime);
        g.gain.exponentialRampToValueAtTime(oscVol, ctx.currentTime + 3 + idx * 0.5); // 3s smooth swell

        osc.connect(g);
        g.connect(filter);

        osc.start();
        oscillatorsRef.current.push(osc);
        gainNodesRef.current.push(g);
      });
    } catch (e) {
      console.error('Audio initialization error:', e);
    }
  };

  const toggleSound = () => {
    if (isPlaying) {
      if (masterGainRef.current && audioCtxRef.current) {
        masterGainRef.current.gain.exponentialRampToValueAtTime(0.0001, audioCtxRef.current.currentTime + 1);
        setTimeout(() => {
          stopAudio();
          setIsPlaying(false);
        }, 1000);
      } else {
        stopAudio();
        setIsPlaying(false);
      }
    } else {
      startAudio();
      setIsPlaying(true);
    }
  };

  useEffect(() => {
    if (isPlaying && masterGainRef.current && audioCtxRef.current) {
      masterGainRef.current.gain.setValueAtTime(volume, audioCtxRef.current.currentTime);
    }
  }, [volume]);

  useEffect(() => {
    if (isPlaying) {
      startAudio();
    }
  }, [preset]);

  useEffect(() => {
    return () => {
      stopAudio();
      if (audioCtxRef.current) {
        audioCtxRef.current.close();
      }
    };
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Expanded Controls Panel */}
      {showControls && (
        <div className="mb-3 p-4 rounded-2xl glass-card border border-slate-800 shadow-2xl bg-slate-950/90 text-white w-72 backdrop-blur-xl animate-fade-in">
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-800">
            <div className="flex items-center gap-2 text-xs font-mono text-sky-400 font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Ambient Cyber Atmosphere</span>
            </div>
            <button
              onClick={() => setShowControls(false)}
              className="text-xs text-slate-400 hover:text-white"
            >
              ✕
            </button>
          </div>

          {/* Soundscape presets */}
          <div className="space-y-2 mb-4">
            <label className="text-[11px] font-mono text-slate-400 uppercase">Soundscape Mode</label>
            <div className="grid grid-cols-1 gap-1.5">
              {(Object.keys(soundscapes) as Array<keyof typeof soundscapes>).map((key) => (
                <button
                  key={key}
                  onClick={() => setPreset(key)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-heading font-medium text-left transition-all ${
                    preset === key
                      ? 'bg-blue-600/30 text-sky-300 border border-sky-400/40'
                      : 'bg-slate-900/60 text-slate-400 hover:text-white border border-slate-800'
                  }`}
                >
                  {soundscapes[key].name}
                </button>
              ))}
            </div>
          </div>

          {/* Volume Slider */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-[11px] font-mono text-slate-400">
              <span>Volume</span>
              <span>{Math.round(volume * 100)}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="0.8"
              step="0.02"
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              className="w-full accent-sky-400 bg-slate-800 rounded-lg cursor-pointer h-1.5"
            />
          </div>
        </div>
      )}

      {/* Main Floating Trigger Button */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => setShowControls(!showControls)}
          className="p-3 rounded-full bg-slate-900/90 border border-slate-800 text-slate-400 hover:text-white hover:border-sky-400/50 shadow-xl backdrop-blur-md transition-all cursor-pointer"
          title="Sound Settings"
        >
          <Sliders className="w-4 h-4" />
        </button>

        <button
          onClick={toggleSound}
          className={`group relative flex items-center gap-3 px-4 py-3 rounded-full text-xs font-bold font-heading shadow-2xl backdrop-blur-xl border transition-all duration-300 cursor-pointer active:scale-95 ${
            isPlaying
              ? 'bg-gradient-to-r from-blue-600 to-sky-500 text-white border-sky-300/60 shadow-[0_0_25px_rgba(47,107,255,0.5)]'
              : 'bg-slate-900/90 text-slate-300 border-slate-800 hover:border-sky-400/40 hover:text-white'
          }`}
        >
          {isPlaying ? (
            <>
              <div className="flex items-center gap-1 h-3.5">
                <span className="w-1 bg-white rounded-full animate-pulse h-3" />
                <span className="w-1 bg-white rounded-full animate-pulse h-3.5 style-[animation-delay:0.2s]" />
                <span className="w-1 bg-white rounded-full animate-pulse h-2 style-[animation-delay:0.4s]" />
              </div>
              <span>Ambient Sound ON</span>
            </>
          ) : (
            <>
              <VolumeX className="w-4 h-4 text-sky-400 group-hover:scale-110 transition-transform" />
              <span>Enable Peaceful Tune</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
