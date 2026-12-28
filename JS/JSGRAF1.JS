var jg_ihtm, jg_ie, jg_dom,pen_With=4;
jg_n4 = (document.layers && typeof document.classes != "undefined");
jsblack="#000000",jsblue   ="#0000ff",jswhite="#ffffff",jsaqua  ="#00ffff",
jscyan ="#00ffff",jsfuchsia="#ff00ff",jsgray ="#808080",jsgreen ="#008000",
jslime ="#00ff00",jsmagenta="#ff00ff",jsnavy ="#000080",jsolive ="#808000",
jsred  ="#ff0000",jssilver ="#c0c0c0",jsteal ="#008080",jsyellow="#ffff00";
function jsBigLetter(x,y,k,txt)
{  k=Math.sqrt(k*k);
   if (txt=="A") {g.drawPolygon(new Array(x,x+k*2,x+k*4,x+k*3,x+k*1),
                                new Array(y,y-k*6,y    ,y-k*3,y-k*3))};

   if (txt=="B") {g.drawPolygon(new Array(x,x    ,x+k*3,x+k*3,x    ,x+k*3,x+k*3),
                                new Array(y,y-k*6,y-k*5,y-k*4,y-k*3,y-k*2,y-k*1))};

   if (txt=="C") {g.drawPolygon(new Array(x+k*3,x+k*1,x    ,x    ,x+k*1,x+k*3,x+k*1,x    ,x    ,x+k*1),
                                new Array(y    ,y    ,y-k*2,y-k*4,y-k*6,y-k*6,y-k*6,y-k*4,y-k*2,y    ))};

   if (txt=="D") {g.drawPolygon(new Array(x,x+k*1,x+k*1,x    ,x+k*1,x+k*3,x+k*3,x+k*1),
                                new Array(y,y    ,y-k*6,y-k*6,y-k*6,y-k*5,y-k*1,y    ))};

   if (txt=="E") {g.drawPolygon(new Array(x,x+k*3,x,x    ,x+k*2,x    ,x    ,x+k*3,x    ),
                                new Array(y,y    ,y,y-k*3,y-k*3,y-k*3,y-k*6,y-k*6,y-k*6))};

   if (txt=="F") {g.drawPolygon(new Array(x,x    ,x+k*2,x    ,x    ,x+k*3,x    ),
                                new Array(y,y-k*3,y-k*3,y-k*3,y-k*6,y-k*6,y-k*6))};
 
   if (txt=="G") {g.drawPolygon(new Array(x+k*1,x+k*3,x+k*3,x+k*1,x    ,x    ,x+k*1,x+k*3,x+k*1,x    ,x    ,x+k*1,x+k*3,x+k*3),
                                new Array(y-k*2,y-k*2,y    ,y    ,y-k*2,y-k*4,y-k*6,y-k*6,y-k*6,y-k*4,y-k*2,y    ,y    ,y-k*2))};

   if (txt=="H") {g.drawPolygon(new Array(x,x    ,x    ,x+k*3,x+k*3,x+k*3,x+k*3,x    ),
                                new Array(y,y-k*6,y-k*3,y-k*3,y-k*6,y    ,y-k*3,y-k*3))};

   if (txt=="I") {g.drawPolygon(new Array(x+k*3,x+k*3),
                                new Array(y    ,y-k*6))};

   if (txt=="J") {g.drawPolygon(new Array(x+k*3,x+k*3,x+k*1,x+k*4,x+k*3,x+k*3,x+k*1,x    ,x+k*1),
                                new Array(y    ,y-k*6,y-k*6,y-k*6,y-k*6,y    ,y    ,y-k*2,y    ))};

   if (txt=="O") {g.drawPolygon(new Array(x+k*1,x+k*1,x    ,x    ,x+k*1,x+k*3,x+k*4,x+k*4,x+k*3),
                                new Array(y    ,y    ,y-k*2,y-k*4,y-k*6,y-k*6,y-k*4,y-k*2,y    ))};

   if (txt=="P") {g.drawPolygon(new Array(x,x    ,x+k*3,x+k*3,x    ),
                                new Array(y,y-k*6,y-k*5,y-k*4,y-k*3))};

   if (txt=="Q") {g.drawPolygon(new Array(x+k*4,x+k*3,x+k*1,x+k*1,x    ,x    ,x+k*1,x+k*3,x+k*4,x+k*4,x+k*3),
                                new Array(y+k*2,y    ,y    ,y    ,y-k*2,y-k*4,y-k*6,y-k*6,y-k*4,y-k*2,y    ))};

   if (txt=="R") {g.drawPolygon(new Array(x,x    ,x+k*3,x+k*3,x    ,x+k*3,x    ),
                                new Array(y,y-k*6,y-k*5,y-k*4,y-k*3,y    ,y-k*3))};

   if (txt=="U") {g.drawPolygon(new Array(x,x),new Array(y-k*6,y));
                  g.drawPolygon(new Array(x+k*4,x+k*4),new Array(y-k*6,y));
                  g.drawPolygon(new Array(x,x+k*4),new Array(y,y))};

   if (txt=="V") {g.drawPolygon(new Array(x,x+k*2),new Array(y-k*6,y));
                  g.drawPolygon(new Array(x+k*4,x+k*2),new Array(y-k*6,y))};

   if (txt=="X") {g.drawPolygon(new Array(x,x+k*4),new Array(y,y-k*6));
                  g.drawPolygon(new Array(x+k*4,x),new Array(y,y-k*6))};

   if (txt=="Y") {g.drawPolygon(new Array(x+k*2,x),new Array(y-k*3,y-k*6));
                  g.drawPolygon(new Array(x+k*2,x+k*4),new Array(y-k*3,y-k*6));
                  g.drawPolygon(new Array(x+k*2,x+k*2),new Array(y,y-k*3))};

   if (txt=="Z") {g.drawPolygon(new Array(x,x+k*4),new Array(y,y-k*6));
                  g.drawPolygon(new Array(x,x+k*4),new Array(y-k*6,y-k*6));
                  g.drawPolygon(new Array(x,x+k*4),new Array(y,y))};
}
function jsPenColor(penStr,colStr)
{ var PenWidth=parseInt(penStr)
       if (colStr=="Black"  ) g.setColor(jsblack)  ;
  else if (colStr=="Blue"   ) g.setColor(jsblue)   ;
  else if (colStr=="White"  ) g.setColor(jswhite)  ;
  else if (colStr=="Aqua"   ) g.setColor(jsaqua)   ;
  else if (colStr=="Cyan"   ) g.setColor(jscyan)   ;
  else if (colStr=="Fuchsia") g.setColor(jsfuchsia);
  else if (colStr=="Gray"   ) g.setColor(jsgray)   ;
  else if (colStr=="Green"  ) g.setColor(jsgreen)  ;
  else if (colStr=="Lime"   ) g.setColor(jslime)   ;
  else if (colStr=="Magenta") g.setColor(jsmagenta);
  else if (colStr=="Navy"   ) g.setColor(jsnavy)   ;
  else if (colStr=="Olive"  ) g.setColor(jsolive)  ;
  else if (colStr=="Red"    ) g.setColor(jsred)    ;
  else if (colStr=="Silver" ) g.setColor(jssilver) ;
  else if (colStr=="Teal"   ) g.setColor(jsteal)   ;
  else if (colStr=="Yellow" ) g.setColor(jsyellow) ;g.setStroke(PenWidth)
}
function hexColor(colHexStr)
{for (var z = 0; z<colHexStr.length; z++)
        if (isNaN(parseInt(colHexStr.charAt(z), 16)))
            colHexStr = colHexStr.substring(0, z) + '6' + colHexStr.substring(z+1);
    g.setColor("#"+colHexStr)
}
function chkDHTM(x, i)
{	jg_ie = (x && typeof x.insertAdjacentHTML != "undefined");
	jg_dom = (x && !jg_ie &&
		typeof x.appendChild != "undefined" &&
		typeof document.createRange != "undefined" &&
		typeof (i = document.createRange()).setStartBefore != "undefined" &&
		typeof i.createContextualFragment != "undefined");
	jg_ihtm = (!jg_ie && !jg_dom &&	x && typeof x.innerHTML != "undefined");
}
function pntDoc()
{	document.write(this.htm);
	this.htm = '';
}
function pntCnvDom()
{	var x = document.createRange();
	x.setStartBefore(this.cnv);
	x = x.createContextualFragment(this.htm);
	this.cnv.appendChild(x);
	this.htm = '';
}
function pntCnvIe()
{	this.cnv.insertAdjacentHTML("BeforeEnd", this.htm);
	this.htm = '';
}
function pntCnvIhtm()
{	this.cnv.innerHTML += this.htm;
	this.htm = '';
}
function pntCnv()
{	this.htm = '';
}
function mkDiv(x, y, w, h)
{	this.htm += '<div style="position:absolute;'+
		'left:' + x + 'px;'+
		'top:' + y + 'px;'+
		'width:' + w + 'px;'+
		'height:' + h + 'px;'+
		'clip:rect(0,'+w+'px,'+h+'px,0);'+
		'overflow:hidden;background-color:' + this.color + ';'+
		'"><\/div>';
}
function mkPrintDiv(x, y, w, h)
{	this.htm += '<div style="position:absolute;'+
		'border-left:' + w + 'px solid ' + this.color + ';'+
		'left:' + x + 'px;'+
		'top:' + y + 'px;'+
		'width:' + w + 'px;'+
		'height:' + h + 'px;'+
		'clip:rect(0,'+w+'px,'+h+'px,0);'+
		'overflow:hidden;background-color:' + this.color + ';'+
		'"><\/div>';
}
function mkLyr(x, y, w, h)
{
	this.htm += '<layer '+
		'left="' + x + '" '+
		'top="' + y + '" '+
		'width="' + w + '" '+
		'height="' + h + '" '+
		'bgcolor="' + this.color + '"><\/layer>';
}
function mkLbl(txt, x, y)
{	this.htm += '<div style="position:absolute;white-space:nowrap;'+
		'left:' + x + 'px;'+
		'top:' + y + 'px;'+
		'font-family:' +  this.ftFam + ';'+
		'font-size:' + this.ftSz + ';'+
		'color:' + this.color + ';' + this.ftSty + '">'+
		txt +
		'<\/div>';
}
function mkLin(x1, y1, x2, y2)
{	if (x1>x2)
	{     var _x2 = x2;
		var _y2 = y2;
		x2 = x1;
		y2 = y1;
		x1 = _x2;
		y1 = _y2;
	}
	var s = this.stroke,
	dx = x2-x1, dy = Math.abs(y2-y1),
	x = x1, y = y1,
	yIncr = (y1>y2)? -1 : 1;
	if (dx>=dy)
	{	if (s && s > 1)
		{     if (s-0x03 > 0)
			{     var _s = (s*dx*Math.sqrt(1+dy*dy/(dx*dx))-dx-(s>>1)*dy) / dx;
				_s = (!(s-0x04)? Math.ceil(_s) : Math.round(_s)) + 1;
			}
			else var _s = s;
			var ad = Math.ceil(s/2)+1;
		}
		else var _s = 1, ad = 1;
		var pr = dy<<1,
		pru = pr - (dx<<1),
		p = pr-dx,
		ox = x;
		while ((dx--)>0)
		{     if (p>0)
			{     this.mkDiv(ox, y, x-ox+ad, _s);
				x++;
				y += yIncr;
				p += pru;
				ox = x;
			}
			else
			{	x++;
				p += pr;
			}
		}
		this.mkDiv(ox, y, x2-ox+ad, _s);
	}
	else
	{	if (s && s > 1)
		{	if (s-0x03 > 0)
			{	var _s = (s*dy*Math.sqrt(1+dx*dx/(dy*dy))-(s>>1)*dx-dy) / dy;
				_s = (!(s-0x04)? Math.ceil(_s) : Math.round(_s)) + 1;
			}
			else var _s = s;
			var ad = Math.round(s/2)+1;
		}
		else var _s = 1, ad = 1;
		var pr = dx<<1,
		pru = pr - (dy<<1),
		p = pr-dy,
		oy = y;
		if (y2<=y1)
		{	while ((dy--)>0)
			{	if (p>0)
				{	this.mkDiv(x, y, _s, oy-y+ad);
					x++;
					y += yIncr;
					p += pru;
					oy = y;
				}
				else
				{	y += yIncr;
					p += pr;
				}
			}
			this.mkDiv(x2, y2, _s, oy-y2+ad);
		}
		else
		{	while ((dy--)>0)
			{	if (p>0)
				{	this.mkDiv(x, oy, _s, y-oy+ad);
					x++;
					y += yIncr;
					p += pru;
					oy = y;
				}
				else
				{	y += yIncr;
					p += pr;
				}
			}
			this.mkDiv(x2, oy, _s, y2-oy+ad);
		}
	}
}
function mkOv(left, top, width, height, fill)
{	if (fill)
	{	var a = width>>1, b = height>>1,
		wod = (width&1)+1, hod = (height&1)+1,
		cx = left+a, cy = top+b,
		x = 0, y = b,
		ox = 0, oy = b,
		aa = (a*a)<<1, bb = (b*b)<<1,
		st = (aa>>1)*(1-(b<<1)) + bb,
		tt = (bb>>1) - aa*((b<<1)-1),
		pxl, w, h;
		do
		{	if (st<0)
			{	st += bb*((x<<1)+0x03);
				tt += (bb<<1)*(x+1);
				x++;
			}
			else if (tt<0)
			{	st += bb*((x<<1)+0x03) - (aa<<1)*(y-1);
				tt += (bb<<1)*(x+1) - aa*((y<<1)-0x03);
				x++;
				y--;
				pxl = cx-x+1;
				w = ((x-1)<<1)+wod;
				h = oy-y;
				this.mkDiv(pxl, cy-oy, w, h);
				this.mkDiv(pxl, cy+oy-h+hod, w, h);
				ox = x;
				oy = y;
			}
			else
			{	st -= (aa<<1)*(y-1);
				tt -= aa*((y<<1)-0x03);
				y--;
			}
		}
		while (y>0);
		this.mkDiv(cx-a, cy-oy, width+1, (oy<<1)+hod);
		return;
	}
	var s = this.stroke || 1;
	if (s-1)
	{	width += s-1;
		height += s-1;
		var a = width>>1, b = height>>1,
		wod = width&1, hod = (height&1)+1,
		cx = left+a, cy = top+b,
		x = 0, y = b,
		aa = (a*a)<<1, bb = (b*b)<<1,
		st = (aa>>1)*(1-(b<<1)) + bb,
		tt = (bb>>1) - aa*((b<<1)-1);
		if (s-0x04 < 0 && (!(s-0x02) || width-0x33 > 0 && height-0x33 > 0))
		{	var ox = 0, oy = b,
			w, h,
			pxl, pxr, pxt, pxb, pxw;
			do
			{	if (st<0)
				{	st += bb*((x<<1)+0x03);
					tt += (bb<<1)*(x+1);
					x++;
				}
				else if (tt<0)
				{	st += bb*((x<<1)+0x03) - (aa<<1)*(y-1);
					tt += (bb<<1)*(x+1) - aa*((y<<1)-0x03);
					x++;
					y--;
					w = x-ox;
					h = oy-y;
					if (w-1)
					{	pxw = w+1+(s&1);
						h = s;
					}
					else if (h-1)
					{	pxw = s;
						h += 1+(s&1);
					}
					else pxw = h = s;
					this.mkOvQds(cx, cy, -x+1, ox-pxw+w+wod, -oy, -h+oy+hod, pxw, h);
					ox = x;
					oy = y;
				}
				else
				{     st -= (aa<<1)*(y-1);
					tt -= aa*((y<<1)-0x03);
					y--;
				}
			}
			while (y>0);
			this.mkDiv(cx-a, cy-oy, s, (oy<<1)+hod);
			this.mkDiv(cx+a+wod-s+1, cy-oy, s, (oy<<1)+hod);
		}
		else
		{	var _a = (width-((s-1)<<1))>>1,
			_b = (height-((s-1)<<1))>>1,
			_x = 0, _y = _b,
			_aa = (_a*_a)<<1, _bb = (_b*_b)<<1,
			_st = (_aa>>1)*(1-(_b<<1)) + _bb,
			_tt = (_bb>>1) - _aa*((_b<<1)-1),
			pxl = new Array(),
			pxt = new Array(),
			_pxb = new Array();
			pxl[0] = 0;
			pxt[0] = b;
			_pxb[0] = _b-1;
			do
			{	if (st<0)
				{     st += bb*((x<<1)+0x03);
					tt += (bb<<1)*(x+1);
					x++;
					pxl[pxl.length] = x;
					pxt[pxt.length] = y;
				}
				else if (tt<0)
				{	st += bb*((x<<1)+0x03) - (aa<<1)*(y-1);
					tt += (bb<<1)*(x+1) - aa*((y<<1)-0x03);
					x++;
					y--;
					pxl[pxl.length] = x;
					pxt[pxt.length] = y;
				}
				else
				{	st -= (aa<<1)*(y-1);
					tt -= aa*((y<<1)-0x03);
					y--;
				}
				if (_y>0)
				{	if (_st<0)
					{	_st += _bb*((_x<<1)+0x03);
						_tt += (_bb<<1)*(_x+1);
						_x++;
						_pxb[_pxb.length] = _y-1;
					}
					else if (_tt<0)
					{	_st += _bb*((_x<<1)+0x03) - (_aa<<1)*(_y-1);
						_tt += (_bb<<1)*(_x+1) - _aa*((_y<<1)-0x03);
						_x++;
						_y--;
						_pxb[_pxb.length] = _y-1;
					}
					else
					{	_st -= (_aa<<1)*(_y-1);
						_tt -= _aa*((_y<<1)-0x03);
						_y--;
						_pxb[_pxb.length-1]--;
					}
				}
			}
			while (y>0);
			var ox = 0, oy = b,
			_oy = _pxb[0],
			l = pxl.length,
			w, h;
			for (var i = 0; i < l; i++)
			{	if (typeof _pxb[i] != "undefined")
				{     if (_pxb[i] < _oy || pxt[i] < oy)
					{	x = pxl[i];
						this.mkOvQds(cx, cy, -x+1, ox+wod, -oy, _oy+hod, x-ox, oy-_oy);
						ox = x;
						oy = pxt[i];
						_oy = _pxb[i];
					}
				}
				else
				{	x = pxl[i];
					this.mkDiv(cx-x+1, cy-oy, 1, (oy<<1)+hod);
					this.mkDiv(cx+ox+wod, cy-oy, 1, (oy<<1)+hod);
					ox = x;
					oy = pxt[i];
				}
			}
			this.mkDiv(cx-a, cy-oy, 1, (oy<<1)+hod);
			this.mkDiv(cx+ox+wod, cy-oy, 1, (oy<<1)+hod);
		}
	}
	else
	{	var a = width>>1, b = height>>1,
		wod = width&1, hod = (height&1)+1,
		cx = left+a, cy = top+b,
		x = 0, y = b,
		ox = 0, oy = b,
		aa = (a*a)<<1, bb = (b*b)<<1,
		st = (aa>>1)*(1-(b<<1)) + bb,
		tt = (bb>>1) - aa*((b<<1)-1),
		w, h;
		do
		{	if (st<0)
			{	st += bb*((x<<1)+0x03);
				tt += (bb<<1)*(x+1);
				x++;
			}
			else if (tt<0)
			{	st += bb*((x<<1)+0x03) - (aa<<1)*(y-1);
				tt += (bb<<1)*(x+1) - aa*((y<<1)-0x03);
				x++;
				y--;
				w = x-ox;
				h = oy-y;
				if (w&0x02 && h&0x02)
				{	this.mkOvQds(cx, cy, -x+1, ox+wod, -oy, oy-h+1+hod, w, 1);
					this.mkOvQds(cx, cy, -x+1, x-1+wod, -y-1, y+hod, 1, 1);
				}
				else this.mkOvQds(cx, cy, -x+1, ox+wod, -oy, oy-h+hod, w, h);
				ox = x;
				oy = y;
			}
			else
			{	st -= (aa<<1)*(y-1);
				tt -= aa*((y<<1)-0x03);
				y--;
			}
		}
		while (y>0);
		this.mkDiv(cx-a, cy-oy, a-ox+1, (oy<<1)+hod);
		this.mkDiv(cx+ox+wod, cy-oy, a-ox+1, (oy<<1)+hod);
	}
}
function jsGraphicsFt()
{	this.PLAIN = '';
	this.BOLD = 'font-weight:bold;';
	this.ITALIC = 'font-style:italic;';
	this.ITALIC_BOLD = this.ITALIC + this.BOLD;
	this.BOLD_ITALIC = this.ITALIC_BOLD;
}
var Font = new jsGraphicsFt();
function jsGraphics(id)
{	this.setStroke = new Function('arg', 'this.stroke = arg;');
	this.setColor = new Function('arg', 'this.color = arg;');
	this.setFont = function(fam, sz, sty)
	{     this.ftFam = fam;
		this.ftSz = sz;
		if (sty) this.ftSty = sty;
	}
	this.drawLine = function(x1, y1, x2, y2)
	{	this.mkLin(x1, y1, x2, y2);
	}
	this.drawPolyline = function(x, y, s)
	{	var z = x.length-1; while (z >= 0)
			this.mkLin(x[z], y[z], x[--z], y[z]);
	}
	this.drawPolyLine = this.drawPolyline;
	this.drawRect = function(x, y, w, h)
	{	var s = this.stroke || 1;
		this.mkDiv(x, y, w, s);
		this.mkDiv(x+w, y, s, h);
		this.mkDiv(x, y+h, w+s, s);
		this.mkDiv(x, y, s, h);
	}
	this.fillRect = function(x, y, w, h)
	{	this.mkDiv(x, y, w, h);
	}
	this.drawPolygon = function(x, y)
	{	this.drawPolyline(x, y);
		this.mkLin(x[x.length-1], y[x.length-1], x[0], y[0]);
	}
	this.drawEllipse = function(x, y, w, h)
	{	this.mkOv(x, y, w, h, false);
	}
      this.drawOval = this.drawEllipse;
	this.fillEllipse = function(x, y, w, h)
	{	this.mkOv(x, y, w-1, h-1, true)
	}
	this.fillOval = this.fillEllipse;
	this.drawString = mkLbl;
	this.clear = function()
	{	this.htm = "";
		if (this.cnv) this.cnv.innerHTML = this.defhtm;
	}
	this.setPrintable = function(arg)
	{	if (!jg_n4) this.mkDiv = arg? mkPrintDiv : mkDiv;
	}
	this.mkDiv = jg_n4? mkLyr : mkDiv;
	this.mkLin = mkLin;
	this.mkOv = mkOv;
	this.mkOvQds = function(cx, cy, xl, xr, yt, yb, w, h)
	{	this.mkDiv(xr+cx, yt+cy, w, h);
		this.mkDiv(xr+cx, yb+cy, w, h);
		this.mkDiv(xl+cx, yb+cy, w, h);
		this.mkDiv(xl+cx, yt+cy, w, h);
	}
	this.stroke = 0;
	this.color = '#000000';
	this.ftFam = 'verdana,geneva,helvetica,sans-serif';
	this.ftSz = String.fromCharCode(0x31, 0x32, 0x70, 0x78);
	this.ftSty = Font.PLAIN;
	this.htm = '';
	if (id == document) this.paint = pntDoc;
	else
	{	this.cnv = document.all? (document.all[id] || null)
			: document.getElementById? (document.getElementById(id) || null)
			: null;
		this.defhtm = (this.cnv && this.cnv.innerHTML)? this.cnv.innerHTML : '';
		if (!(jg_ie || jg_dom || jg_ihtm)) chkDHTM(this.cnv);
		this.paint = jg_dom? pntCnvDom : jg_ie? pntCnvIe : jg_ihtm? pntCnvIhtm : pntCnv;
	}
}
