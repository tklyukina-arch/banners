(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.ssMetadata = [];


(lib.AnMovieClip = function(){
	this.actionFrames = [];
	this.ignorePause = false;
	this.gotoAndPlay = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndPlay.call(this,positionOrLabel);
	}
	this.play = function(){
		cjs.MovieClip.prototype.play.call(this);
	}
	this.gotoAndStop = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndStop.call(this,positionOrLabel);
	}
	this.stop = function(){
		cjs.MovieClip.prototype.stop.call(this);
	}
}).prototype = p = new cjs.MovieClip();
// symbols:



(lib.ygg_photo1 = function() {
	this.initialize(img.ygg_photo1);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,686,280);// helper functions:

function mc_symbol_clone() {
	var clone = this._cloneProps(new this.constructor(this.mode, this.startPosition, this.loop, this.reversed));
	clone.gotoAndStop(this.currentFrame);
	clone.paused = this.paused;
	clone.framerate = this.framerate;
	return clone;
}

function getMCSymbolPrototype(symbol, nominalBounds, frameBounds) {
	var prototype = cjs.extend(symbol, cjs.MovieClip);
	prototype.clone = mc_symbol_clone;
	prototype.nominalBounds = nominalBounds;
	prototype.frameBounds = frameBounds;
	return prototype;
	}

// TASK 25 QUICK v0.3 — native CreateJS text objects using the supplied local Myriad Pro fonts.
// Font loading is completed in index.html before the stage is instantiated.
function task25AddTextObject(mc, content, weight, size, color, x, y, lineHeight) {
	var fontStyle = weight === 700 ? "bold " : "normal ";
	var textObject = new cjs.Text(content, fontStyle + size + "px \"Myriad Pro\"", color);
	textObject.textAlign = "left";
	textObject.textBaseline = "top";
	textObject.lineHeight = lineHeight || size;
	textObject.setTransform(x, y);
	mc.addChild(textObject);
	mc.timeline.addTween(cjs.Tween.get(textObject).wait(1));
	return textObject;
}

(lib.Symbol78888_3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	this.text_line_2 = task25AddTextObject(this, "И ПЕРВАЯ ЛИНИЯ У РЕКИ", 700, 35, "#000000", 2, -17.5, 35);
	this._renderFirstFrame();
}).prototype = getMCSymbolPrototype(lib.Symbol78888_3, new cjs.Rectangle(0,-17.5,400.95,35), null);

(lib.Symbol77772_3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	this.text_line_2 = task25AddTextObject(this, "ПОВЫШЕННОГО КОМФОРТА", 700, 35, "#000000", 2, -17.5, 35);
	this._renderFirstFrame();
}).prototype = getMCSymbolPrototype(lib.Symbol77772_3, new cjs.Rectangle(0,-17.5,464.06,35), null);

(lib.Symbol777771_3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	this.text_line_1 = task25AddTextObject(this, "ПЛАНИРОВКИ", 700, 38, "#BD9A5E", 2, -24, 38);
	this._renderFirstFrame();
}).prototype = getMCSymbolPrototype(lib.Symbol777771_3, new cjs.Rectangle(0,-24,249.05,38), null);

(lib.Symbol77888_3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	this.text_line_1 = task25AddTextObject(this, "ПРИВАТНОСТЬ", 700, 38, "#BD9A5E", 2, -24, 38);
	this._renderFirstFrame();
}).prototype = getMCSymbolPrototype(lib.Symbol77888_3, new cjs.Rectangle(0,-24,277.75,38), null);

(lib.Symbol2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	this.text_line_2 = task25AddTextObject(this, "КВАРТАЛ «КАНАДА»", 700, 35, "#000000", 2, -17.5, 35);
	this._renderFirstFrame();
}).prototype = getMCSymbolPrototype(lib.Symbol2, new cjs.Rectangle(0,-17.5,328.20,35), null);

(lib.Symbol1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	this.text_line_1 = task25AddTextObject(this, "НОВЫЙ КАМЕРНЫЙ", 700, 48, "#BD9A5E", 2, -24, 48);
	this._renderFirstFrame();
}).prototype = getMCSymbolPrototype(lib.Symbol1, new cjs.Rectangle(0,-24,441.94,48), null);

