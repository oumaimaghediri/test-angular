import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { JardinoumaimaService, Jardin_oumaima } from '../../core/services/jardin_Oumaima.service';

@Component({
  selector: 'app-jardin_oumaima-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './jardin_oumaima-list.component.html',
  styleUrls: ['./jardin_oumaima-list.component.css']
})
export class JardinOumaimaListComponent implements OnInit {

  jardins: Jardin_oumaima[] = [];

  constructor(private service: JardinoumaimaService) {}

  ngOnInit(): void {
    this.load();
  }

  load() {
    this.service.getAll().subscribe(data => this.jardins = data);
  }

  delete(id: string) {
    if (!confirm('Delete this jardin?')) return;
    this.service.delete(id).subscribe(() => this.load());
  }
}
