
jQuery(document).ready(function(){

    jQuery("a[href^='#']").click(function(e) {
        e.preventDefault();
        var target = jQuery(jQuery(this).attr("href"));
        if( !target || target.length == 0 ) {
            return;
        }
        var position = target.offset().top,
            widthBody = jQuery( window ).width(),
            topDelta =  0;     if( widthBody <= 685 ){
            topDelta = 0;
        } 
        jQuery("body, html").animate({
            scrollTop: position - topDelta
       } , 500 );
    });
    
});
  