(lib.photo = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_3
	this.instance = new lib.ygg_photo1();
	this.instance.setTransform(-343,-140);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.photo, new cjs.Rectangle(-343,-140,686,280), null);


(lib.logo2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#E08330").s().p("AhehUIC9BUIi9BVg");
	this.shape.setTransform(28.65,-0.125);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AkmltIBnAuIAADNIA9ixIBhAqIA4FrIAyk6IDeBjIAAAuIiBg6IgFAiICGA9IAAB3IivBPIAQhlIBXgoIhngtIggDIIh0A0IhIlxIgjBlIBoEOIhYAoIhIjEIAADjIhnAvg");
	this.shape_1.setTransform(-14.025,-0.05);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#1D1D1C").s().p("AnfmsIO/GsIu/GtgAmyFtIBnguIAAjjIBIDDIBYgoIhokOIAjhkIBIFxIB1g1IAgjHIBmAtIhWAnIgQBlICuhPIAAh3IiGg8IAFgiICBA5IAAguIjdhjIgyE6Ig5lqIhhgrIg9CyIAAjNIhngvgADABTIC+hUIi+hUg");
	this.shape_2.setTransform(-0.025,0.025);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.logo2, new cjs.Rectangle(-48,-42.9,96,85.9), null);


(lib.logo1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#1D1D1C").s().p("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");
	this.shape.setTransform(-0.025,-0.025);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#B39866").s().p("ApyHNQgzgpgLhCIgBgGIg7AAIAACNIhMAAIAAldIBMAAIAACLIA+AAIACgGQARg6AwglQAxglA9AAQBLAAA1A1QA1A1AABMQAABKg1A1Qg1A2hLAAQhCAAgzgrgAo8EEQgZAZAAAmQAAAkAZAaQAbAaAkAAQAkAAAagaQAZgaAAgkQAAgmgZgZQgagagkAAQgkAAgbAagAkaHuIAAjyICPAAIAABEIhJAAIAACugACfA5IAAizIDRi8ID2C8IAACzgAKlieQAVgLAOgNIAxAtQgaAZghAPgALrjnQAIgUADgVIBDADQgDAlgQAhgAIGjYIADAAIgBAEgALglyIA0gpQAVAeAKAjIhCAOQgGgVgLgRgAGjmAQAQgfAagaIAtAxQgOAPgLAUgAKPmvIAQhBQAhAKAfAUIgqA1QgRgMgVgGgAINnlQAfgPAkgDIAEBCQgWAEgTAIg");
	this.shape_1.setTransform(-6.275,-7.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.logo1, new cjs.Rectangle(-90,-61.5,180,123), null);


(lib.info = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	this.legal_text = task25AddTextObject(
		this,
		"Реклама. Рекламодатель и застройщик\nООО «СЗ «КВС-Московский», ИНН 7802683107.\nПроектная декларация на сайте наш.дом.рф",
		400,
		13,
		"#000000",
		2,
		-21.5,
		13
	);
	this._renderFirstFrame();
}).prototype = getMCSymbolPrototype(lib.info, new cjs.Rectangle(0,-21.5,264.4,43), null);


(lib.guider = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(51,255,0,0.098)").s().p("AolImIAAxLIRLAAIAARLg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.guider, new cjs.Rectangle(-55,-55,110,110), null);


(lib.guidel = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(51,255,0,0.098)").s().p("AolImIAAxLIRLAAIAARLg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.guidel, new cjs.Rectangle(-55,-55,110,110), null);


