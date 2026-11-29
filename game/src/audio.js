export function createAudio() {
  let context=null,muted=false;
  function tone(frequency,duration,wave='sine',volume=.035,delay=0){
    if(muted)return;
    const Audio=window.AudioContext;
    if(!Audio)return;
    context??=new Audio();
    const oscillator=context.createOscillator(),gain=context.createGain(),start=context.currentTime+delay;
    oscillator.type=wave;oscillator.frequency.setValueAtTime(frequency,start);
    gain.gain.setValueAtTime(volume,start);gain.gain.exponentialRampToValueAtTime(.001,start+duration);
    oscillator.connect(gain);gain.connect(context.destination);oscillator.start(start);oscillator.stop(start+duration);
  }
  return {
    play(name){
      if(name==='snap'){tone(155,.24,'sawtooth',.07);tone(82,.18,'square',.035,.035);}
      else if(name==='creak'){tone(230,.18,'triangle',.022);tone(188,.2,'sawtooth',.012,.08);}
      else if(name==='clang'){tone(740,.2,'triangle',.035);tone(1120,.32,'sine',.018,.025);}
      else if(name==='wood'){tone(210,.1,'triangle',.04);tone(142,.12,'sine',.02,.04);}
      else if(name==='motor'){tone(96,.12,'sawtooth',.018);}
      else if(name==='blast'){tone(90,.42,'sawtooth',.09);tone(58,.55,'triangle',.06,.04);}
      else if(name==='goal'){tone(523,.16,'triangle',.045);tone(659,.22,'triangle',.045,.13);tone(784,.34,'triangle',.05,.28);}
      else tone(720,.045,'sine',.018);
    },
    toggle(){muted=!muted;return muted;},
    get muted(){return muted;},
  };
}
