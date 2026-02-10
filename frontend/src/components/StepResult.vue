<template>
  <div class="w-full flex flex-col items-center gap-[20px]">
    <div class="glass p-[20px] w-full flex flex-col items-center gap-[20px]">
      <div class="flex items-center gap-[10px]">
        <div class="w-[32px] h-[32px] rounded-full bg-emerald-500/15 flex items-center justify-center">
          <svg class="w-[16px] h-[16px] text-emerald-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <path d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <p class="text-[16px] font-semibold text-white">Видео готово</p>
      </div>

      <div class="relative w-full rounded-[14px] overflow-hidden bg-black">
        <video
          ref="videoPlayer"
          :src="videoUrl"
          class="w-full rounded-[14px]"
          controls
          playsinline
          autoplay
          loop
        />
      </div>
    </div>

    <div class="w-full flex flex-col gap-[12px]">
      <a
        :href="downloadLink"
        target="_blank"
        class="btn-primary w-full text-center block"
      >
        <span class="relative z-10 flex items-center justify-center gap-[8px]">
          <svg class="w-[20px] h-[20px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          Скачать видео
        </span>
      </a>

      <button
        class="w-full py-[16px] rounded-[16px] text-[15px] font-medium text-zinc-400 transition-colors hover:text-white hover:bg-white/[0.04]"
        @click="$emit('restart')"
      >
        Создать ещё
      </button>
    </div>
  </div>
</template>

<script>
import { getDownloadUrl } from '../api.js';

export default {
  name: 'StepResult',
  props: {
    videoUrl: { type: String, required: true },
  },
  emits: ['restart'],
  computed: {
    downloadLink() {
      return getDownloadUrl(this.videoUrl);
    },
  },
};
</script>