(lib.bn = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AyvfQMAAAg+fMAlfAAAMAAAA+fg");
	this.shape.setTransform(120,200);
	this.shape._off = true;

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(3).to({_off:false},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,240,400);


(lib.rightcontainer = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// border_right
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#E8E9EC").ss(2,2,0,3).p("AAA1pMAAAArT");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// right_container
	this.guide_background_mc = new lib.guider();
	this.guide_background_mc.name = "guide_background_mc";
	this.guide_background_mc.setTransform(-55,0);

	this.timeline.addTween(cjs.Tween.get(this.guide_background_mc).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.rightcontainer, new cjs.Rectangle(-110,-139.6,111,279.2), null);


(lib.leftcontainer = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// border_left
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#E8E9EC").ss(2,2,0,3).p("AAAXNMAAAguZ");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// left_container
	this.guide_background_mc = new lib.guidel();
	this.guide_background_mc.name = "guide_background_mc";
	this.guide_background_mc.setTransform(55,0);

	this.timeline.addTween(cjs.Tween.get(this.guide_background_mc).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.leftcontainer, new cjs.Rectangle(-1,-149.5,111,299), null);


(lib.centercontainer = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// border
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#E8E9EC").ss(2,2,0,3).p("EGGoAPjMsNPAAAEmGngPiMMNPAAA");
	this.shape.setTransform(0,-0.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(435));

	// info
	this.instance = new lib.info();
	this.instance.setTransform(-239,66.75,1,1,0,0,0,132.2,0);
	this.instance.alpha = 0;
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(34).to({_off:false},0).to({alpha:0.5},42,cjs.Ease.get(1)).wait(298).to({alpha:0},25).to({_off:true},1).wait(35));

	// photo
	this.instance_1 = new lib.photo();
	this.instance_1.setTransform(354.5,0,0.7143,0.7143);
	this.instance_1.alpha = 0;
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(41).to({_off:false},0).to({alpha:1},25,cjs.Ease.get(1)).wait(343).to({alpha:0},25,cjs.Ease.get(1)).wait(1));

	// logo2
	this.instance_2 = new lib.logo2();
	this.instance_2.setTransform(39.1,59.2,0.9,0.9,0,0,0,0.2,0.4);
	this.instance_2.alpha = 0;
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(34).to({_off:false},0).to({regX:0.1,regY:0.2,scaleX:0.6299,scaleY:0.6299,x:54.1,alpha:1},19,cjs.Ease.get(1)).wait(353).to({regX:0.2,regY:0.4,scaleX:0.4,scaleY:0.4,x:79.1,alpha:0},20,cjs.Ease.get(-1)).wait(9));

	// Layer_1_3
	this.instance_3 = new lib.Symbol78888_3();
	this.instance_3.setTransform(-252.5,0.65,1,1,0,0,0,170.2,0);
	this.instance_3.alpha = 0;
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(284).to({_off:false},0).to({x:-202.5,alpha:1},39,cjs.Ease.cubicOut).wait(63).to({x:-172.5,alpha:0},35,cjs.Ease.cubicIn).to({_off:true},1).wait(13));

	// Layer_1_33
	this.instance_4 = new lib.Symbol77888_3();
	this.instance_4.setTransform(-301.95,-36,1,1,0,0,0,120,0);
	this.instance_4.alpha = 0;
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(277).to({_off:false},0).to({x:-251.95,alpha:1},39,cjs.Ease.cubicOut).wait(67).to({x:-221.95,alpha:0},35,cjs.Ease.cubicIn).to({_off:true},1).wait(16));

	// Layer_1_2
	this.instance_5 = new lib.Symbol77772_3();
	this.instance_5.setTransform(-252.5,0.65,1,1,0,0,0,170.2,0);
	this.instance_5.alpha = 0;
	this.instance_5._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(154).to({_off:false},0).to({x:-202.5,alpha:1},39,cjs.Ease.cubicOut).wait(58).to({x:-172.5,alpha:0},31,cjs.Ease.cubicIn).to({_off:true},1).wait(152));

	// Layer_1_1
	this.instance_6 = new lib.Symbol777771_3();
	this.instance_6.setTransform(-301.45,-36,1,1,0,0,0,120,0);
	this.instance_6.alpha = 0;
	this.instance_6._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(147).to({_off:false},0).to({x:-251.45,alpha:1},39,cjs.Ease.cubicOut).wait(62).to({x:-221.45,alpha:0},31,cjs.Ease.cubicIn).to({_off:true},1).wait(155));

	// Layer_1_2
	this.instance_7 = new lib.Symbol2();
	this.instance_7.setTransform(-252.5,0.65,1,1,0,0,0,170.2,0);
	this.instance_7.alpha = 0;
	this.instance_7._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(25).to({_off:false},0).to({x:-202.5,alpha:1},39,cjs.Ease.cubicOut).wait(57).to({x:-172.5,alpha:0},31,cjs.Ease.cubicIn).to({_off:true},1).wait(282));

	// Layer_1_1
	this.instance_8 = new lib.Symbol1();
	this.instance_8.setTransform(-303.95,-43,1,1,0,0,0,120,0);
	this.instance_8.alpha = 0;
	this.instance_8._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(18).to({_off:false},0).to({x:-253.95,alpha:1},39,cjs.Ease.cubicOut).wait(61).to({x:-223.95,alpha:0},31,cjs.Ease.cubicIn).to({_off:true},1).wait(285));

	// logo1
	this.instance_9 = new lib.logo1();
	this.instance_9.setTransform(-510.2,-2.45,0.3,0.3,0,0,0,-0.1,-0.1);
	this.instance_9.alpha = 0;

	this.timeline.addTween(cjs.Tween.get(this.instance_9).to({regX:0,regY:0,scaleX:1,scaleY:1,x:-510.15,y:-2.4,alpha:1},29,cjs.Ease.backOut).wait(365).to({regX:-0.1,scaleX:0.5,scaleY:0.5,x:-510.2,y:-2.45,alpha:0},26,cjs.Ease.backIn).wait(15));

	// bg
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("EmGnAPoIAA/PMMNPAAAIAAfPg");

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(435));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-2501,-252.6,5002,1034);


