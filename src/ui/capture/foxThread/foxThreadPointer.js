/**
 * 鼠标 / 触摸交互层。
 * 只负责把屏幕坐标换算成 SVG 坐标、锁定单指拖拽、捕获指针与触发回调；
 * 不判断哪根绳子能动，也不改绳子几何。
 */
export class FoxThreadPointer {
  constructor({ element, onDown, onMove, onUp, onCancel }) {
    this.element = element;
    this.onDown = onDown;
    this.onMove = onMove;
    this.onUp = onUp;
    this.onCancel = onCancel;
    this.active = null;
    this.destroyed = false;

    this.handleDown = this.handleDown.bind(this);
    this.handleMove = this.handleMove.bind(this);
    this.handleUp = this.handleUp.bind(this);
    this.handleCancel = this.handleCancel.bind(this);
    this.handleLostCapture = this.handleLostCapture.bind(this);
    this.handleBlur = this.handleBlur.bind(this);

    this.element.addEventListener('pointerdown', this.handleDown);
  }

  toViewPoint(event) {
    const matrix = this.element.getScreenCTM();
    if (!matrix) return { x: 0, y: 0 };
    const point = this.element.createSVGPoint();
    point.x = event.clientX;
    point.y = event.clientY;
    const transformed = point.matrixTransform(matrix.inverse());
    return { x: transformed.x, y: transformed.y };
  }

  handleDown(event) {
    if (this.destroyed || this.active) return;
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    if (event.isPrimary === false) return;

    const point = this.toViewPoint(event);
    const accepted = this.onDown?.(point, event);
    if (!accepted) return;

    this.active = { pointerId: event.pointerId };
    event.preventDefault?.();

    window.addEventListener('pointermove', this.handleMove, { passive: false });
    window.addEventListener('pointerup', this.handleUp);
    window.addEventListener('pointercancel', this.handleCancel);
    window.addEventListener('blur', this.handleBlur);
    this.element.addEventListener('lostpointercapture', this.handleLostCapture);

    try {
      this.element.setPointerCapture(event.pointerId);
    } catch {
      /* 某些合成事件不支持 pointer capture，窗口监听仍可兜底 */
    }
  }

  handleMove(event) {
    if (!this.active || event.pointerId !== this.active.pointerId) return;
    event.preventDefault?.();
    this.onMove?.(this.toViewPoint(event), event);
  }

  handleUp(event) {
    if (!this.active || event.pointerId !== this.active.pointerId) return;
    const point = this.toViewPoint(event);
    this.finish();
    this.onUp?.(point, event);
  }

  handleCancel(event) {
    if (!this.active || event.pointerId !== this.active.pointerId) return;
    this.finish();
    this.onCancel?.(event);
  }

  handleLostCapture(event) {
    if (!this.active || event.pointerId !== this.active.pointerId) return;
    this.finish();
    this.onCancel?.(event);
  }

  handleBlur() {
    if (!this.active) return;
    this.finish();
    this.onCancel?.();
  }

  finish() {
    const active = this.active;
    this.active = null;
    window.removeEventListener('pointermove', this.handleMove);
    window.removeEventListener('pointerup', this.handleUp);
    window.removeEventListener('pointercancel', this.handleCancel);
    window.removeEventListener('blur', this.handleBlur);
    this.element.removeEventListener('lostpointercapture', this.handleLostCapture);
    if (active) {
      try {
        this.element.releasePointerCapture(active.pointerId);
      } catch {
        /* 指针可能已经被释放 */
      }
    }
  }

  cancel() {
    if (!this.active) return;
    this.finish();
    this.onCancel?.();
  }

  destroy() {
    this.destroyed = true;
    if (this.active) {
      this.finish();
    } else {
      window.removeEventListener('pointermove', this.handleMove);
      window.removeEventListener('pointerup', this.handleUp);
      window.removeEventListener('pointercancel', this.handleCancel);
      window.removeEventListener('blur', this.handleBlur);
      this.element.removeEventListener('lostpointercapture', this.handleLostCapture);
    }
    this.element.removeEventListener('pointerdown', this.handleDown);
    this.active = null;
  }
}

export default FoxThreadPointer;
