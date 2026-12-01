// 变时态 / 扩句练习的音频：scripts/sentence-audio.py 生成，真人录音优先，其余为合成
import drillAudio from './drills-audio.json';

export const getDrillAudio = (key) => {
  const entry = drillAudio[key];
  if (!entry) return null;
  return { ...entry, url: `/audio/drills/${key.split('_')[0]}/${key}.mp3` };
};
