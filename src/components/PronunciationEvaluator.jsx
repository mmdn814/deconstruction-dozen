import React, { useState, useEffect, useRef } from 'react';
import { Mic, Play, Square, Award, Loader2 } from 'lucide-react';
import { LANGUAGE_CONFIG, callGemini } from '../lib/core.js';
import { useI18n, getNative } from '../i18n/index.js';

// --- Pronunciation Evaluator with Real Audio Recording & Playback + 20x Muscle Memory Counter ---
export const PronunciationEvaluator = ({
  targetSentence,
  targetLang = 'en',
  readCount = 0,
  onIncrementCount
}) => {
  const { t, native } = useI18n();
  const [isRecording, setIsRecording] = useState(false);
  const [recognizedText, setRecognizedText] = useState('');
  const [aiFeedback, setAiFeedback] = useState('');
  const [loadingFeedback, setLoadingFeedback] = useState(false);
  const [audioUrl, setAudioUrl] = useState(null);
  const [isPlayingUserAudio, setIsPlayingUserAudio] = useState(false);

  const recognitionRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);
  const audioPlayerRef = useRef(null);

  useEffect(() => {
    setRecognizedText('');
    setAiFeedback('');
    if (audioUrl) {
      URL.revokeObjectURL(audioUrl);
      setAudioUrl(null);
    }
  }, [targetSentence, targetLang]);

  const stopRecording = () => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (e) {}
    }
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      try {
        mediaRecorderRef.current.stop();
      } catch (e) {}
    }
    setIsRecording(false);
  };

  const startRecording = async () => {
    setRecognizedText('');
    setAiFeedback('');
    setIsRecording(true);

    // 1. Start MediaRecorder for real voice playback
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      audioChunksRef.current = [];
      const recorder = new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) {
          audioChunksRef.current.push(e.data);
        }
      };

      recorder.onstop = () => {
        if (audioChunksRef.current.length > 0) {
          const blob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
          const url = URL.createObjectURL(blob);
          setAudioUrl((prev) => {
            if (prev) URL.revokeObjectURL(prev);
            return url;
          });
        }
        stream.getTracks().forEach((track) => track.stop());
      };

      recorder.start();
    } catch (e) {
      // Microphone stream optional if speech recognition still works
    }

    // 2. Start SpeechRecognition for AI pronunciation feedback
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      setTimeout(() => {
        stopRecording();
        setAiFeedback(t('eval.noRecognition'));
      }, 2800);
      return;
    }

    const recognition = new SpeechRec();
    recognitionRef.current = recognition;
    recognition.lang = (LANGUAGE_CONFIG[targetLang] || LANGUAGE_CONFIG.en).speechLang;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onresult = async (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript || '';
      setRecognizedText(transcript);
      stopRecording();

      if (onIncrementCount) {
        onIncrementCount(targetSentence);
      }

      setLoadingFeedback(true);
      const nativeAi = getNative(native).aiName;
      const prompt = `
        The learner is shadowing this target sentence. Compare only against it and never invent words that are not in it.
        Target sentence: "${targetSentence}"
        Speech recognition heard: "${transcript}"
        In ${nativeAi}, give short, gentle pronunciation feedback (at most two short sentences): which words were missed or mispronounced, plus one tip on linking or stress.
      `;
      const feedback = await callGemini(prompt, `You are a gentle, professional pronunciation coach. Reply in ${nativeAi}.`);
      setAiFeedback(feedback || t('eval.goodDefault'));
      setLoadingFeedback(false);
    };

    recognition.onerror = () => {
      stopRecording();
      setAiFeedback(t('eval.noSpeech'));
    };

    recognition.onend = () => {
      setIsRecording(false);
    };

    try {
      recognition.start();
    } catch (e) {
      stopRecording();
    }
  };

  const togglePlayUserAudio = () => {
    if (!audioUrl) return;
    if (isPlayingUserAudio && audioPlayerRef.current) {
      audioPlayerRef.current.pause();
      audioPlayerRef.current.currentTime = 0;
      setIsPlayingUserAudio(false);
      return;
    }
    const audio = new Audio(audioUrl);
    audioPlayerRef.current = audio;
    setIsPlayingUserAudio(true);
    audio.onended = () => setIsPlayingUserAudio(false);
    audio.onerror = () => setIsPlayingUserAudio(false);
    audio.play();
  };

  return (
    <div className="space-y-1.5">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={isRecording ? stopRecording : startRecording}
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold border transition-all ${
            isRecording
              ? 'bg-rose-600 text-white border-rose-600 animate-pulse'
              : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200/90'
          }`}
        >
          <Mic className={`w-3.5 h-3.5 ${isRecording ? 'text-white' : 'text-rose-500'}`} />
          <span>{isRecording ? t('eval.recording') : t('eval.record')}</span>
        </button>

        {audioUrl && (
          <button
            type="button"
            onClick={togglePlayUserAudio}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 transition-colors"
          >
            {isPlayingUserAudio ? (
              <>
                <Square className="w-3 h-3 fill-current" />
                <span>{t('eval.stopPlayback')}</span>
              </>
            ) : (
              <>
                <Play className="w-3 h-3 fill-current" />
                <span>{t('eval.playMine')}</span>
              </>
            )}
          </button>
        )}

        <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200/80 px-2.5 py-1 rounded-lg text-xs">
          <Award className={`w-3.5 h-3.5 ${readCount >= 20 ? 'text-amber-500' : 'text-slate-400'}`} />
          <span className="text-slate-600 font-medium">{t('eval.counter')}</span>
          <span className={`font-extrabold ${readCount >= 20 ? 'text-emerald-600' : 'text-blue-600'}`}>
            {readCount}/20
          </span>
          <button
            type="button"
            onClick={() => onIncrementCount && onIncrementCount(targetSentence)}
            className="ml-1 px-1.5 py-0.5 rounded bg-blue-600 hover:bg-blue-700 text-white text-[10.5px] font-bold transition-colors"
          >
            {t('eval.plusOne')}
          </button>
        </div>
      </div>

      {(recognizedText || loadingFeedback || aiFeedback) && (
        <div className="bg-slate-50/90 border border-slate-200/80 rounded-lg p-2 text-xs space-y-1">
          {recognizedText && (
            <div className="text-slate-600">
              <span>{t('eval.recognized')}</span>
              <span className="font-mono font-semibold text-slate-800 bg-white px-1.5 py-0.5 rounded border border-slate-200">
                {recognizedText}
              </span>
            </div>
          )}
          {loadingFeedback ? (
            <div className="flex items-center gap-1.5 text-blue-600">
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              <span>{t('eval.analyzing')}</span>
            </div>
          ) : (
            aiFeedback && (
              <div className="text-slate-700 leading-relaxed">
                <strong className="text-blue-600">{t('eval.aiLabel')}</strong>
                {aiFeedback}
              </div>
            )
          )}
        </div>
      )}
    </div>
  );
};
