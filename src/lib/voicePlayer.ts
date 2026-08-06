type StopListener = () => void;

let currentId: string | null = null;
let currentAudio: HTMLAudioElement | null = null;
const listeners = new Map<string, StopListener>();

export function subscribeVoiceStop(id: string, onStop: StopListener) {
  listeners.set(id, onStop);
  return () => {
    if (listeners.get(id) === onStop) {
      listeners.delete(id);
    }
  };
}

function notifyStop(exceptId?: string) {
  listeners.forEach((onStop, id) => {
    if (id !== exceptId) onStop();
  });
}

export async function playVoiceSample(id: string, src: string) {
  if (currentId === id && currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
    currentAudio = null;
    currentId = null;
    notifyStop();
    return false;
  }

  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
    currentAudio = null;
  }

  notifyStop(id);

  const audio = new Audio(src);
  currentAudio = audio;
  currentId = id;

  audio.addEventListener("ended", () => {
    if (currentId === id) {
      currentAudio = null;
      currentId = null;
      listeners.get(id)?.();
    }
  });

  audio.addEventListener("error", () => {
    if (currentId === id) {
      currentAudio = null;
      currentId = null;
      listeners.get(id)?.();
    }
  });

  try {
    await audio.play();
    return true;
  } catch {
    currentAudio = null;
    currentId = null;
    listeners.get(id)?.();
    return false;
  }
}

export function stopVoiceSample(id?: string) {
  if (id && currentId !== id) return;
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
  }
  currentAudio = null;
  currentId = null;
  notifyStop();
}
