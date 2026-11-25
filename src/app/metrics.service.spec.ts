import { fakeAsync, TestBed, tick } from '@angular/core/testing';
import { PLATFORM_ID } from '@angular/core';
import { APP_CONFIG } from '../config/app-config.interface';
import { MetricsService } from './metrics.service';

describe('MetricsService', () => {
  let fetchSpy: jasmine.Spy;

  function createService(endpoint: string, platform = 'browser'): MetricsService {
    TestBed.configureTestingModule({
      providers: [
        MetricsService,
        { provide: PLATFORM_ID, useValue: platform },
        { provide: APP_CONFIG, useValue: { metrics: { endpoint } } },
      ],
    });
    return TestBed.inject(MetricsService);
  }

  beforeEach(() => {
    fetchSpy = spyOn(window, 'fetch').and.returnValue(Promise.resolve(new Response()));
  });

  it('sends metrics to the configured endpoint', () => {
    const service = createService('https://metrics.example.org/metrics');

    service.collectAndSendMetrics();

    expect(fetchSpy).toHaveBeenCalledWith('https://metrics.example.org/metrics', jasmine.objectContaining({
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: jasmine.any(String),
    }));
    service.ngOnDestroy();
  });

  it('collects periodically and stops on destruction', fakeAsync(() => {
    const service = createService('/metrics');

    tick(60000);
    expect(fetchSpy).toHaveBeenCalledTimes(1);
    expect(fetchSpy.calls.mostRecent().args[0]).toBe('/metrics');

    service.ngOnDestroy();
    tick(60000);
    expect(fetchSpy).toHaveBeenCalledTimes(1);
  }));

  it('does not collect metrics without an endpoint', fakeAsync(() => {
    const service = createService('  ');

    service.collectAndSendMetrics();
    tick(60000);

    expect(fetchSpy).not.toHaveBeenCalled();
    service.ngOnDestroy();
  }));

  it('does not collect metrics on the server', fakeAsync(() => {
    const service = createService('/metrics', 'server');

    service.collectAndSendMetrics();
    tick(60000);

    expect(fetchSpy).not.toHaveBeenCalled();
    service.ngOnDestroy();
  }));
});
