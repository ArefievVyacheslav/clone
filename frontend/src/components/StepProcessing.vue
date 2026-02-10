<template>
  <div class="w-full flex flex-col items-center gap-[32px]">
    <div class="glass p-[40px] w-full flex flex-col items-center gap-[32px]">
      <div class="relative w-[100px] h-[100px]">
        <div class="spinner-ring"></div>
        <div class="absolute inset-0 flex items-center justify-center">
          <span class="text-[22px] font-bold text-white">{{ displayProgress }}%</span>
        </div>
      </div>

      <div class="w-full flex flex-col gap-[12px]">
        <div class="relative w-full h-[6px] rounded-full bg-white/[0.06] overflow-hidden">
          <div
            class="absolute inset-y-0 left-0 rounded-full transition-all duration-700 ease-out"
            :style="progressBarStyle"
          ></div>
          <div
            class="absolute inset-0 rounded-full"
            style="background: linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent); background-size: 200% 100%; animation: shimmer 2s infinite"
          ></div>
        </div>

        <p class="text-[14px] text-zinc-400 text-center">{{ statusText }}</p>
      </div>

      <div class="flex items-center gap-[8px] mt-[8px]">
        <div class="pulse-dot"></div>
        <p class="text-[12px] text-zinc-600">Обычно занимает 1–3 минуты</p>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'StepProcessing',
  props: {
    progress: { type: Number, default: 0 },
    statusText: { type: String, default: '' },
  },
  computed: {
    displayProgress() {
      return Math.round(this.progress);
    },
    progressBarStyle() {
      return {
        width: `${this.progress}%`,
        background: 'linear-gradient(90deg, #7c3aed, #a855f7, #d946ef)',
      };
    },
  },
};
</script>

<style scoped>
.spinner-ring {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  border: 3px solid rgba(255, 255, 255, 0.06);
  border-top-color: #a855f7;
  animation: spin-slow 1.5s linear infinite;
}

.pulse-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #a855f7;
  animation: pulse-glow 2s ease-in-out infinite;
}
</style>
