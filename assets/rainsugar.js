    var colour="#ff00f0";
    var sparkles=120;

    var x=ox=400;
    var y=oy=300;
    var swide=800;
    var shigh=600;
    var sleft=sdown=0;
    var tiny=new Array();
    var star=new Array();
    var starv=new Array();
    var starx=new Array();
    var stary=new Array();
    var tinyx=new Array();
    var tinyy=new Array();
    var tinyv=new Array();
    
    
    window.onload = function(){
        //Sparkles

        var i, rats, rlef, rdow;
            for (var i=0; i<sparkles; i++) {
                var rats=createDiv(3, 3);
                rats.style.visibility="hidden";
                document.body.appendChild(tiny[i]=rats);
                starv[i]=0;
                tinyv[i]=0;
                var rats=createDiv(5, 5);
                rats.style.backgroundColor="transparent";
                rats.style.visibility="hidden";
                var rlef=createDiv(1, 5);
                var rdow=createDiv(5, 1);
                rats.appendChild(rlef);
                rats.appendChild(rdow);
                rlef.style.top="2px";
                rlef.style.left="0px";
                rdow.style.top="0px";
                rdow.style.left="2px";
                document.body.appendChild(star[i]=rats);
            }
            set_width();
            sparkle();



        //canvas init
        var canvas = document.getElementById("canvas");
        var ctx = canvas.getContext("2d");
        var body = document.body;
        var bodyHeight = Math.max(body.scrollHeight, body.offsetHeight);
    
        
        //canvas dimensions
        var W = window.innerWidth;
        var H = bodyHeight;
        canvas.width = W;
        canvas.height = H;
        
        //snowflake particles
        var mp = 50; //max particles
        var particles = [];
        for(var i = 0; i < mp; i++)
        {
            particles.push({
                x: Math.random()*W, //x-coordinate
                y: Math.random()*H, //y-coordinate
                width: Math.random()*12+6, //rectangle width
                height: Math.random()*12+6, //rectangle height
                d: Math.random()*mp //density
            })
        }
        
        //Lets draw the flakes
        function draw()
        {
            ctx.clearRect(0, 0, W, H);
            
            for(var i = 0; i < mp; i++)
            {
                var p = particles[i];
                
                // Save the current context state
                ctx.save();

                // Apply the clip path to the rectangle
                ctx.beginPath();
                ctx.moveTo(p.x + p.width * 0.5, p.y);
                ctx.lineTo(p.x + p.width * 0.61, p.y + p.height * 0.35);
                ctx.lineTo(p.x + p.width * 0.93, p.y + p.height * 0.45);
                ctx.lineTo(p.x + p.width * 0.93, p.y + p.height * 0.45);
                ctx.lineTo(p.x + p.width * 0.63, p.y + p.height * 0.57);
                ctx.lineTo(p.x + p.width * 0.48, p.y + p.height * 1);
                ctx.lineTo(p.x + p.width * 0.36, p.y + p.height * 0.57);
                ctx.lineTo(p.x + p.width * 0.37, p.y + p.height * 0.58);
                ctx.lineTo(p.x, p.y + p.height * 0.44);
                ctx.lineTo(p.x + p.width * 0.39, p.y + p.height * 0.35);
                ctx.closePath();

                // Clip the context
                ctx.clip();

                // Fill the rectangle with the desired color
                ctx.fillStyle = "rgba(255, 105, 180, 0.8)";
                ctx.fillRect(p.x, p.y, p.width, p.height);

                // Restore the context to remove the clip path
                ctx.restore();
            }
            
            update();
        }
        
        //Function to move the snowflakes
        var angle = 0;
        function update()
        {
            angle += 0.01;
            for(var i = 0; i < mp; i++)
            {
                var p = particles[i];
                p.y += Math.cos(angle+p.d) + 1 + p.height/2;
                p.x += Math.sin(angle) * 2;
                
                if(p.x > W+5 || p.x < -5 || p.y > H)
                {
                    if(i%3 > 0)
                    {
                        particles[i] = {x: Math.random()*W, y: -10, width: p.width, height: p.height, d: p.d};
                    }
                    else
                    {
                        if(Math.sin(angle) > 0)
                        {
                            particles[i] = {x: -5, y: Math.random()*H, width: p.width, height: p.height, d: p.d};
                        }
                        else
                        {
                            particles[i] = {x: W+5, y: Math.random()*H, width: p.width, height: p.height, d: p.d};
                        }
                    }
                }
            }
        }
        
        //animation loop
        setInterval(draw, 33);
    }


    function sparkle() {
  var c;
  if (x!=ox || y!=oy) {
    ox=x;
    oy=y;
    for (c=0; c<sparkles; c++) if (!starv[c]) {
      star[c].style.left=(starx[c]=x)+"px";
      star[c].style.top=(stary[c]=y)+"px";
      star[c].style.clip="rect(0px, 5px, 5px, 0px)";
      star[c].style.visibility="visible";
      starv[c]=50;
      break;
    }
  }
  for (c=0; c<sparkles; c++) {
    if (starv[c]) update_star(c);
    if (tinyv[c]) update_tiny(c);
  }
  setTimeout("sparkle()", 40);
}

