// src/app/directives/hot-deal.ts
import { Directive, ElementRef, Input, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appHotDeal]'
})
export class HotDealDirective {
  constructor(private el: ElementRef, private renderer: Renderer2) {}

  @Input('appHotDeal') set isHot(value: boolean) {
    if (value) {
      this.renderer.setStyle(this.el.nativeElement, 'boxShadow', '0 6px 18px rgba(255,87,34,0.12)');
      this.renderer.setStyle(this.el.nativeElement, 'border-left', '4px solid #ff5722');
      this.renderer.setStyle(this.el.nativeElement, 'background', '#fff8f0');
    } else {
      this.renderer.removeStyle(this.el.nativeElement, 'boxShadow');
      this.renderer.removeStyle(this.el.nativeElement, 'border-left');
      this.renderer.removeStyle(this.el.nativeElement, 'background');
    }
  }
}
