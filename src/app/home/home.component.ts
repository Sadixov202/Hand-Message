import { Component, OnInit, ViewChild } from '@angular/core';
import { AnimationItem } from 'lottie-web';
import { AnimationOptions, LottieComponent } from 'ngx-lottie';
import { PredictionService } from '../services/prediction.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {

  @ViewChild(LottieComponent) lottie: LottieComponent | undefined;
  animationItem: AnimationItem | undefined;
  isPlaying: boolean = false;

  showStep1 = true;
  showStep2 = false;
  
  predictionCategory: string = '';
  predictionText: string = '';

  options: AnimationOptions = {
    path: 'assets/hand.json',
    autoplay: false
  };

  constructor(private predictionService: PredictionService) {}

  ngOnInit() {
    // Блокировка жестов масштабирования
    document.addEventListener("gesturestart", function (event) {
      event.preventDefault();
    });

    document.addEventListener("wheel", function (event) {
      if (event.ctrlKey) {
        event.preventDefault();
      }
    }, { passive: false });
  }

  animationCreated(animationItem: AnimationItem): void {
    this.animationItem = animationItem;
    this.animationItem.stop();
  }

  toggleAnimation() {
    this.isPlaying = true;
    
    if (this.animationItem) {
      this.animationItem.play();
  
      setTimeout(() => {
        this.animationItem?.stop();
        this.submit();
      }, 2000);
    }
  }

  submit() {
    // Получаем случайное предсказание
    const prediction = this.predictionService.getRandomPrediction();
    
    if (prediction) {
      this.predictionCategory = prediction.category;
      this.predictionText = prediction.text;
    }
    
    // Переключение между step-1 и step-2
    this.showStep1 = false;
    this.showStep2 = true;
  }

  resetPrediction() {
    this.showStep1 = true;
    this.showStep2 = false;
    this.isPlaying = false;
    this.animationItem?.stop();
  }
}