// stage content:
(lib._100prx200_cian_desktop = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	this.actionFrames = [0];
	this.isSingleFrame = false;
	// timeline functions:
	this.frame_0 = function() {
		if(this.isSingleFrame) {
			return;
		}
		if(this.totalFrames == 1) {
			this.isSingleFrame = true;
		}
		this.stop();
		
		// код для баннера-растяжки (с учетом window.devicePixelRatio)
		var _this = this;
		var canvasWidth = canvas.width;  
		var canvasHeight = 200; 
		
		
		window.addEventListener('resize', resize, false);
			function resize() {
				canvas.width = window.innerWidth * window.devicePixelRatio;
				canvas.height = canvasHeight * window.devicePixelRatio;
				
				canvas.style.width =  window.innerWidth +"px";	
				
				stage.scaleX = stage.scaleY = window.devicePixelRatio; 	
			
				
				_this.scale_left_mc.x = 0;
				_this.scale_center_mc.x = Math.round(window.innerWidth / 2);
				_this.scale_right_mc.x = window.innerWidth;
		
				
			}
			
		resize();
		
		this.scale_left_mc.guide_background_mc.visible = false;	
		this.scale_right_mc.guide_background_mc.visible = false;
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// button
	this.btnMain = new lib.bn();
	this.btnMain.name = "btnMain";
	this.btnMain.setTransform(2250,100,20.8332,0.5,0,0,0,108,200);
	new cjs.ButtonHelper(this.btnMain, 0, 1, 2, false, new lib.bn(), 3);

	this.timeline.addTween(cjs.Tween.get(this.btnMain).wait(1));

	// right
	this.scale_right_mc = new lib.rightcontainer();
	this.scale_right_mc.name = "scale_right_mc";
	this.scale_right_mc.setTransform(1200,100);

	this.timeline.addTween(cjs.Tween.get(this.scale_right_mc).wait(1));

	// left
	this.scale_left_mc = new lib.leftcontainer();
	this.scale_left_mc.name = "scale_left_mc";
	this.scale_left_mc.setTransform(0,100);

	this.timeline.addTween(cjs.Tween.get(this.scale_left_mc).wait(1));

	// center
	this.scale_center_mc = new lib.centercontainer();
	this.scale_center_mc.name = "scale_center_mc";
	this.scale_center_mc.setTransform(600,100);

	this.timeline.addTween(cjs.Tween.get(this.scale_center_mc).wait(1));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(-1301.3,50.2,6301.3,199.60000000000002);
// library properties:
lib.properties = {
	id: '2D19E59416AC4633895BFFCE1D87CDF9',
	width: 1200,
	height: 200,
	fps: 30,
	color: "#FFFFFF",
	opacity: 1.00,
	manifest: [
		{src:"images/ygg_photo1.jpg", id:"ygg_photo1"}
	],
	preloads: []
};



// bootstrap callback support:

(lib.Stage = function(canvas) {
	createjs.Stage.call(this, canvas);
}).prototype = p = new createjs.Stage();

p.setAutoPlay = function(autoPlay) {
	this.tickEnabled = autoPlay;
}
p.play = function() { this.tickEnabled = true; this.getChildAt(0).gotoAndPlay(this.getTimelinePosition()) }
p.stop = function(ms) { if(ms) this.seek(ms); this.tickEnabled = false; }
p.seek = function(ms) { this.tickEnabled = true; this.getChildAt(0).gotoAndStop(lib.properties.fps * ms / 1000); }
p.getDuration = function() { return this.getChildAt(0).totalFrames / lib.properties.fps * 1000; }

p.getTimelinePosition = function() { return this.getChildAt(0).currentFrame / lib.properties.fps * 1000; }

an.bootcompsLoaded = an.bootcompsLoaded || [];
if(!an.bootstrapListeners) {
	an.bootstrapListeners=[];
}

an.bootstrapCallback=function(fnCallback) {
	an.bootstrapListeners.push(fnCallback);
	if(an.bootcompsLoaded.length > 0) {
		for(var i=0; i<an.bootcompsLoaded.length; ++i) {
			fnCallback(an.bootcompsLoaded[i]);
		}
	}
};

an.compositions = an.compositions || {};
an.compositions['2D19E59416AC4633895BFFCE1D87CDF9'] = {
	getStage: function() { return exportRoot.stage; },
	getLibrary: function() { return lib; },
	getSpriteSheet: function() { return ss; },
	getImages: function() { return img; }
};

an.compositionLoaded = function(id) {
	an.bootcompsLoaded.push(id);
	for(var j=0; j<an.bootstrapListeners.length; j++) {
		an.bootstrapListeners[j](id);
	}
}

an.getComposition = function(id) {
	return an.compositions[id];
}


an.makeResponsive = function(isResp, respDim, isScale, scaleType, domContainers) {		
	var lastW, lastH, lastS=1;		
	window.addEventListener('resize', resizeCanvas);		
	resizeCanvas();		
	function resizeCanvas() {			
		var w = lib.properties.width, h = lib.properties.height;			
		var iw = window.innerWidth, ih=window.innerHeight;			
		var pRatio = window.devicePixelRatio || 1, xRatio=iw/w, yRatio=ih/h, sRatio=1;			
		if(isResp) {                
			if((respDim=='width'&&lastW==iw) || (respDim=='height'&&lastH==ih)) {                    
				sRatio = lastS;                
			}				
			else if(!isScale) {					
				if(iw<w || ih<h)						
					sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==1) {					
				sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==2) {					
				sRatio = Math.max(xRatio, yRatio);				
			}			
		}
		domContainers[0].width = w * pRatio * sRatio;			
		domContainers[0].height = h * pRatio * sRatio;
		domContainers.forEach(function(container) {				
			container.style.width = w * sRatio + 'px';				
			container.style.height = h * sRatio + 'px';			
		});
		stage.scaleX = pRatio*sRatio;			
		stage.scaleY = pRatio*sRatio;
		lastW = iw; lastH = ih; lastS = sRatio;            
		stage.tickOnUpdate = false;            
		stage.update();            
		stage.tickOnUpdate = true;		
	}
}
an.handleSoundStreamOnTick = function(event) {
	if(!event.paused){
		var stageChild = stage.getChildAt(0);
		if(!stageChild.paused || stageChild.ignorePause){
			stageChild.syncStreamSounds();
		}
	}
}
an.handleFilterCache = function(event) {
	if(!event.paused){
		var target = event.target;
		if(target){
			if(target.filterCacheList){
				for(var index = 0; index < target.filterCacheList.length ; index++){
					var cacheInst = target.filterCacheList[index];
					if((cacheInst.startFrame <= target.currentFrame) && (target.currentFrame <= cacheInst.endFrame)){
						cacheInst.instance.cache(cacheInst.x, cacheInst.y, cacheInst.w, cacheInst.h);
					}
				}
			}
		}
	}
}


})(createjs = createjs||{}, AdobeAn = AdobeAn||{});
var createjs, AdobeAn;
// TASK 25: one banner activation click on the external .click-area only.
window.addEventListener("load", function () {
  var clickArea = document.getElementById("click-area");
  if (clickArea) {
    clickArea.addEventListener("click", function (e) {
      if (e.button === 0 && typeof window.callClick === "function") { window.callClick(); }
    });
  }
});
