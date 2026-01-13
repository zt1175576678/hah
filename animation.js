function showNumberWithAnimation(i, j, number){
  var numberCell = $('#number-cell-' + i + '-' + j);
  
  numberCell.css('color', getNumberColor(number));
  numberCell.css('background', getNumberBackgroundColor(number));
  numberCell.text(number);

  numberCell.animate({
    width: '100px',
    height: '100px',
    top: getTopPos(i, j),
    left: getLeftPos(i, j)
  }, 50);
}
