import { Component, Injectable, Input } from '@angular/core';

/**
 * This component builds a URL from the value of "handle"
 */

@Component({
  selector: 'ds-comcol-page-handle',
  styleUrls: ['./comcol-page-handle.component.scss'],
  templateUrl: './comcol-page-handle.component.html'
})

@Injectable()
export class ComcolPageHandleComponent {

  // Optional title
  @Input() title: string;

  // The value of "handle"
  @Input() content: string;

  public getHandle(): string {

    const prefix = 'https://hdl.handle.net/';
    const handleIndex = this.content.lastIndexOf('handle/');

    if (!this.content.startsWith(prefix) && handleIndex !== -1) {
      return prefix + this.content.substring(handleIndex + 'handle/'.length);
    }
    return this.content;

  }
}
