import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { RouterTestingModule } from '@angular/router/testing';
import { of } from 'rxjs';

import { JardinOumaimaFormComponent } from './jardin_Oumaima-form.component';
import { JardinoumaimaService } from '../../core/services/jardin_Oumaima.service';
import { ActivatedRoute } from '@angular/router';

describe('JardinOumaimaFormComponent', () => {

  let component: JardinOumaimaFormComponent;
  let fixture: ComponentFixture<JardinOumaimaFormComponent>;

  // 🔥 Mock service
  const mockService = {
    getById: jasmine.createSpy().and.returnValue(of({
      id: '1',
      adresse: 'Adresse test',
      surface: 100,
      dateEntretien: new Date(),
      statut: true
    })),
    add: jasmine.createSpy().and.returnValue(of({})),
    update: jasmine.createSpy().and.returnValue(of({}))
  };

  // 🔥 Mock ActivatedRoute
  const mockRoute = {
    snapshot: {
      paramMap: {
        get: () => null
      }
    }
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        JardinOumaimaFormComponent,
        FormsModule,
        RouterTestingModule
      ],
      providers: [
        { provide: JardinoumaimaService, useValue: mockService },
        { provide: ActivatedRoute, useValue: mockRoute }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(JardinOumaimaFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should reject adresse less than 5 characters', () => {
    component.jardin.adresse = 'abc';
    component.jardin.surface = 60;

    spyOn(window, 'alert');
    component.save();

    expect(window.alert).toHaveBeenCalledWith('Adresse minimum 5 caractères');
  });

  it('should reject surface less than 50', () => {
    component.jardin.adresse = 'Adresse valide';
    component.jardin.surface = 30;

    spyOn(window, 'alert');
    component.save();

    expect(window.alert).toHaveBeenCalledWith('Surface minimum 50');
  });

  it('should accept valid jardin data', () => {
    component.jardin.adresse = 'Adresse valide';
    component.jardin.surface = 100;

    spyOn(window, 'alert');
    component.save();

    expect(window.alert).not.toHaveBeenCalled();
  });

});
