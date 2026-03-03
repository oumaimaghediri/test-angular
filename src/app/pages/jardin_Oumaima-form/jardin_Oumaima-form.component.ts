import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { JardinoumaimaService, Jardin_oumaima } from '../../core/services/jardin_Oumaima.service';

@Component({
  selector: 'app-jardin_oumaima-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './jardin_Oumaima-form.component.html',
  styleUrls: ['./jardin_Oumaima-form.component.css']
})
export class JardinOumaimaFormComponent implements OnInit {

  id: string | null = null;

  jardin: Jardin_oumaima = {
    id: '',
    adresse: '',
    surface: 50,
    dateEntretien: new Date(),
    statut: false
  };

  constructor(
    private service: JardinoumaimaService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    const param = this.route.snapshot.paramMap.get('id');
    this.id = param ? param : null;

    if (this.id) {
      this.service.getById(this.id).subscribe(data => this.jardin = data);
    }
  }

  save() {

    if (this.jardin.adresse.length < 5) {
      alert('Adresse minimum 5 caractères');
      return;
    }

    if (this.jardin.surface < 50) {
      alert('Surface minimum 50');
      return;
    }

    if (this.id) {
      this.service.update(this.id, this.jardin)
        .subscribe(() => this.router.navigateByUrl('/'));
    } else {
      this.service.add(this.jardin)
        .subscribe(() => this.router.navigateByUrl('/'));
    }
  }
}
