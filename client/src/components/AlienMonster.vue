// src/components/AlienMonster.vue

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import gsap from 'gsap';

const alienSvgRef = ref<SVGElement | null>(null);
let alienRootEl: SVGGElement | null = null;
let eyeLeftRectEl: SVGGraphicsElement | null = null;
let eyeRightRectEl: SVGGraphicsElement | null = null;
let eyeLeftOutlineEl: SVGPathElement | null = null;
let eyeRightOutlineEl: SVGPathElement | null = null;
let zzzGroupEl: SVGGElement | null = null;
let zzz1El: SVGTextElement | null = null;
let zzz2El: SVGTextElement | null = null;
let zzz3El: SVGTextElement | null = null;

let sleepTimeline: gsap.core.Timeline | null = null;

const props = defineProps({
  width: { type: String, default: '10rem' },
  height: { type: String, default: '10rem' }
});

function initAlienElementsAndSleep() {
  if (alienSvgRef.value) {
    alienRootEl = alienSvgRef.value.querySelector<SVGGElement>('#alien-root');

    eyeLeftRectEl = alienSvgRef.value.querySelector<SVGGraphicsElement>('#added-eye-left-rect');
    eyeRightRectEl = alienSvgRef.value.querySelector<SVGGraphicsElement>('#added-eye-right-rect');

    eyeLeftOutlineEl = alienSvgRef.value.querySelector<SVGPathElement>('#original-eye-left-outline');
    eyeRightOutlineEl = alienSvgRef.value.querySelector<SVGPathElement>('#original-eye-right-outline');
    zzzGroupEl = alienSvgRef.value.querySelector<SVGGElement>('#zzz-group');
    if (zzzGroupEl) {
        zzz1El = zzzGroupEl.querySelector<SVGTextElement>('#zzz1');
        zzz2El = zzzGroupEl.querySelector<SVGTextElement>('#zzz2');
        zzz3El = zzzGroupEl.querySelector<SVGTextElement>('#zzz3');
    }

    if (alienRootEl && eyeLeftRectEl && eyeRightRectEl && eyeLeftOutlineEl && eyeRightOutlineEl &&
        zzzGroupEl && zzz1El && zzz2El && zzz3El) {
      gsap.set(zzzGroupEl, { opacity: 0, y: 0 });
      gsap.set([zzz1El, zzz2El, zzz3El], { opacity: 0, y: 0 });

      gsap.set([eyeLeftRectEl, eyeRightRectEl], { scaleX: 1, scaleY: 1, opacity: 1 });
      gsap.set([eyeLeftOutlineEl, eyeRightOutlineEl], { opacity: 1, scaleX: 1, scaleY: 1 });
      startSleeping();
    } else {
      let missing = [];
      if (!alienRootEl) missing.push('alien-root');
      if (!eyeLeftRectEl) missing.push('added-eye-left-rect');
      if (!eyeRightRectEl) missing.push('added-eye-right-rect');
      if (!eyeLeftOutlineEl) missing.push('original-eye-left-outline');
      if (!eyeRightOutlineEl) missing.push('original-eye-right-outline');
      if (!zzzGroupEl) missing.push('zzz-group');
      if (!zzz1El) missing.push('zzz1');
      console.error(`AlienMonster.vue: Éléments SVG internes (${missing.join(', ')}) introuvables.`);
    }
  } else {
    console.error("AlienMonster.vue: La référence alienSvgRef n'est pas définie.");
  }
}

function startSleeping() {
  if (!eyeLeftRectEl || !eyeRightRectEl || !alienRootEl || !zzzGroupEl || !eyeLeftOutlineEl || !eyeRightOutlineEl) return;
  const zzzElements = [zzz1El, zzz2El, zzz3El].filter(el => el !== null) as SVGTextElement[];

  if (sleepTimeline) sleepTimeline.kill();


  gsap.set([eyeLeftRectEl, eyeRightRectEl], { scaleX: 1, scaleY: 1, opacity: 1 });
  gsap.set([eyeLeftOutlineEl, eyeRightOutlineEl], { scaleX: 1, scaleY: 1, opacity: 1 });


  sleepTimeline = gsap.timeline({ repeat: -1 });


  sleepTimeline.to([eyeLeftRectEl, eyeRightRectEl, eyeLeftOutlineEl, eyeRightOutlineEl], {
    scaleY: 0.05,

    transformOrigin: 'center center',
    duration: 0.7,
    ease: 'sine.inOut'
  })

  sleepTimeline.set(zzzGroupEl, { opacity: 1 }, ">-0.2");
  if (zzzElements.length === 3) {
    sleepTimeline
      .fromTo(zzzElements[0], { opacity: 0, y: 5, scale: 0.8 }, { opacity: 1, y: 0, scale: 1, duration: 0.4, ease: 'back.out(1.7)' }, "<0.1")
      .fromTo(zzzElements[1], { opacity: 0, y: 5, scale: 0.8 }, { opacity: 1, y: -8, scale: 1.1, duration: 0.4, ease: 'back.out(1.7)' }, ">-0.2")
      .fromTo(zzzElements[2], { opacity: 0, y: 5, scale: 0.8 }, { opacity: 1, y: -16, scale: 1.2, duration: 0.4, ease: 'back.out(1.7)' }, ">-0.2");
  }


  sleepTimeline.to(alienRootEl, { rotate: 3, transformOrigin: '50% 80%', duration: 2.5, ease: 'sine.inOut', yoyo: true, repeat: 1 }, "<");

  // 4. Faire disparaître les ZZZ ... (reste identique)
  if (zzzElements.length === 3) {
    sleepTimeline
      .to(zzzElements, {
        opacity: 0,
        y: (i, target) => {
          const currentY = gsap.getProperty(target, "y");
          const numericY = typeof currentY === 'number' ? currentY : parseFloat(currentY as string) || 0;
          return numericY - 5;
        },
        scale: 0.7, duration: 0.5, stagger: 0.1, ease: 'power1.in'
      }, ">-0.5");
  }

  // 5. Réouverture des yeux (rectangles noirs ET contours originaux)
  sleepTimeline.to([eyeLeftRectEl, eyeRightRectEl, eyeLeftOutlineEl, eyeRightOutlineEl], {
    scaleY: 1,
    scaleX: 1,
    opacity: 1,
    transformOrigin: 'center center',
    duration: 0.3,
    ease: 'power1.out'
  }, ">0.2");

  // 6. Pause finale ... (reste identique)
  sleepTimeline.to({}, {duration: 6});
}

