import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { faCalendar, faCode, faLocationDot, faUserGroup } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-teaching',
  templateUrl: './teaching.component.html',
  styleUrls: ['./teaching.component.css']
})
export class TeachingComponent implements OnInit {
  faCalendar = faCalendar;
  faCode = faCode;
  faLocationDot = faLocationDot;
  faUserGroup = faUserGroup;
  content: any;
  blocks: { data: any; listTitle: string }[] = [];

  constructor(private http: HttpClient) { }

  ngOnInit(): void {
    this.http.get('/assets/teaching.json').subscribe((data: any) => {
      this.content = data;
      this.blocks = [
        { data: data?.teachingExperience, listTitle: 'Courses taught' },
        { data: data?.supervisingExperience, listTitle: 'Supervised projects' },
      ];
    });
  }
}
