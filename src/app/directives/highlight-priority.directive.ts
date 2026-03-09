import { Directive, ElementRef, Input, OnInit } from '@angular/core';

@Directive({ selector: '[appHighlightPriority]', standalone: true })
export class HighlightPriorityDirective implements OnInit {
  @Input() appHighlightPriority: string = '';

  constructor(private el: ElementRef) {}

  ngOnInit(): void {
    if (this.appHighlightPriority === 'High') {
      this.el.nativeElement.style.borderLeft = '4px solid #dc2626';
      this.el.nativeElement.style.background = 'linear-gradient(90deg, #fff5f5, #ffffff)';
    } else if (this.appHighlightPriority === 'Medium') {
      this.el.nativeElement.style.borderLeft = '4px solid #d97706';
    } else {
      this.el.nativeElement.style.borderLeft = '4px solid #2563eb';
    }
  }
}
