import { ComponentFixture, fakeAsync, TestBed, tick, waitForAsync } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { By } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { NavigationExtras, Router } from '@angular/router';
import { TranslateLoader, TranslateModule } from '@ngx-translate/core';
import { SearchService } from '../core/shared/search/search.service';
import { TranslateLoaderMock } from '../shared/mocks/translate-loader.mock';

import { SearchNavbarComponent } from './search-navbar.component';
import { PaginationServiceStub } from '../shared/testing/pagination-service.stub';
import { RouterTestingModule } from '@angular/router/testing';
import { BrowserOnlyMockPipe } from '../shared/testing/browser-only-mock.pipe';

describe('SearchNavbarComponent', () => {
  let component: SearchNavbarComponent;
  let fixture: ComponentFixture<SearchNavbarComponent>;
  let mockSearchService: any;
  let router: Router;
  let routerStub;
  let paginationService;

  beforeEach(waitForAsync(() => {
    mockSearchService = {
      getSearchLink() {
        return '/search';
      }
    };

    routerStub = {
      navigate: (commands) => commands
    };

    paginationService = new PaginationServiceStub();

    TestBed.configureTestingModule({
      imports: [
        FormsModule,
        ReactiveFormsModule,
        BrowserAnimationsModule,
        RouterTestingModule,
        TranslateModule.forRoot({
          loader: {
            provide: TranslateLoader,
            useClass: TranslateLoaderMock
          }
        })],
      declarations: [
        SearchNavbarComponent,
        BrowserOnlyMockPipe,
      ],
      providers: [
        { provide: SearchService, useValue: mockSearchService }
      ]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SearchNavbarComponent);
    component = fixture.componentInstance;
    router = TestBed.inject(Router);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('when submitting the search form', () => {
    beforeEach(() => {
      spyOn(component, 'onSubmit').and.callThrough();
      spyOn(router, 'navigate');
    });

    it('should navigate to the search page with an empty query', fakeAsync(() => {
      const form = fixture.debugElement.query(By.css('#search-navbar-container form'));
      form.triggerEventHandler('ngSubmit', null);
      tick();
      const extras: NavigationExtras = {queryParams: { query: '' }, queryParamsHandling: 'merge'};
      expect(component.onSubmit).toHaveBeenCalledWith({ query: '' });
      expect(router.navigate).toHaveBeenCalledWith(['search'], extras);
    }));

    it('should navigate to the search page with the entered query', fakeAsync(() => {
      const searchInput = fixture.debugElement.query(By.css('#search-navbar-container form input'));
      searchInput.nativeElement.value = 'test';
      searchInput.nativeElement.dispatchEvent(new Event('input'));
      fixture.detectChanges();
      const form = fixture.debugElement.query(By.css('#search-navbar-container form'));
      form.triggerEventHandler('ngSubmit', null);
      tick();
      const extras: NavigationExtras = { queryParams: { query: 'test' }, queryParamsHandling: 'merge'};
      expect(component.onSubmit).toHaveBeenCalledWith({ query: 'test' });
      expect(router.navigate).toHaveBeenCalledWith(['search'], extras);
    }));
  });
});
