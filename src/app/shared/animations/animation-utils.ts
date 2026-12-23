import { AnimationBuilder, animate, style, keyframes } from '@angular/animations';

export function createFadeInUpAnimation(builder: AnimationBuilder, delay = 0) {
  return builder.build([
    animate(`${600 + delay}ms cubic-bezier(0.16, 1, 0.3, 1)`, keyframes([
      style({ opacity: 0, transform: 'translateY(30px)', offset: 0 }),
      style({ opacity: 1, transform: 'translateY(0)', offset: 1 })
    ]))
  ]);
}

export function createFadeInDownAnimation(builder: AnimationBuilder, delay = 0) {
  return builder.build([
    animate(`${600 + delay}ms cubic-bezier(0.16, 1, 0.3, 1)`, keyframes([
      style({ opacity: 0, transform: 'translateY(-30px)', offset: 0 }),
      style({ opacity: 1, transform: 'translateY(0)', offset: 1 })
    ]))
  ]);
}

export function createScaleInAnimation(builder: AnimationBuilder, delay = 0) {
  return builder.build([
    animate(`${500 + delay}ms cubic-bezier(0.16, 1, 0.3, 1)`, keyframes([
      style({ opacity: 0, transform: 'scale(0.9)', offset: 0 }),
      style({ opacity: 1, transform: 'scale(1)', offset: 1 })
    ]))
  ]);
}

export function createStaggerAnimation(builder: AnimationBuilder, itemCount: number, staggerMs = 100) {
  const animations = [];
  for (let i = 0; i < itemCount; i++) {
    animations.push(
      animate(`${500 + i * staggerMs}ms cubic-bezier(0.16, 1, 0.3, 1)`, keyframes([
        style({ opacity: 0, transform: 'translateY(20px)', offset: 0 }),
        style({ opacity: 1, transform: 'translateY(0)', offset: 1 })
      ]))
    );
  }
  return builder.build(animations);
}

export function createCounterAnimation(builder: AnimationBuilder, start: number, end: number, duration = 2000) {
  return builder.build([
    animate(`${duration}ms ease-out`, keyframes([
      style({ offset: 0 }),
      style({ offset: 1 })
    ]))
  ]);
}

export const easing = {
  easeOutExpo: 'cubic-bezier(0.16, 1, 0.3, 1)',
  easeOutQuart: 'cubic-bezier(0.25, 1, 0.5, 1)',
  easeOutCubic: 'cubic-bezier(0.33, 1, 0.68, 1)',
  easeOutQuint: 'cubic-bezier(0.23, 1, 0.32, 1)',
  spring: 'cubic-bezier(0.175, 0.885, 0.32, 1.275)',
  bounce: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
  sharp: 'cubic-bezier(0.4, 0, 0.6, 1)',
  smooth: 'cubic-bezier(0.4, 0, 0.2, 1)',
};

export const durations = {
  fast: 150,
  normal: 300,
  slow: 500,
  slower: 700,
  slowest: 1000,
};