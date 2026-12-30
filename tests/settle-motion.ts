/** Wait for finite transitions, including portalled layers. Ignore looping indicators. */
export async function settleMotion() {
  await new Promise<void>(resolve => requestAnimationFrame(() => resolve()))
  await Promise.allSettled(document.getAnimations()
    .filter(animation => animation.playState === 'running' && Number.isFinite(animation.effect?.getComputedTiming().endTime))
    .map(animation => animation.finished))
}
