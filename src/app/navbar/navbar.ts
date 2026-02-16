import { Component, ChangeDetectionStrategy, signal, OnInit, OnDestroy, inject, computed } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { DOCUMENT } from '@angular/common';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class NavbarComponent implements OnInit, OnDestroy {
  private document = inject(DOCUMENT);
  scrollY = signal(0);
  
  // Gradually fade in from 0px to 200px scroll
  scrollOpacity = computed(() => {
    const scroll = this.scrollY();
    const maxScroll = 200;
    return Math.min(scroll / maxScroll, 1);
  });

  ngOnInit() {
    this.document.defaultView?.addEventListener('scroll', this.onScroll);
  }

  ngOnDestroy() {
    this.document.defaultView?.removeEventListener('scroll', this.onScroll);
  }

  private onScroll = () => {
    this.scrollY.set(this.document.defaultView?.scrollY ?? 0);
  };
}
