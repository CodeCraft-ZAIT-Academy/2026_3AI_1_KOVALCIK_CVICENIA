import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { AdminBookEdit } from './admin-book-edit';

describe('AdminBookEdit', () => {
  let component: AdminBookEdit;
  let fixture: ComponentFixture<AdminBookEdit>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminBookEdit],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(AdminBookEdit);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
