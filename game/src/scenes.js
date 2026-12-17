window.SCENES=[
   {
    id:"prehistoric",name:"PREHISTORIC WING",sub:"The skeleton got an upgrade",diffs:[
       {
        id:"trex",x:509,y:500,r:95,label:"Bone T-rex became a cyber T-rex"
      },
       {
        id:"thief",x:161,y:796,r:75,label:"The thief stopped running and hid"
      },
       {
        id:"egg",x:839,y:861,r:70,label:"The golden egg turned to stone"
      },
       {
        id:"laser",x:509,y:756,r:80,label:"The security laser switched off"
      },
       {
        id:"plant",x:857,y:556,r:70,label:"The fern became a cactus"
      },
       {
        id:"sign",x:196,y:96,r:75,label:"The sign now says ROBOTS"
      },
       {
        id:"spot",x:813,y:176,r:80,label:"The spotlight switched off"
      }
    ],paint:function(ctx,w,h,variant,t) {
      var A=window.Art;
      var wall=ctx.createLinearGradient(0,0,0,420);
      wall.addColorStop(0,"#f6d78e");
      wall.addColorStop(1,"#d79b4d");
      ctx.fillStyle=wall;
      ctx.fillRect(0,0,w,420);
      ctx.fillStyle="#b97536";
      ctx.fillRect(0,420,w,120);
      ctx.fillStyle="rgba(255,244,204,.16)";
      ctx.fillRect(18,18,524,382);
      A.rr(ctx,14,14,532,390,12,"#e8bb69","#9a642e");
      A.rr(ctx,24,24,512,370,8,"rgba(255,232,174,.22)","#f5d894");
      for(var x=48;x<560;x+=92) {
        A.line(ctx,x,32,x,385,2,"rgba(126,78,35,.12)");
      }
      A.rr(ctx,0,395,560,12,2,"#a76631","#784523");
      A.rr(ctx,0,407,560,8,2,"#e2ad5c","#9a5c2c");
      for(var i=0;i<7;i++) {
        var fx=35+i*82;
        A.line(ctx,fx,420,fx-45,540,1,"rgba(85,44,22,.24)");
      }
      for(var j=0;j<4;j++) {
        A.line(ctx,0,445+j*30,560,445+j*30,1,"rgba(85,44,22,.16)");
      }
      A.rr(ctx,38,78,145,112,5,"#b77a3d","#875129");
      A.rr(ctx,45,85,131,98,3,"#f1d08a","#f9e3ad");
      A.text(ctx,"PREHISTORY",110,76,11,"#875129","center","bold");
      A.sign(ctx,110,52,150,variant?"ROBOTS":"FOSSILS","#754522","#fff1c8");
      A.spot(ctx,455,28,150,variant===0);
      A.rr(ctx,452,405,56,16,4,"#95612f","#6e4323");
      A.rr(ctx,458,397,44,12,3,"#c18a48","#85542b");
      A.plant(ctx,480,360,130,variant?"cactus":"fern");
      ctx.save();
      ctx.shadowColor="rgba(55,30,13,.35)";
      ctx.shadowBlur=14;
      ctx.shadowOffsetY=7;
      A.rr(ctx,126,416,318,24,6,"#9d6735","#704522");
      ctx.restore();
      A.rr(ctx,143,396,284,30,5,"#d7a65d","#84532b");
      A.rr(ctx,158,386,254,12,4,"#f0c77b","#a46c35");
      A.trex(ctx,285,430,330,variant?"cyber":"bone");
      A.rr(ctx,129,350,22,22,3,"#54473a","#302a25");
      A.rr(ctx,419,445,22,22,3,"#54473a","#302a25");
      A.laser(ctx,140,360,430,455,variant===0);
      ctx.save();
      ctx.shadowColor="rgba(49,27,13,.4)";
      ctx.shadowBlur=8;
      A.rr(ctx,28,492,120,18,5,"#88552e","#5c3920");
      ctx.restore();
      A.thief(ctx,90,505,170,variant?"hide":"run");
      A.rr(ctx,414,478,116,22,8,"#a96f3c","#704523");
      A.rr(ctx,424,468,96,13,6,"#d9aa67","#96602e");
      A.egg(ctx,470,465,95,variant?"stone":"gold");
      A.rr(ctx,425,20,60,15,7,"#68513c","#392d22");
      A.circle(ctx,455,28,12,"#efcc7e","#805c32");
      A.rr(ctx,447,23,16,6,3,"#fff0c1","#bd8b45");
    }
  },
   {
    id:"egyptian",name:"EGYPTIAN VAULT",sub:"Something opened the tomb",diffs:[
       {
        id:"sarcophagus",x:339,y:759,r:85,label:"The sarcophagus lid opened"
      },
       {
        id:"pyramid",x:830,y:324,r:75,label:"The pyramid view became a city"
      },
       {
        id:"scarab",x:170,y:259,r:70,label:"The scarab became a drone"
      },
       {
        id:"glyphs",x:536,y:194,r:75,label:"Hieroglyphs became binary code"
      },
       {
        id:"statue",x:768,y:731,r:85,label:"The marble statue turned to gold"
      },
       {
        id:"egg",x:571,y:898,r:65,label:"The stone egg cracked open"
      },
       {
        id:"torch",x:125,y:593,r:70,label:"The torch became a light bulb"
      }
    ],paint:function(ctx,w,h,variant,t) {
      var A=window.Art;
      var g=ctx.createLinearGradient(0,0,0,h);
      g.addColorStop(0,"#123d3b");
      g.addColorStop(.7,"#1b5148");
      g.addColorStop(1,"#80613e");
      ctx.fillStyle=g;
      ctx.fillRect(0,0,w,h);
      ctx.fillStyle="#174541";
      ctx.fillRect(0,0,w,385);
      ctx.fillStyle="rgba(5,20,20,.25)";
      ctx.fillRect(0,0,w,385);
      ctx.fillStyle="#c6a45e";
      ctx.fillRect(0,18,w,5);
      ctx.fillRect(0,367,w,8);
      ctx.fillStyle="#e1c47b";
      ctx.fillRect(0,27,w,2);
      ctx.fillStyle="#b18b49";
      ctx.fillRect(17,30,8,325);
      ctx.fillRect(535,30,8,325);
      ctx.fillStyle="#275b52";
      ctx.fillRect(29,38,8,315);
      ctx.fillRect(523,38,8,315);
      for(var i=0;i<5;i++) {
        var x=48+i*116;
        ctx.fillStyle="rgba(4,20,19,.18)";
        ctx.fillRect(x+5,45,2,300);
        ctx.fillStyle="#276057";
        ctx.fillRect(x,45,3,300);
        ctx.fillStyle="#b38e4d";
        ctx.fillRect(x-4,45,11,5);
        ctx.fillRect(x-4,340,11,5)
      }
      ctx.fillStyle="#b9945d";
      ctx.fillRect(0,375,w,165);
      var fg=ctx.createLinearGradient(0,375,0,540);
      fg.addColorStop(0,"#c9ad76");
      fg.addColorStop(1,"#927447");
      ctx.fillStyle=fg;
      ctx.fillRect(0,375,w,165);
      ctx.fillStyle="rgba(91,63,34,.24)";
      ctx.fillRect(0,375,w,4);
      for(var j=0;j<7;j++) {
        var yy=392+j*25;
        A.line(ctx,0,yy,560,yy+(yy-375)*.08,1,"#d7bc87");
        A.line(ctx,280,375,45+j*78,540,1,"rgba(111,82,47,.35)")
      }
      ctx.fillStyle="#b28b4b";
      ctx.fillRect(0,355,w,5);
      ctx.fillStyle="#e2c47a";
      ctx.fillRect(0,361,w,2);
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(395,250);
      ctx.lineTo(395,145);
      ctx.quadraticCurveTo(395,95,465,95);
      ctx.quadraticCurveTo(535,95,535,145);
      ctx.lineTo(535,250);
      ctx.closePath();
      ctx.clip();
      var sky=ctx.createLinearGradient(0,95,0,260);
      sky.addColorStop(0,"#245c63");
      sky.addColorStop(1,"#d2a760");
      ctx.fillStyle=sky;
      ctx.fillRect(390,90,155,170);
      if(variant===0) {
        A.circle(ctx,427,135,13,"#f2d27e","#f8e6a9");
        ctx.fillStyle="#c9a259";
        ctx.fillRect(395,229,140,26);
        A.pyramid(ctx,465,240,90);
      } else {
        A.circle(ctx,507,126,11,"#e9e9c2","#fff4c0");
        ctx.fillStyle="#b9a36c";
        ctx.fillRect(395,230,140,26);
        A.rr(ctx,400,183,25,48,2,"#283e46","#bda568");
        A.rr(ctx,427,164,30,67,2,"#30464b","#c5a45e");
        A.rr(ctx,461,190,23,41,2,"#263d43","#bda568");
        A.rr(ctx,488,151,35,80,2,"#30454a","#c5a45e");
        for(var bx=0;bx<5;bx++) {
          for(var by=0;by<3;by++) {
            A.rr(ctx,404+bx*6,190+by*12,3,5,1,"#f2d17d");
            A.rr(ctx,493+bx*5,160+by*16,3,5,1,"#e8c36b")
          }
        }
      }
      ctx.restore();
      A.rr(ctx,389,89,152,174,8,"rgba(0,0,0,0)","#d6b66e");
      A.rr(ctx,396,96,138,4,1,"#e8ca80","#f4dfa0");
      A.rr(ctx,214,55,172,99,7,"#9d8050","#e0c47e");
      A.rr(ctx,220,61,160,87,4,"#d4bd87","#80633d");
      A.rr(ctx,226,67,148,75,2,"#31574e","#e8d49a");
      if(variant===1) {
        A.text(ctx,"10101010",300,91,18,"#b8e4a0","center","bold");
        A.text(ctx,"01010101",300,119,18,"#b8e4a0","center","bold")
      } else {
        A.circle(ctx,248,86,8,"#e7cf91","#725537");
        A.line(ctx,248,77,248,96,2,"#725537");
        A.line(ctx,241,86,255,86,2,"#725537");
        A.circle(ctx,278,87,7,"#d9b866","#725537");
        A.circle(ctx,278,87,2,"#31574e");
        A.rr(ctx,299,79,13,16,2,"#dabd79","#725537");
        A.line(ctx,305,79,305,95,2,"#725537");
        A.tri(ctx,327,96,336,78,345,96,"#d9bd7d","#725537");
        A.circle(ctx,359,86,7,"#d9b866","#725537");
        A.circle(ctx,359,86,2,"#31574e");
        A.text(ctx,"∿  △  ○  □",300,132,14,"#e3ce98","center","bold")
      }
      A.rr(ctx,48,103,94,77,7,"#907344","#d8bb72");
      A.rr(ctx,54,109,82,65,4,"#254c45","#c5a567");
      A.circle(ctx,95,143,29,"rgba(6,20,18,.3)");
      if(variant===0) {
        A.circle(ctx,95,138,21,"#a77a27","#efce70");
        A.circle(ctx,95,131,13,"#d8ad4c","#f2d47c");
        A.circle(ctx,95,147,17,"#bb8b32","#f0cc68");
        A.circle(ctx,95,124,7,"#edcc70","#fff0aa");
        for(var k=0;k<3;k++) {
          A.line(ctx,80,141+k*5,67,148+k*8,2,"#e2bf68");
          A.line(ctx,110,141+k*5,123,148+k*8,2,"#e2bf68")
        }
        A.line(ctx,88,133,102,133,1,"#fff0aa");
        A.circle(ctx,95,116,7,"#f1d376","#ffe8a0")
      } else {
        A.line(ctx,95,138,75,121,3,"#aebfba");
        A.line(ctx,95,138,115,121,3,"#aebfba");
        A.line(ctx,95,138,75,155,3,"#aebfba");
        A.line(ctx,95,138,115,155,3,"#aebfba");
        A.rr(ctx,84,131,22,14,4,"#a7bbb6","#e3d080");
        A.circle(ctx,75,121,8,"#4d6e68","#d7c979");
        A.circle(ctx,115,121,8,"#4d6e68","#d7c979");
        A.circle(ctx,75,155,8,"#4d6e68","#d7c979");
        A.circle(ctx,115,155,8,"#4d6e68","#d7c979");
        A.circle(ctx,95,138,3,"#87edb1");
        A.circle(ctx,102,136,2,"#f0d26c")
      }
      A.rr(ctx,49,315,43,12,3,"#715536","#d0aa62");
      A.rr(ctx,60,302,22,17,3,"#907044","#d0aa62");
      if(variant===0) {
        ctx.save();
        ctx.globalAlpha=.16;
        A.circle(ctx,71,275,29,"#ff9b32");
        ctx.restore();
        A.rr(ctx,67,269,8,39,2,"#79532e","#d6ad61");
        A.tri(ctx,71,266,59,286,71,282,"#ed7731","#ffbd50");
        A.tri(ctx,71,266,71,286,82,281,"#ffd45d","#fff0a0");
        A.circle(ctx,71,278,5,"#fff09a")
      } else {
        A.line(ctx,71,265,71,285,3,"#ad925d");
        ctx.save();
        ctx.globalAlpha=.14;
        A.circle(ctx,71,292,27,"#fff0a2");
        ctx.restore();
        A.circle(ctx,71,293,13,"#f4e7a8","#fff4c6");
        A.circle(ctx,71,293,8,"#fff5ce","#fff9df");
        A.line(ctx,66,295,71,288,1,"#8d7447");
        A.line(ctx,71,288,76,295,1,"#8d7447");
        A.line(ctx,71,305,71,311,2,"#ad925d")
      }
      A.rr(ctx,91,466,198,22,5,"#8d754f","#d4b776");
      A.rr(ctx,300,478,116,20,5,"#8d754f","#d4b776");
      A.rr(ctx,143,486,95,15,4,"#715a3d","#c8a966");
      A.rr(ctx,387,496,87,15,4,"#715a3d","#c8a966");
      A.sarcophagus(ctx,190,480,200,variant===1);
      A.statue(ctx,430,500,200,variant===1?"gold":"marble");
      A.rr(ctx,272,477,96,18,8,"#a8864e","#dfc27a");
      A.egg(ctx,320,485,95,variant===1?"cracked":"stone")
    }
  },
   {
    id:"renaissance",name:"RENAISSANCE GALLERY",sub:"Old masters, new gadgets",diffs:[
       {
        id:"plane",x:500,y:306,r:90,label:"The da Vinci flyer became a jet"
      },
       {
        id:"statue",x:188,y:731,r:85,label:"The statue is wearing a VR headset"
      },
       {
        id:"painting",x:795,y:352,r:80,label:"The landscape painting turned pixelated"
      },
       {
        id:"thief",x:813,y:796,r:75,label:"The thief is hiding behind the pedestal"
      },
       {
        id:"chandelier",x:188,y:176,r:70,label:"The chandelier became a disco ball"
      },
       {
        id:"plant",x:509,y:833,r:70,label:"The palm became a fern"
      },
       {
        id:"sign",x:795,y:115,r:75,label:"The sign now says ARCADE"
      }
    ],paint:function(ctx,w,h,variant,t) {
      var A=window.Art;
      var g=ctx.createLinearGradient(0,0,0,400);
      g.addColorStop(0,"#49304f");
      g.addColorStop(1,"#73516a");
      ctx.fillStyle=g;
      ctx.fillRect(0,0,w,h);
      ctx.fillStyle="#38243f";
      ctx.fillRect(0,0,w,18);
      ctx.fillStyle="#896a7d";
      ctx.fillRect(0,18,w,7);
      ctx.fillStyle="#5c3e5b";
      ctx.fillRect(0,270,w,120);
      ctx.fillStyle="#9c7b83";
      ctx.fillRect(0,270,w,8);
      for(var x=24;x<560;x+=106) {
        A.rr(ctx,x,44,74,218,3,"#583b57","#a87955");
        A.rr(ctx,x+6,51,62,204,2,"#694864","#98705f");
      }
      ctx.fillStyle="#543a43";
      ctx.fillRect(0,390,w,150);
      var fg=ctx.createLinearGradient(0,390,0,540);
      fg.addColorStop(0,"#9d6243");
      fg.addColorStop(1,"#55342e");
      ctx.fillStyle=fg;
      ctx.fillRect(0,390,w,150);
      for(var i=0;i<7;i++) {
        var yy=397+i*22;
        A.line(ctx,0,yy,560,yy,2,"#bd8355");
      }
      for(var j=0;j<8;j++) {
        var xx=j*82+((j%2)*30);
        A.line(ctx,xx,390,xx-55,540,1,"#734634");
      }
      A.rr(ctx,0,382,560,12,2,"#c09365","#563a3c");
      for(var k=0;k<4;k++) {
        A.rr(ctx,16+k*142,285,126,82,5,"#573c50","#b78a5b");
        A.rr(ctx,21+k*142,290,116,72,3,"#74516a","#d0a56c");
      }
      A.rr(ctx,356,119,178,143,4,"#9b693e","#e4bd77");
      A.rr(ctx,363,126,164,129,2,"#4d302d","#734729");
      A.rr(ctx,370,133,150,115,0,"#88b8c5","#d8b778");
      if(!variant) {
        A.circle(ctx,486,156,15,"#f5d477");
        A.tri(ctx,370,219,430,168,477,219,"#51754f");
        A.tri(ctx,414,219,476,174,520,219,"#637c4b");
        A.tri(ctx,370,238,445,204,520,238,"#477c86");
        A.line(ctx,380,231,498,231,3,"#91c7be");
      } else {
        ctx.fillStyle="#7fb6c5";
        ctx.fillRect(370,133,150,115);
        ctx.fillStyle="#f5d46d";
        ctx.fillRect(478,143,24,24);
        ctx.fillStyle="#597a4b";
        ctx.fillRect(370,193,36,24);
        ctx.fillRect(394,181,36,36);
        ctx.fillRect(418,169,36,48);
        ctx.fillRect(442,193,42,24);
        ctx.fillRect(478,181,42,36);
        ctx.fillStyle="#3f7781";
        ctx.fillRect(370,217,150,31);
        ctx.fillStyle="#e1b45d";
        ctx.fillRect(466,208,12,12);
        ctx.fillRect(478,196,12,12);
        ctx.fillRect(490,208,12,12);
        ctx.fillRect(478,220,12,12);
      }
      A.sign(ctx,445,62,160,variant?"ARCADE":"GALLERY","#60394b","#f1d59c");
      A.line(ctx,230,0,250,124,3,"#5a4132");
      A.line(ctx,330,0,310,124,3,"#5a4132");
      A.plane(ctx,280,165,170,variant?"jet":"daVinci");
      A.line(ctx,105,0,105,48,3,"#d4b776");
      if(!variant) {
        A.line(ctx,105,48,105,75,5,"#c69c53");
        A.circle(ctx,105,54,6,"#f2d783");
        A.line(ctx,105,57,73,71,4,"#c69c53");
        A.line(ctx,105,57,137,71,4,"#c69c53");
        A.line(ctx,73,71,66,88,3,"#d7b966");
        A.line(ctx,137,71,144,88,3,"#d7b966");
        A.circle(ctx,66,84,5,"#ffd879");
        A.circle(ctx,144,84,5,"#ffd879");
        A.tri(ctx,93,76,105,92,117,76,"#d8c8ed","#cda958");
        A.tri(ctx,74,92,82,109,90,92,"#d8c8ed","#cda958");
        A.tri(ctx,120,92,128,109,136,92,"#d8c8ed","#cda958");
      } else {
        ctx.save();
        ctx.globalAlpha=.16;
        A.tri(ctx,105,100,36,196,174,196,"#b8e4ff");
        A.tri(ctx,105,100,165,195,235,195,"#ff8bd0");
        ctx.restore();
        A.circle(ctx,105,91,34,"#aebac7","#eee0bb");
        A.circle(ctx,105,91,29,"#7f91a3","#d9d4c7");
        for(var q=-24;q<=24;q+=12) {
          A.line(ctx,105+q,64,105+q,118,1,"#dfe5e7");
          A.line(ctx,78,91+q,132,91+q,1,"#dfe5e7");
        }
        A.circle(ctx,78,68,3,"#ff668d");
        A.circle(ctx,133,77,3,"#ffe16e");
        A.circle(ctx,83,111,3,"#75f0d0");
        A.circle(ctx,127,111,3,"#92aaff");
      }
      A.statue(ctx,105,500,200,variant?"vr":"marble");
      A.plant(ctx,285,505,130,variant?"fern":"palm");
      A.rr(ctx,414,426,84,82,4,"#8a654a","#d0a56d");
      A.rr(ctx,404,420,104,13,3,"#bd9160","#e0bd7d");
      A.rr(ctx,423,508,66,12,3,"#674632","#c39965");
      A.rr(ctx,435,399,40,22,8,"#9d704b","#d8b572");
      A.rr(ctx,441,383,28,20,7,"#b38959","#e2c47d");
      A.circle(ctx,455,380,8,"#c39a5b","#e2c47d");
      if(variant)A.thief(ctx,470,505,170,"hide");
      A.rr(ctx,414,438,84,70,3,"#76513e","#d0a56d");
      A.rr(ctx,421,445,70,54,2,"#875e43","#b58a59");
      A.rr(ctx,0,0,560,10,0,"#33243a");
    }
  }
];
