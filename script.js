function all() {

    function top1() {
        $('.ball1').animate({
            bottom: '300px'
        }, 3000);
        $('.ball1').css({
            'background': '#ffffff',
             'opacity' : '0',
            'transition': '5s',
            'height': '100px',
            'width': '100px',
        });
    }
    setTimeout(top1, 3000);

    function top2() {
        $('.ball2').animate({
            bottom: '300px'
        }, 3000);
        $('.ball2').css({
            'background': '#ffffff',
             'opacity' : '0',
            'transition': '5s',
            'height': '100px',
            'width': '100px',
        });
    }
    setTimeout(top2, 4000);

    function top3() {
        $('.ball3').animate({
            bottom: '300px'
        }, 3000);
        $('.ball3').css({
           'background': '#ffffff',
             'opacity' : '0',
            'transition': '5s',
            'height': '100px',
            'width': '100px',
        });
    }
    setTimeout(top3, 5000);

    function top4() {
        $('.ball4').animate({
            bottom: '300px'
        }, 3000);
        $('.ball4').css({
            'background': '#ffffff',
             'opacity' : '0',
            'transition': '5s',
            'height': '100px',
            'width': '100px',
        });
    }
    setTimeout(top4, 6000);

    function top5() {
        $('.ball5').animate({
            bottom: '300px'
        }, 3000);
        $('.ball5').css({
           'background': '#ffffff',
             'opacity' : '0',
            'transition': '5s',
            'height': '100px',
            'width': '100px',
        });
    }
    setTimeout(top5, 7000);

}
all();
setInterval(all, 2000);
