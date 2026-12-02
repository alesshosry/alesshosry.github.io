import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { faArrowRight, faChevronDown } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.css']
})
export class ProjectsComponent implements OnInit {
  faArrowRight = faArrowRight;
  faChevronDown = faChevronDown;
  companies: any[] = [];
  expandedProjects: Set<any> = new Set();
  expandedCompanies: Set<any> = new Set();

  constructor(private http: HttpClient) { }

  ngOnInit(): void {
    this.http.get('/assets/projects.json').subscribe((data: any) => this.companies = data);
  }

  /** "INRIA - Between 2021 and 2024" -> { name: "INRIA", period: "Between 2021 and 2024" } */
  splitName(raw: string): { name: string; period: string } {
    const idx = (raw || '').lastIndexOf(' - ');
    return idx < 0 ? { name: raw, period: '' } : { name: raw.slice(0, idx), period: raw.slice(idx + 3) };
  }

  toggleExpanded(project: any): void {
    this.toggle(this.expandedProjects, project);
  }

  isExpanded(project: any): boolean {
    return this.expandedProjects.has(project);
  }

  toggleCompanyExpanded(company: any): void {
    this.toggle(this.expandedCompanies, company);
  }

  isCompanyExpanded(company: any): boolean {
    return this.expandedCompanies.has(company);
  }

  private toggle(set: Set<any>, item: any): void {
    set.has(item) ? set.delete(item) : set.add(item);
  }
}