onMounted(() => {
  initAlienElementsAndSleep();
});

onUnmounted(() => {
  if (sleepTimeline) sleepTimeline.kill();
  const elementsToKill = [
    eyeLeftRectEl, eyeRightRectEl, alienRootEl, zzzGroupEl, zzz1El, zzz2El, zzz3El,
    eyeLeftOutlineEl, eyeRightOutlineEl
  ].filter(el => el !== null);
  if (elementsToKill.length > 0) {
      gsap.killTweensOf(elementsToKill as gsap.TweenTarget[]);
  }
});
</script>

<template>
  <div class="alien-monster-component" :style="{ width: props.width, height: props.height }">
    <svg ref="alienSvgRef" viewBox="0 0 72 72" xmlns="http://www.w3.org/2000/svg" class="alien-svg-content">

      <g id="alien-root">

        <path d="m10 21v14h3v3h3v7h6v6h5 1v-6h16v6h6v-6h6v-7h3v-3h3v-15h-6v4 1h-7v-5h-4v-6h-6v6h-7v-6h-6v6h-4v5h-6v-5h-6z" fill="#8967aa"/>
        <path d="m16 51h6v6h-6z" fill="#8967aa"/>
        <path d="m50 51h6v6h-6z" fill="#8967aa"/>
        <g stroke="#000" stroke-linecap="round" stroke-linejoin="round" stroke-width="2">

          <path id="original-eye-left-outline" d="m25.175 31h3.6v6h-3.6z"/>
          <path d="m22 45h-6v-6" fill="none"/>
          <path d="m22.583 25v-5h3.417" fill="none"/>
          <path d="m48.708 25v-5h-3.416" fill="none"/>
          <path d="m13 35h-3v-15h6v15" fill="none"/>
          <path d="m56 35v-15h6v15h-3" fill="none"/>
          <path d="m26 20v-6h6v6" fill="none"/>
          <path d="m39 20v-6h6v6" fill="none"/>
          <path d="m16 35h3v3h-6v-3" fill="none"/>
          <path d="m59 35v3h-6v-3h3" fill="none"/>
          <path d="m16 51h6v6h-6z" fill="none"/>
          <path d="m50 51h6v6h-6z" fill="none"/>
          <path d="m28 45v6h-6v-6" fill="none"/>
          <path d="m50 45h6v-6" fill="none"/>
          <path d="m44 45v6h6v-6" fill="none"/>

          <path id="original-eye-right-outline" d="m43.425 31h3.6v6h-3.6z"/>
          <path d="m28 45h16" fill="none"/>
          <path d="m32 20h7" fill="none"/>
          <path d="m16 25h6" fill="none"/>
          <path d="m49 25h7" fill="none"/>
        </g>


        <rect id="added-eye-left-rect" x="25.175" y="31" width="3.6" height="6" fill="black"/>
        <rect id="added-eye-right-rect" x="43.425" y="31" width="3.6" height="6" fill="black"/>


        <g id="zzz-group" transform="translate(30, 15)" font-family="Arial, sans-serif" font-size="8" font-weight="bold" fill="white" stroke="black" stroke-width="0.5">
          <text id="zzz1" x="0" y="0">Z</text>
          <text id="zzz2" x="3" y="-5">Z</text>
          <text id="zzz3" x="6" y="-10">Z</text>
        </g>
      </g>
    </svg>
  </div>
</template>

<style scoped>

.alien-monster-component { display: inline-block; vertical-align: middle; }
.alien-svg-content { width: 100%; height: 100%; display: block; overflow: visible; }
</style>
