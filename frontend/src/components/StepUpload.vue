<template>
  <div class="w-full flex flex-col gap-[20px]">
    <div class="glass p-[20px] flex flex-col gap-[16px]">
      <div class="flex items-center gap-[12px] mb-[4px]">
        <div class="flex items-center justify-center w-[36px] h-[36px] rounded-[10px] bg-violet-500/10">
          <svg class="w-[18px] h-[18px] text-violet-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
        </div>
        <div>
          <p class="text-[15px] font-semibold text-white">Ваше фото</p>
          <p class="text-[12px] text-zinc-500">Чёткое фото в полный рост</p>
        </div>
      </div>

      <div
        v-if="!photoPreview"
        class="upload-zone"
        :class="{ 'upload-zone--drag': photoDrag }"
        @click="triggerPhotoInput"
        @dragover.prevent="photoDrag = true"
        @dragleave.prevent="photoDrag = false"
        @drop.prevent="onDropPhoto"
      >
        <div class="flex flex-col items-center gap-[12px]">
          <div class="w-[48px] h-[48px] rounded-full bg-violet-500/10 flex items-center justify-center">
            <svg class="w-[22px] h-[22px] text-violet-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <div class="text-center">
            <p class="text-[14px] text-zinc-300">Нажмите или перетащите</p>
            <p class="text-[12px] text-zinc-600 mt-[4px]">JPG, PNG, WEBP</p>
          </div>
        </div>
      </div>

      <div v-else class="relative group">
        <img :src="photoPreview" class="w-full h-[200px] object-cover rounded-[14px]" />
        <button
          class="absolute top-[8px] right-[8px] w-[32px] h-[32px] rounded-full bg-black/60 backdrop-blur-[8px] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
          @click="$emit('removePhoto')"
        >
          <svg class="w-[16px] h-[16px] text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        <div class="absolute bottom-[8px] left-[8px] px-[10px] py-[4px] rounded-full bg-black/60 backdrop-blur-[8px]">
          <p class="text-[11px] text-zinc-300">{{ photoName }}</p>
        </div>
      </div>

      <input ref="photoInput" type="file" accept="image/*" class="hidden" @change="onPhotoChange" />
    </div>

    <div class="glass p-[20px] flex flex-col gap-[16px]">
      <div class="flex items-center gap-[12px] mb-[4px]">
        <div class="flex items-center justify-center w-[36px] h-[36px] rounded-[10px] bg-fuchsia-500/10">
          <svg class="w-[18px] h-[18px] text-fuchsia-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
        </div>
        <div>
          <p class="text-[15px] font-semibold text-white">Видео с движениями</p>
          <p class="text-[12px] text-zinc-500">3–30 сек, с чётким человеком</p>
        </div>
      </div>

      <div
        v-if="!videoPreview"
        class="upload-zone"
        :class="{ 'upload-zone--drag': videoDrag }"
        @click="triggerVideoInput"
        @dragover.prevent="videoDrag = true"
        @dragleave.prevent="videoDrag = false"
        @drop.prevent="onDropVideo"
      >
        <div class="flex flex-col items-center gap-[12px]">
          <div class="w-[48px] h-[48px] rounded-full bg-fuchsia-500/10 flex items-center justify-center">
            <svg class="w-[22px] h-[22px] text-fuchsia-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" />
            </svg>
          </div>
          <div class="text-center">
            <p class="text-[14px] text-zinc-300">Нажмите или перетащите</p>
            <p class="text-[12px] text-zinc-600 mt-[4px]">MP4, MOV, WEBM, AVI</p>
          </div>
        </div>
      </div>

      <div v-else class="relative group">
        <video :src="videoPreview" class="w-full h-[200px] object-cover rounded-[14px]" muted playsinline autoplay loop />
        <button
          class="absolute top-[8px] right-[8px] w-[32px] h-[32px] rounded-full bg-black/60 backdrop-blur-[8px] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
          @click="$emit('removeVideo')"
        >
          <svg class="w-[16px] h-[16px] text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        <div class="absolute bottom-[8px] left-[8px] px-[10px] py-[4px] rounded-full bg-black/60 backdrop-blur-[8px]">
          <p class="text-[11px] text-zinc-300">{{ videoName }}</p>
        </div>
      </div>

      <input ref="videoInput" type="file" accept="video/*" class="hidden" @change="onVideoChange" />
    </div>

    <button
      class="btn-primary w-full mt-[8px]"
      :disabled="!canGenerate || uploading"
      @click="$emit('generate')"
    >
      <span v-if="!uploading" class="relative z-10 flex items-center justify-center gap-[8px]">
        <svg class="w-[20px] h-[20px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
        Создать видео
      </span>
      <span v-else class="relative z-10">Загрузка...</span>
    </button>
  </div>
</template>

<script>
export default {
  name: 'StepUpload',
  props: {
    photo: { type: [File, null], default: null },
    video: { type: [File, null], default: null },
    photoPreview: { type: [String, null], default: null },
    videoPreview: { type: [String, null], default: null },
    uploading: { type: Boolean, default: false },
  },
  emits: ['selectPhoto', 'selectVideo', 'removePhoto', 'removeVideo', 'generate'],
  data() {
    return {
      photoDrag: false,
      videoDrag: false,
    };
  },
  computed: {
    canGenerate() {
      return this.photo && this.video;
    },
    photoName() {
      return this.photo?.name || '';
    },
    videoName() {
      return this.video?.name || '';
    },
  },
  methods: {
    triggerPhotoInput() {
      this.$refs.photoInput.click();
    },
    triggerVideoInput() {
      this.$refs.videoInput.click();
    },
    onPhotoChange(e) {
      const file = e.target.files[0];
      if (file) this.$emit('selectPhoto', file);
    },
    onVideoChange(e) {
      const file = e.target.files[0];
      if (file) this.$emit('selectVideo', file);
    },
    onDropPhoto(e) {
      this.photoDrag = false;
      const file = e.dataTransfer.files[0];
      if (file && file.type.startsWith('image/')) this.$emit('selectPhoto', file);
    },
    onDropVideo(e) {
      this.videoDrag = false;
      const file = e.dataTransfer.files[0];
      if (file && file.type.startsWith('video/')) this.$emit('selectVideo', file);
    },
  },
};
</script>

<style scoped>
.upload-zone {
  @apply flex items-center justify-center rounded-[14px] border-[2px] border-dashed border-white/[0.08] cursor-pointer transition-all duration-300;
  padding: 32px 20px;
}
.upload-zone:hover {
  @apply border-violet-500/30 bg-violet-500/[0.04];
}
.upload-zone--drag {
  @apply border-violet-500/50 bg-violet-500/[0.08];
}
</style>