function update_star(i) {
  if (--starv[i]==25) star[i].style.clip="rect(1px, 4px, 4px, 1px)";
  if (starv[i]) {
    stary[i]+=1+Math.random()*3;
    if (stary[i]<shigh+sdown) {
      star[i].style.top=stary[i]+"px";
      starx[i]+=(i%5-2)/5;
      star[i].style.left=starx[i]+"px";
    }
    else {
      star[i].style.visibility="hidden";
      starv[i]=0;
      return;
    }
  }
  else {
    tinyv[i]=50;
    tiny[i].style.top=(tinyy[i]=stary[i])+"px";
    tiny[i].style.left=(tinyx[i]=starx[i])+"px";
    tiny[i].style.width="2px";
    tiny[i].style.height="2px";
    star[i].style.visibility="hidden";
    tiny[i].style.visibility="visible"
  }
}

function update_tiny(i) {
  if (--tinyv[i]==25) {
    tiny[i].style.width="1px";
    tiny[i].style.height="1px";
  }
  if (tinyv[i]) {
    tinyy[i]+=1+Math.random()*3;
    if (tinyy[i]<shigh+sdown) {
      tiny[i].style.top=tinyy[i]+"px";
      tinyx[i]+=(i%5-2)/5;
      tiny[i].style.left=tinyx[i]+"px";
    }
    else {
      tiny[i].style.visibility="hidden";
      tinyv[i]=0;
      return;
    }
  }
  else tiny[i].style.visibility="hidden";
}

document.onmousemove=mouse;
function mouse(e) {
  set_scroll();
  y=(e)?e.pageY:event.y+sdown;
  x=(e)?e.pageX:event.x+sleft;
}

function set_scroll() {
  if (typeof(self.pageYOffset)=="number") {
    sdown=self.pageYOffset;
    sleft=self.pageXOffset;
  }
  else if (document.body.scrollTop || document.body.scrollLeft) {
    sdown=document.body.scrollTop;
    sleft=document.body.scrollLeft;
  }
  else if (document.documentElement && (document.documentElement.scrollTop || document.documentElement.scrollLeft)) {
    sleft=document.documentElement.scrollLeft;
	sdown=document.documentElement.scrollTop;
  }
  else {
    sdown=0;
    sleft=0;
  }
}

window.onresize=set_width;
function set_width() {
  if (typeof(self.innerWidth)=="number") {
    swide=self.innerWidth;
    shigh=self.innerHeight;
  }
  else if (document.documentElement && document.documentElement.clientWidth) {
    swide=document.documentElement.clientWidth;
    shigh=document.documentElement.clientHeight;
  }
  else if (document.body.clientWidth) {
    swide=document.body.clientWidth;
    shigh=document.body.clientHeight;
  }
}

function createDiv(height, width) {
  var div=document.createElement("div");
  div.style.position="absolute";
  div.style.height=height+"px";
  div.style.width=width+"px";
  div.style.overflow="hidden";
  div.style.backgroundColor=colour;
  return (div);
}
//  ]]>
