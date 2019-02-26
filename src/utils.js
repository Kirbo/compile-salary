import { animateScroll as scroll } from 'react-scroll';

import { BONUSES } from './constants';

export const formatNumber = (number, decimals = 2, dec_point = ',', thousands_sep = ' ') => {
  number = (number + '').replace(/[^0-9+\-Ee.]/g, '');
  var n = !isFinite(+number) ? 0 : +number,
    prec = !isFinite(+decimals) ? 0 : Math.abs(decimals),
    sep = (typeof thousands_sep === 'undefined') ? ',' : thousands_sep,
    dec = (typeof dec_point === 'undefined') ? '.' : dec_point,
    s = '',
    toFixedFix = function (n, prec) {
      var k = Math.pow(10, prec);
      return '' + Math.round(n * k) / k;
    };
  s = (prec ? toFixedFix(n, prec) : '' + Math.round(n)).split('.');
  if (s[0].length > 3) {
    s[0] = s[0].replace(/\B(?=(?:\d{3})+(?!\d))/g, sep);
  }
  if ((s[1] || '').length < prec) {
    s[1] = s[1] || '';
    s[1] += new Array(prec - s[1].length + 1).join('0');
  }
  return s.join(dec);
}

export const getBonus = satisfaction => (
  BONUSES[satisfaction] || 0
);

export const scrollToSelected = (duration = 1000) => {
  setTimeout(() => {
    if (document.documentElement.clientWidth >= 900) {
      const offset = {
        left: document.querySelector('.Rate.selected').offsetLeft - (document.documentElement.clientWidth / 2) + (document.querySelector('.Rate.selected').clientWidth / 2),
      };
      document.querySelector('body').scroll({
        ...offset,
        behavior: 'smooth'
      });
    } else {
      const offset = document.querySelector('.Rate.selected').offsetTop - document.documentElement.clientHeight / 2;
      const options = {
        duration,
        delay: 100,
      };
      console.log('offset', offset);
      console.log('options', options);
      scroll.scrollTo(offset, options);
    }
  }, 100);
}
