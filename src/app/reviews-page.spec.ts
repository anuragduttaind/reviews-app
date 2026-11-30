import { TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import { ReviewService } from './review-service';
import { ReviewsPage } from './reviews-page';

describe('ReviewsPage', () => {
  function setup(getReviews: () => unknown) {
    TestBed.configureTestingModule({
      imports: [ReviewsPage],
      providers: [{ provide: ReviewService, useValue: { getReviews } }],
    });
    const fixture = TestBed.createComponent(ReviewsPage);
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  }

  it('shows one card per review', () => {
    const page = setup(() =>
      of([
        { id: 1, name: 'John Doe', job: 'Software Engineer', image: 'a.svg', text: 'Good.' },
        { id: 2, name: 'Jane Smith', job: 'Marketing Manager', image: 'b.svg', text: 'Okay.' },
      ]),
    );
    expect(page.querySelectorAll('.review-card').length).toBe(2);
    expect(page.querySelector('.review-card h2')?.textContent).toContain('John Doe');
  });

  it('shows an error message when loading fails', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    const page = setup(() => throwError(() => new Error('Network error')));
    expect(page.querySelector('[role="alert"]')?.textContent).toContain('could not be loaded');
  });
});
