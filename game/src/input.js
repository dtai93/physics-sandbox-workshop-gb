export function pointerPosition(event, canvas) {
  const rect = canvas.getBoundingClientRect();
  return { x: (event.clientX - rect.left) * 1280 / rect.width, y: (event.clientY - rect.top) * 800 / rect.height };
}

export function installInput(canvas, state, callbacks) {
  canvas.addEventListener('pointerdown', event => {
    const point = pointerPosition(event, canvas);
    callbacks.sound();
    if (state.screen !== 'game') return callbacks.screenClick(point);
    if (point.y > 668) return callbacks.toolbar(point);
    if (state.mode === 'SIMULATE') {
      if (state.grabMode) callbacks.grabStart(point);
      return;
    }
    callbacks.buildClick(point);
  });
  canvas.addEventListener('pointermove', event => {
    const point = pointerPosition(event, canvas);
    callbacks.pointer(point);
    if (state.grab) callbacks.grabMove(point);
  });
  canvas.addEventListener('pointerup', () => callbacks.grabEnd());
  window.addEventListener('keydown', event => {
    if (event.repeat) return;
    const key = event.key.toLowerCase();
    callbacks.sound();
    if (callbacks.screenKey(key)) return;
    if (event.code === 'Space') { event.preventDefault(); callbacks.toggle(); }
    else if (key === 'r') callbacks.reset();
    else if (key === 't') state.slow = !state.slow;
    else if (key === 'g') state.grabMode = !state.grabMode;
    else if (key === 'o') state.strobeVisible = !state.strobeVisible;
    else if (key === 'p') state.blueprintVisible = state.blueprintVisible === false;
    else if (key === 'f') callbacks.preview ? callbacks.preview() : state.reverse = !state.reverse;
    else if (key === 'm') state.muted = callbacks.mute();
    else if (key === 'c') callbacks.clear();
    else if (key === 'h') state.jointMode = state.jointMode === 'hinge' ? 'weld' : 'hinge';
    else if (key === '?') callbacks.help ? callbacks.help() : state.coachVisible = !state.coachVisible;
    else if (key === 'e' && state.mode === 'SIMULATE') state.pistonExtended = !state.pistonExtended;
    else if (key === 'q' || key === 'e') state.angle += key === 'q' ? -.12 : .12;
    else if (key === 'x') callbacks.erase();
    else if (key === 'z' && (event.ctrlKey || event.metaKey)) callbacks.undo();
    else if (key === 'b') callbacks.blast();
    else if (/^[0-9]$/.test(key) || key === 's' || key === 'a') callbacks.selectKey(key);
    else if (key === 'v') state.selected = 'select';
    else if (key === 'j') state.selected = 'pin';
  });
}
