import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { faBriefcase, faFileArrowDown, faGraduationCap, faLocationDot } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  faBriefcase = faBriefcase;
  faFileArrowDown = faFileArrowDown;
  faGraduationCap = faGraduationCap;
  faLocationDot = faLocationDot;
  content: any = null;

  constructor(private http: HttpClient) { }

  ngOnInit(): void {
    this.http.get('assets/home.json').subscribe(data => this.content = data);
  }

  /** "PhD Candidate (2021–2024)" -> { title: "PhD Candidate", period: "2021 – 2024" } */
  split(raw: string): { title: string; period: string } {
    const match = /^(.*?)\s*\(([^)]*)\)\s*$/.exec(raw || '');
    if (!match) {
      return { title: raw, period: '' };
    }
    return { title: match[1], period: match[2].replace(/\s*[-–]\s*/, ' – ') };
  }
}
