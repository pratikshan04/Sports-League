import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { API_URLS } from '../../app/core/constants/api.constants';
import { HttpService } from '../../services/http-service';
import { LoadStore } from '../../services/load-store';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-leagues',
  imports: [CommonModule, FormsModule, MatCardModule, MatFormFieldModule, MatInputModule, MatSelectModule],
  templateUrl: './leagues.html',
  styleUrl: './leagues.scss',
})
export class Leagues implements OnInit {

  leagues: any[] = [];
  searchKeyword = '';
  selectedLeague = '';

  constructor(
    private httpService: HttpService,
    private loadStore: LoadStore,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.getAllLeagues();
  }

  getAllLeagues(): void {
    const cachedLeagues = this.loadStore.loadFromLocalStorage('leagues');

    if (cachedLeagues && cachedLeagues.length) {
      this.leagues = cachedLeagues;
      return;
    }

    this.httpService.get(API_URLS.ALL_LEAGUES).subscribe((data: any) => {
      this.leagues = data?.leagues ?? [];
      this.loadStore.storeInLocalStorage('leagues', this.leagues);
    });
  }

  getFilteredLeagues(): any[] {
    const keyword = this.searchKeyword.trim().toLowerCase();
    const sport = this.selectedLeague.trim().toLowerCase();

    return this.leagues.filter((league) => {
      const matchesKeyword = !keyword || [league?.strLeague, league?.strSport, league?.idLeague]
        .some((value) => String(value ?? '').toLowerCase().includes(keyword));
      const matchesSport = !sport || String(league?.strSport ?? '').toLowerCase() === sport;

      return matchesKeyword && matchesSport;
    });
  }

  getSportOptions(): string[] {
    return Array.from(new Set(this.leagues.map((league) => league?.strSport).filter(Boolean))).sort();
  }

  openSeasons(leagueId: string): void {
    this.router.navigate(['/seasons', leagueId]);
  }

}
