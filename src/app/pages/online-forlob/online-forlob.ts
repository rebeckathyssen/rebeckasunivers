import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-online-forlob',
  imports: [RouterLink],
  templateUrl: './online-forlob.html',
  styleUrl: './online-forlob.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class OnlineForlobComponent {}
