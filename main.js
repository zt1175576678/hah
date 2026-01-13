/**
 * Created by liuyubobobo on 14-4-11.
 * my site: http://www.liuyubobobo.com
 */

var board = new Array();
var score = 0;

$(document).ready(function() {
  newgame();
});

function newgame() {
  // 初始化棋盘
  init();
  // 随机生成两个数字
  generateOneNumber();
  generateOneNumber();
}

function init() {
  // 初始化棋盘格位置
  for (var i=0; i<4; i++)
    for(var j=0; j<4; j++) {
      var gridCell = $('#grid-cell-'+i+'-'+j);  // note: JQuery获取DOM对象语法，参考https://www.liaoxuefeng.com/wiki/1022910821149312/1028497954830208
      gridCell.css('top', getTopPos(i, j)); // note：这里封装成函数是为了后面复用
      gridCell.css('left', getLeftPos(i, j));
    }

  // 初始化数字数组
  for(var i=0; i<4; i++) {  // note:注意大括号的使用
    board[i] = new Array();
    for(var j=0; j<4; j++) 
      board[i][j] = 0;
  }

  // 初始化number-cell
  updateBoardView();
}

function updateBoardView() {
  $('.number-cell').remove();
  for(var i=0; i<4; i++)
    for(var j=0; j<4; j++) {
      $('#grid-container').append('<div class="number-cell" id="number-cell-'+i+'-'+j+'"></div>');  // note:注意单双引号的使用
      var numberCell = $('#number-cell-' + i + '-' + j);
      if (board[i][j] == 0) { // note:这里为什么不用show或display隐藏掉？个人认为都可以，但JQuery貌似没有display？
        numberCell.css('height', 0);
        numberCell.css('weight', 0);
        numberCell.css('top', getTopPos(i, j) + 50);
        numberCell.css('left', getLeftPos(i, j) + 50);
      } else {  // note:number-cell和grid-cell优先级如何? 后面的覆盖前面，但因为初始状态number-cell尺寸是0，相当于不显示
        numberCell.css('height', 100);
        numberCell.css('weight', 100);
        numberCell.css('top', getTopPos(i, j));
        numberCell.css('left', getLeftPos(i, j));
        numberCell.css('color', getNumberBackgroundColor( board[i][j]) );
        numberCell.css('color', getNumberColor( board[i][j]) );
        numberCell.text( board[i][j] );
      }
    }
}

function generateOneNumber() {
  // 判断是否有空位
  if (nospace(board)) {
    return false;
  }

  var randx = parseInt(Math.floor(Math.random() * 4)); 
  var randy = parseInt(Math.floor(Math.random() * 4)); 

  while(true) {
    if (board[randx][randy] == 0)
      break;

    randx = parseInt(Math.floor(Math.random() * 4)); 
    randy = parseInt(Math.floor(Math.random() * 4)); 
  }

  var randNumber = Math.random() < 0.5 ? 2 : 4;
  board[randx][randy] = randNumber;
  showNumberWithAnimation(randx, randy, randNumber);
}


