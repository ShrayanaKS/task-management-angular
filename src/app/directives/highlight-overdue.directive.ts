import { Directive, ElementRef, Input, OnInit } from '@angular/core';

@Directive({ selector: '[appHighlightOverdue]', standalone: true })
export class HighlightOverdueDirective implements OnInit {
  @Input() appHighlightOverdue: string = '';
  @Input() isCompleted: boolean = false;

  constructor(private el: ElementRef) {}

  ngOnInit(): void {
    if (this.isCompleted) return;
    const due = new Date(this.appHighlightOverdue);
    const now = new Date();
    if (due < now) {
      this.el.nativeElement.style.background = 'linear-gradient(90deg, #fff0f0, #ffffff)';
      this.el.nativeElement.style.boxShadow = '0 0 0 1px #fca5a5';
      const badge = document.createElement('span');
      badge.textContent = 'OVERDUE';
      badge.style.cssText = 'background:#dc2626;color:white;padding:2px 8px;border-radius:8px;font-size:10px;font-weight:700;margin-left:8px;';
      this.el.nativeElement.querySelector('.task-info')?.appendChild(badge);
    }
  }
}
