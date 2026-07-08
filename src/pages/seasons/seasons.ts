import { Component, Input, OnInit, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { API_URLS, DEFAULT_BADGE_IMAGE } from '../../app/core/constants/api.constants';
import { HttpService } from '../../services/http-service';
import { LoadStore } from '../../services/load-store';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';

@Component({
    selector: 'app-seasons',
    imports: [CommonModule, MatButtonModule, MatCardModule, MatIconModule],
    templateUrl: './seasons.html',
    styleUrl: './seasons.scss',
})
export class Seasons implements OnInit {
    @Input() leagueId: string | null = null;

    seasons: any[] = [];
    selectedSeason: any = null;
    loading = false;
    defaultBadgeImage = '/default-image.jpg';

    constructor(
        private httpService: HttpService,
        private loadStore: LoadStore,
        private route: ActivatedRoute,
        private router: Router
    ) { }

    ngOnInit(): void {
        const routeLeagueId = this.route.snapshot.paramMap.get('leagueId');
        this.leagueId = routeLeagueId ?? this.leagueId;

        if (this.leagueId) {
            this.loadSeasons(this.leagueId);
        }
    }

    ngOnChanges(changes: SimpleChanges): void {
        if (changes['leagueId']?.currentValue) {
            this.loadSeasons(changes['leagueId'].currentValue);
        }
    }

    goBack(): void {
        this.router.navigate(['/']);
    }

    handleImageError(event: Event): void {
        const target = event.target as HTMLImageElement | null;
        if (target) {
            target.src = this.defaultBadgeImage;
        }
    }

    loadSeasons(leagueId: string): void {
        const cacheKey = `seasons-${leagueId}`;
        const cachedSeasons = this.loadStore.loadFromLocalStorage(cacheKey);

        if (cachedSeasons && cachedSeasons.length) {
            this.seasons = cachedSeasons;
            this.selectedSeason = this.getPreferredSeason(this.seasons);
            return;
        }

        this.loading = true;
        this.httpService.get(API_URLS.ALL_SEASONS + leagueId).subscribe((data: any) => {
            this.seasons = data?.seasons ?? [];
            this.selectedSeason = this.getPreferredSeason(this.seasons);
            // Cache only the season we're displaying to avoid storing unnecessary items
            if (this.selectedSeason) {
                this.loadStore.storeInLocalStorage(cacheKey, this.selectedSeason);
            }
            this.loading = false;
        });
    }

    getPreferredSeason(seasons: any[]): any {
        return seasons.find((season) => !!season?.strBadge) ?? seasons[0] ?? null;
    }
}
