<template>
  <div class="relative min-h-screen flex flex-col items-center px-[20px] py-[24px] overflow-hidden">
    <div class="absolute inset-0 pointer-events-none">
      <div
        class="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full opacity-[0.07]"
        style="background: radial-gradient(circle, #8b5cf6, transparent 70%)"
      ></div>
    </div>

    <div class="relative z-10 w-full max-w-[440px] flex flex-col items-center">
      <header class="text-center mb-[40px]">
        <div class="inline-flex items-center justify-center w-[56px] h-[56px] rounded-[16px] mb-[16px]"
          style="background: linear-gradient(135deg, #7c3aed, #a855f7)">
          <svg class="w-[28px] h-[28px] text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
        </div>
        <h1 class="text-[28px] font-bold tracking-tight">
          <span class="gradient-text">CLONE</span>
        </h1>
        <p class="text-[14px] text-zinc-500 mt-[6px]">Перенос движений на ваше фото</p>
      </header>

      <Transition name="fade-slide" mode="out-in">
        <StepUpload
          v-if="step === 'upload'"
          :photo="photo"
          :video="video"
          :photoPreview="photoPreview"
          :videoPreview="videoPreview"
          :uploading="uploading"
          @selectPhoto="onSelectPhoto"
          @selectVideo="onSelectVideo"
          @removePhoto="removePhoto"
          @removeVideo="removeVideo"
          @generate="handleGenerate"
        />

        <StepProcessing
          v-else-if="step === 'processing'"
          :progress="progress"
          :statusText="statusText"
        />

        <StepResult
          v-else-if="step === 'result'"
          :videoUrl="resultVideoUrl"
          @restart="restart"
        />

        <StepError
          v-else-if="step === 'error'"
          :message="errorMessage"
          @retry="restart"
        />
      </Transition>
    </div>
  </div>
</template>

<script>
import { startGeneration, checkStatus } from './api.js';
import StepUpload from './components/StepUpload.vue';
import StepProcessing from './components/StepProcessing.vue';
import StepResult from './components/StepResult.vue';
import StepError from './components/StepError.vue';

export default {
  name: 'App',
  components: { StepUpload, StepProcessing, StepResult, StepError },
  data() {
    return {
      step: 'upload',
      photo: null,
      video: null,
      photoPreview: null,
      videoPreview: null,
      uploading: false,
      progress: 0,
      statusText: 'Подготовка...',
      resultVideoUrl: null,
      errorMessage: '',
      pollTimer: null,
      progressTimer: null,
    };
  },
  beforeUnmount() {
    clearInterval(this.pollTimer);
    clearInterval(this.progressTimer);
    if (this.photoPreview) URL.revokeObjectURL(this.photoPreview);
    if (this.videoPreview) URL.revokeObjectURL(this.videoPreview);
  },
  methods: {
    onSelectPhoto(file) {
      if (this.photoPreview) URL.revokeObjectURL(this.photoPreview);
      this.photo = file;
      this.photoPreview = URL.createObjectURL(file);
    },
    onSelectVideo(file) {
      if (this.videoPreview) URL.revokeObjectURL(this.videoPreview);
      this.video = file;
      this.videoPreview = URL.createObjectURL(file);
    },
    removePhoto() {
      if (this.photoPreview) URL.revokeObjectURL(this.photoPreview);
      this.photo = null;
      this.photoPreview = null;
    },
    removeVideo() {
      if (this.videoPreview) URL.revokeObjectURL(this.videoPreview);
      this.video = null;
      this.videoPreview = null;
    },
    async handleGenerate() {
      this.uploading = true;
      this.step = 'processing';
      this.progress = 0;
      this.statusText = 'Загрузка файлов...';
      this.startFakeProgress();

      try {
        const { requestId } = await startGeneration(this.photo, this.video);
        this.statusText = 'В очереди на генерацию...';
        this.pollForResult(requestId);
      } catch (err) {
        this.handleError(err.message);
      }
    },
    startFakeProgress() {
      this.progress = 0;
      clearInterval(this.progressTimer);
      this.progressTimer = setInterval(() => {
        if (this.progress < 85) {
          const increment = Math.random() * 2 + 0.3;
          this.progress = Math.min(85, this.progress + increment);
        }
      }, 800);
    },
    pollForResult(requestId) {
      clearInterval(this.pollTimer);
      this.pollTimer = setInterval(async () => {
        try {
          const data = await checkStatus(requestId);

          if (data.status === 'COMPLETED' && data.videoUrl) {
            clearInterval(this.pollTimer);
            clearInterval(this.progressTimer);
            this.progress = 100;
            this.statusText = 'Готово!';
            setTimeout(() => {
              this.resultVideoUrl = data.videoUrl;
              this.step = 'result';
              this.uploading = false;
            }, 600);
            return;
          }

          if (data.status === 'IN_PROGRESS') {
            this.statusText = 'Генерация видео...';
            if (this.progress < 50) this.progress = 50;
          } else if (data.status === 'IN_QUEUE') {
            const pos = data.queuePosition != null ? ` (позиция: ${data.queuePosition})` : '';
            this.statusText = `В очереди${pos}`;
          }
        } catch (err) {
          clearInterval(this.pollTimer);
          this.handleError(err.message);
        }
      }, 3000);
    },
    handleError(message) {
      clearInterval(this.pollTimer);
      clearInterval(this.progressTimer);
      this.errorMessage = message;
      this.step = 'error';
      this.uploading = false;
    },
    restart() {
      clearInterval(this.pollTimer);
      clearInterval(this.progressTimer);
      this.step = 'upload';
      this.progress = 0;
      this.statusText = 'Подготовка...';
      this.resultVideoUrl = null;
      this.errorMessage = '';
      this.uploading = false;
    },
  },
};
</script>
