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
  private lastTouchTime: number = 0; // Время последнего touch события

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
    this.disableDevTools();
    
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

  disableDevTools() {
    // Блокировка правой кнопки мыши (контекстное меню)
    document.addEventListener('contextmenu', (e) => {
      e.preventDefault();
    });

    // Блокировка горячих клавиш для DevTools
    document.addEventListener('keydown', (e) => {
      // F12
      if (e.keyCode === 123) {
        e.preventDefault();
        return false;
      }
      
      // Ctrl+Shift+I (Инспектор)
      if (e.ctrlKey && e.shiftKey && e.keyCode === 73) {
        e.preventDefault();
        return false;
      }
      
      // Ctrl+Shift+J (Консоль)
      if (e.ctrlKey && e.shiftKey && e.keyCode === 74) {
        e.preventDefault();
        return false;
      }
      
      // Ctrl+Shift+C (Выбор элемента)
      if (e.ctrlKey && e.shiftKey && e.keyCode === 67) {
        e.preventDefault();
        return false;
      }
      
      // Ctrl+U (Просмотр исходного кода)
      if (e.ctrlKey && e.keyCode === 85) {
        e.preventDefault();
        return false;
      }
      
      // Cmd+Option+I (Mac - Инспектор)
      if (e.metaKey && e.altKey && e.keyCode === 73) {
        e.preventDefault();
        return false;
      }
      
      // Cmd+Option+J (Mac - Консоль)
      if (e.metaKey && e.altKey && e.keyCode === 74) {
        e.preventDefault();
        return false;
      }
      
      // Cmd+Option+C (Mac - Выбор элемента)
      if (e.metaKey && e.altKey && e.keyCode === 67) {
        e.preventDefault();
        return false;
      }
      
      return true;
    });

    // Определение открытия DevTools (опционально)
    const devToolsChecker = () => {
      const threshold = 160;
      const widthThreshold = window.outerWidth - window.innerWidth > threshold;
      const heightThreshold = window.outerHeight - window.innerHeight > threshold;
      
      if (widthThreshold || heightThreshold) {
        // DevTools открыт - можно перезагрузить страницу или показать предупреждение
        // document.body.innerHTML = '';
        // window.location.reload();
        console.clear();
      }
    };

    // Проверка каждую секунду
    setInterval(devToolsChecker, 1000);

    // Блокировка console.log в продакшене
    if (!/localhost|127.0.0.1/.test(window.location.hostname)) {
      console.log = () => {};
      console.warn = () => {};
      console.error = () => {};
      console.info = () => {};
      console.debug = () => {};
    }
  }

  animationCreated(animationItem: AnimationItem): void {
    this.animationItem = animationItem;
    this.animationItem.stop();
  }

  toggleAnimation() {
    // Проверка времени между нажатиями (защита от мультитач)
    const currentTime = Date.now();
    const timeSinceLastTouch = currentTime - this.lastTouchTime;
    
    // Если прошло менее 300ms с последнего нажатия - игнорируем
    if (timeSinceLastTouch < 300) {
      return;
    }
    
    // Блокируем повторные нажатия, если анимация уже проигрывается
    if (this.isPlaying) {
      return;
    }
    
    this.lastTouchTime = currentTime;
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



