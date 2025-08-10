import { ChangeEvent, useEffect, useRef, useState } from "react";


function App() {

  const [inputRangeValue1, setInputRangeValue1] = useState(300);

  const [inputRangeValue2, setInputRangeValue2] = useState(700);

  const sliderOne = useRef<HTMLInputElement>(null);

  const sliderTwo = useRef<HTMLInputElement>(null);

  const sliderTrack = useRef<HTMLDivElement>(null);

  const [minGap, setMinGap] = useState(70);

  const [maxValue, setMaxValue] = useState(1000);

  const [minValue, setMinValue] = useState(0);

  const [styleSliderTrack,setStyleSliderTrack] = useState('');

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

  const fillColor = () => {

    const percent1 = (inputRangeValue1 / maxValue) * 100; // считаем проценты,какое количество процентов занимает сейчас значение у певрого инпута от максимального значение этого всего инпута-слайдера

    const percent2 = (inputRangeValue2 / maxValue) * 100; // считаем проценты,какое количество процентов занимает сейчас значение у второго инпута от максимального значение этого всего инпута-слайдера

    console.log(percent1, percent2);

    setStyleSliderTrack(`linear-gradient(to right, #dadae5 ${percent1}%, #3264fe ${percent1}%, #3264fe ${percent2}%, #dadae5 ${percent2}%)`); // изменяем состояние styleSliderTrack,то есть делаем цвет градиента для всего этого инпута-слайдера, серый цвет начинается с начала градиента и занимает percent1 процентов,синий начинается с percent1 процентов и дальше, и также синий начинается с percent1 процентов и идет до(занимает) percent2 процентов,и потом дальше начинается серый с percent2 процентов и идет до конца градиента

    console.log(sliderTrack.current?.style.background);

  }

  // при рендеринге этого компонента(то есть при загрузке страницы в данном случае) отработает этот useEffect
  useEffect(()=>{

    fillColor();

  },[])


  return (
    <div className="App">
      <p>InputDoubleRange Price</p>
      <div className="inputDoubleRangeBlock">
        <p className="inputDoubleRangeBlock__price">${inputRangeValue1} - ${inputRangeValue2}</p>
        <div className="inputDoubleRangeBlock__inputsBlock">

          {/* указываем этому элементу для стилизации всего нашего инпута-слайдера стил background со значением как styleSliderTrack(состояние для значение градиента для этого элемента) */}
          <div className="inputDoubleRangeBlock__inputsBlock-sliderTrack" ref={sliderTrack} style={{background:styleSliderTrack}}></div>

          <input type="range" className="inputDoubleRangeBlock__inputRange" min={minValue} max={maxValue} id="slider-1" value={inputRangeValue1} onChange={(e) => slideOne(e)} ref={sliderOne} />
          <input type="range" className="inputDoubleRangeBlock__inputRange" min={minValue} max={maxValue} id="slider-2" value={inputRangeValue2} onChange={(e) => slideTwo(e)} ref={sliderTwo} />
        </div>
      </div>
    </div>
  );
}

export default App;
