import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { of } from 'rxjs';

import {  JardinOumaimaListComponent } from './jardin_Oumaima-list.component';
import { JardinoumaimaService } from '../../core/services/jardin_Oumaima.service';

describe('JardinOumaimaListComponent', () => {

  let component: JardinOumaimaListComponent;
  let fixture: ComponentFixture<JardinOumaimaListComponent>;

  // 🔥 Mock Service
  const mockService = {
    getAll: jasmine.createSpy().and.returnValue(of([])),
    delete: jasmine.createSpy().and.returnValue(of())
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        JardinOumaimaListComponent,
        RouterTestingModule
      ],
      providers: [
        { provide: JardinoumaimaService, useValue: mockService }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(JardinOumaimaListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

});
