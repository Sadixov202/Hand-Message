import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

interface PredictionsData {
  categories: {
    [category: string]: string[];
  };
}

@Injectable({
  providedIn: 'root'
})
export class PredictionService {
  private predictionsData: PredictionsData | null = null;

  constructor(private http: HttpClient) {
    this.loadPredictions();
  }

  private loadPredictions(): void {
    this.http.get<PredictionsData>('assets/predictions.json').subscribe(
      data => this.predictionsData = data
    );
  }

  getRandomPrediction(): { category: string; text: string } | null {
    if (!this.predictionsData) {
      return null;
    }

    const categories = Object.keys(this.predictionsData.categories);
    const randomCategory = categories[Math.floor(Math.random() * categories.length)];
    const predictions = this.predictionsData.categories[randomCategory];
    const randomPrediction = predictions[Math.floor(Math.random() * predictions.length)];

    return {
      category: randomCategory,
      text: randomPrediction
    };
  }
}
