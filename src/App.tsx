import { ChangeEvent, useEffect, useRef, useState } from "react";


function App() {

  const [inputRangeValue1, setInputRangeValue1] = useState(300);

  const [inputRangeValue2, setInputRangeValue2] = useState(700);

  const [inputRangeValue3, setInputRangeValue3] = useState(700);

  const sliderOne = useRef<HTMLInputElement>(null);

  const sliderTwo = useRef<HTMLInputElement>(null);

  const sliderTrack = useRef<HTMLDivElement>(null);

  const [minGap, setMinGap] = useState(70);

  const [maxValue, setMaxValue] = useState(1000);

  const [minValue, setMinValue] = useState(0);

  const [styleSliderTrack, setStyleSliderTrack] = useState('');

  const slideOne = (e: ChangeEvent<HTMLInputElement>) => {

    console.log(e.target.value);

    setInputRangeValue1(+e.target.value);

    // если inputRangeValue2 - +e.target.value(текущее значение инпута 1,указываем здесь +,чтобы перевести значение из строки в число) меньше или равно minGap(минимальное расстояние между ползунками)
    if (inputRangeValue2 - +e.target.value <= minGap) {

      setInputRangeValue1(inputRangeValue2 - minGap); // изменяем состояние inputRangeValue1 на inputRangeValue2 - minGap,то есть оставляем этот ползунок на месте и не даем двигать дальше

    }

    fillColor(); // вызываем нашу функцию fillColor для заполнения цвета всего инпута


  }

  const slideTwo = (e: ChangeEvent<HTMLInputElement>) => {

    console.log(e.target.value);


    setInputRangeValue2(+e.target.value);

    // если +e.target.value(текущее значение инпута 2,указываем здесь +,чтобы перевести значение из строки в число) - inputRangeValue1(значение инпута 1) меньше или равно minGap(минимальное расстояние между ползунками)
    if (+e.target.value - inputRangeValue1 <= minGap) {

      setInputRangeValue2(inputRangeValue1 + minGap); // изменяем состояние inputRangeValue2 на inputRangeValue1 + minGap,то есть оставляем этот ползунок на месте и не даем двигать дальше

    }

    fillColor(); // вызываем нашу функцию fillColor для заполнения цвета всего инпута

  }

  const slideThree = (e: ChangeEvent<HTMLInputElement>) => {

    console.log(e.target.value);

    // если Math.abs(+e.target.value - inputRangeValue1) меньше,чем Math.abs(+e.target.value - inputRangeValue2), Math.abs() - возвращает абсолютное значение числа,то есть без учета знака числа,то есть,если число отрицательное,то оно вернет положительное(типа вычисление числа по модулю),указываем + перед e.target.value,чтобы перевести его из строки в число,то есть если разница между текущим значением e.target.value(значение третьего инпута,которое сделали только для клика по нему) и значением первого инпута(то есть текущего минимального значения фильтра цены) меньше,чем разница между текущим значением третьего инпута и значением второго инпута(то есть текущим максимальным значением фильтра цены),то есть текущее значение третьего инпута ближе к текущему значению первого инпута(то есть текущего минимального значения фильтра цены),чем к значению второго инпута(то есть текущим максимальным значением фильтра цены),то изменяем состояние первого инпута цены inputRangeValue1 на +e.target.value(текущее значение третьего инпута),проверяем это,чтобы изменялось то значение инпута,которое сейчас ближе к значению третьего инпута,то есть чтобы двигался в эту нажатую точку ползунок,который находится ближе к ней,и также делаем проверку,если разность между текущим значением третьего инпута и текущим значением первого инпута(текущее минимальное значение фильтра цены) больше или равно minGap (используем тут тоже Math.abs,чтобы не учитывался знак итогового числа),делаем эту проверку,чтобы если эта разность будет меньше minGap,то значение первого инпута(inputRangeValue1) не менялось,чтобы нельзя было передвинуть этот ползунок на меньшее значение,чем minGap(минимальный отступ между ползунками),то есть чтобы нельзя было передвинуть этот ползунок сильно близко ко второму ползунку
    if (Math.abs(+e.target.value - inputRangeValue1) < Math.abs(+e.target.value - inputRangeValue2) && Math.abs(+e.target.value - inputRangeValue1) >= minGap) {

      setInputRangeValue1(+e.target.value);

    } else if(Math.abs(+e.target.value - inputRangeValue2) < Math.abs(+e.target.value - inputRangeValue1) && Math.abs(+e.target.value - inputRangeValue2) >= minGap){
      // проверяем также,как и в первой проверке выше,но только уже проверяем для значения второго инпута,то есть ближе ли текущее значение третьего инпута(e.target.value) к значению второго инпута(inputRangeValue2) и если разность между текущим значением третьего инпута и текущим значением второго инпута(текущим максимальным значением фильтра цены) больше или равно minGap (используем тут тоже Math.abs,чтобы не учитывался знак итогового числа),и если да,то изменяем уже значение второго инпута 

      setInputRangeValue2(+e.target.value);

    }



    fillColor(); // вызываем нашу функцию fillColor для заполнения цвета всего инпута

  }

  const fillColor = () => {

    const percent1 = (inputRangeValue1 / maxValue) * 100; // считаем проценты,какое количество процентов занимает сейчас значение у певрого инпута от максимального значение этого всего инпута-слайдера

    const percent2 = (inputRangeValue2 / maxValue) * 100; // считаем проценты,какое количество процентов занимает сейчас значение у второго инпута от максимального значение этого всего инпута-слайдера

    console.log(percent1, percent2);

    setStyleSliderTrack(`linear-gradient(to right, #dadae5 ${percent1}%, #3264fe ${percent1}%, #3264fe ${percent2}%, #dadae5 ${percent2}%)`); // изменяем состояние styleSliderTrack,то есть делаем цвет градиента для всего этого инпута-слайдера, серый цвет начинается с начала градиента и занимает percent1 процентов,синий начинается с percent1 процентов и дальше, и также синий начинается с percent1 процентов и идет до(занимает) percent2 процентов,и потом дальше начинается серый с percent2 процентов и идет до конца градиента

    console.log(sliderTrack.current?.style.background);

  }

  // при рендеринге этого компонента(то есть при загрузке страницы в данном случае) и при изменении inputRangeValue1 и inputRangeValue2 отработает этот useEffect,обязательно указываем в массиве зависимостей inputRangeValue1 и inputRangeValue2,иначе не успевают переобновиться эти состояния и не правильно отрисовывается градиент для этого инпута
  useEffect(() => {

    fillColor();

  }, [inputRangeValue1, inputRangeValue2])

  return (
    <div className="App">
      <p>InputDoubleRange Price</p>
      <div className="inputDoubleRangeBlock">
        <p className="inputDoubleRangeBlock__price">${inputRangeValue1} - ${inputRangeValue2}</p>
        <div className="inputDoubleRangeBlock__inputsBlock">

          {/* указываем этому элементу для стилизации всего нашего инпута-слайдера стил background со значением как styleSliderTrack(состояние для значение градиента для этого элемента) */}
          <div className="inputDoubleRangeBlock__inputsBlock-sliderTrack" ref={sliderTrack} style={{ background: styleSliderTrack }}></div>

          <input type="range" className="inputDoubleRangeBlock__inputRange" min={minValue} max={maxValue} id="slider-1" value={inputRangeValue1} onChange={(e) => slideOne(e)} ref={sliderOne} />
          <input type="range" className="inputDoubleRangeBlock__inputRange" min={minValue} max={maxValue} id="slider-2" value={inputRangeValue2} onChange={(e) => slideTwo(e)} ref={sliderTwo} />

          {/* для клика по этому инпуту-слайдеру,делаем еще третий инпут,чтобы у него отслеживать клик и менять значения первого и второго инпутов,то есть менять положения ползунков */}
          <input type="range" className="inputDoubleRangeBlock__inputRange inputDoubleRangeBlock__inputRangeClick" min={minValue} max={maxValue} id="slider-3" value={inputRangeValue3} onChange={(e) => slideThree(e)} />
        </div>
      </div>
    </div>
  );
}

export default App;
