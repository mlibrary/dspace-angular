import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'ds-external-redirect',
  template: '',
})
export class ExternalRedirectComponent implements OnInit {
  ngOnInit(): void {
    window.location.href = 'https://www.lib.umich.edu/collections/deep-blue-repositories';
  }
}
