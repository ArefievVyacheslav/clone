<template>
  <div class="w-full flex flex-col items-center gap-[20px]">
    <div class="glass p-[32px] w-full flex flex-col items-center gap-[20px]">
      <div class="w-[64px] h-[64px] rounded-full bg-red-500/10 flex items-center justify-center">
        <svg class="w-[28px] h-[28px] text-red-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M12 9v2m0 4h.01M12 2a10 10 0 100 20 10 10 0 000-20z" />
        </svg>
      </div>

      <div class="text-center">
        <p class="text-[18px] font-semibold text-white mb-[8px]">Ошибка</p>
        <p class="text-[14px] text-zinc-400 leading-relaxed">{{ message }}</p>
      </div>
    </div>

    <button class="btn-primary w-full" @click="$emit('retry')">
      <span class="relative z-10 flex items-center justify-center gap-[8px]">
        <svg class="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
        Попробовать снова
      </span>
    </button>
  </div>
</template>

<script>
export default {
  name: 'StepError',
  props: {
    message: { type: String, default: 'Что-то пошло не так' },
  },
  emits: ['retry'],
};
</script>
