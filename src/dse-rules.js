// Local JUPAS HKDSE, 2027/28. Match the exact programme identifier, provider,
// route and intake. The matrix comes from the programme-specific numeric
// tables, or the GER table only where the programme explicitly refers to it.
const rules=new Map();
function group(codes,first="*",second="*",min=3,allowM=true) {
  for (const code of codes.split(" ")) {
    rules.set("JS"+code,{slots:[first,second].filter(Boolean),min,allowM});
  }
}
const sciences="bio chem phy";
const stem="bio chem phy ict";
const stemMath=stem+" M";
const sciencesMath=sciences+" M";
group("1000 1001 1002 1005 1007 1012 1013 1014 1017 1018 1019 1026 1027 1040 1041 1042 1043 1044 1061 1062 1070 1071 1072 1074 1102 1103 1104 1106 1108 1109 1111 1112 1113 1120 1123");
group("1050 1051 1052 1053 1211 1300 6119 6303 6315 6339 6353 6377 6482 6858 6901 6925 6937 6987",sciences);
group("1063 1204 1205 1218 1221 4412 4434 4470",stemMath);
group("1200","bio chem econ phy M","bio chem econ phy M");
group("1201 4408 4462 4472",stemMath+" design");
group("1206",stemMath+" bafs");
group("1207 1208","chem design phy M");
group("1210","chem design phy");
group("1216 1219",stemMath+" design econ");
group("1217",stemMath+" design",stemMath+" design");
group("1801","bio","chem");
group("1805 1806 1807 2410 4550 4725 5811 6107 6456 6626 6949","bio chem");
group("2010 2025 2030 2050 2110 2120 2310 2330 2340 2370 2510 2620 2660 2810 2910 2920 2930 2940 2950 2960");
group("2420 6494","chem");
group("3000 3003 3004 3005 3006 3007 3008 3030 3050 3060 3070 3080 3130 3140 3150 3160 3170 3180 3211 3214 3220 3223 3236 3237 3240 3242 3243 3250 3255 3290 3310 3320 3337 3375 3478 3569 3612 3624 3636 3648 3739 3741 3789 3791 3868 3923 3997");
group("4006 4018 4032 4044 4056 4068 4070 4082 4094 4100 4109 4111 4123 4136 4202 4214 4226 4238 4240 4252 4254 4264 4276 4320 4329 4331 4343 4372 4386 4416 4428 4458 4468 4513 4537 4542 4750 4760 4801 4812 4824 4836 4838 4848 4850 4858 4862 4874 4886 4892 4893 4898 4903");
group("4361 4719 6884","M");
group("4446 4460 4601 5101 5102 5103 5118 5181",sciencesMath);
group("5212 5220 5230 5240 5250 5260 5270 5282 5711 5901 6793",stem);
group("5300 5311 5312 5313 5314 5315 5316 5317 5318 5331 5332 5411 5412 5712 5812 5814 5822");
group("5813",sciencesMath+" econ");
group("6004 6016 6028 6042 6054 6066 6078 6080 6092 6133 6157 6224 6236 6248 6250 6274 6286 6406 6418 6468 6705 6717 6731 6743 6755 6767 6779 6781 6808 6810 6822 6860 6896");
group("6200 6298 6999",stem+" econ");
group("6688",sciencesMath,sciencesMath);
group("6846",stem+" econ bafs");

group("7101 7123 7133 7204 7211 7212 7213 7214 7215 7216 7225 7301 7302 7303 7304 7305 7306 7307 7503 7606 7709 7802 7905","*","*",2);
group("8001 8002 8003 8004 8005 8006 8010 8013 8651 8663 8674 8675 8685 8686 8687 8688 8726 8727","*","*",2);
group("8009 8714",stemMath,"*",2);
group("8702",sciences+" geog","*",2);
group("8007","bafs econ","*",[3,2]);
group("8008",stem,"*",[3,2]);
group("8011",sciences,"*",[3,2]);
group("8012","tourism geog","*",[3,2]);
group("4648",sciencesMath+" geog","*",[4,3]);
group("4733","M","*",[5,4]);
group("6602",stem+" design living food","*",[4,3]);
group("6729","M","*",[4,3]);
group("9009 9010 9011 9013 9016 9019 9210 9220 9230 9240 9262 9266 9276 9280 9291 9294 9520 9530 9540 9550","*","*",2);

group("4501 4502","bio chem","*",3,false);
group("4525","chem","*",3,false);
group("4682","M","bio chem econ geog ict phy food",[4,3]);
group("4690","phy","bio chem econ geog ict food M",[4,3]);
group("9560 9580 9719 9720 9731 9732 9733 9776 SU12 SU14 SU15 SU18 SU40 SU50 SU55 SU61 SU66 SU67 SU69 SU70 SU72 SU75 SU77 SU78 SU79 SU90 SU93 SU95 SU96 SU97","*","*",2);
group("SA01 SA02 SA03 SA04 SA05 SA06 SC02 SH01 SH02 SH03 SH04 SH05 SH06 ST01 ST02 ST04 ST05 ST06 ST07 SV01 SV02 SV03 SV04 SV07 SV08 SV09 SV13 SV14 SW01 SW02 SY01 SY02 SY03","*",null,2,false);
group("ST03",sciences,null,3,false);
group("ST08",sciences,null,2,false);
group("SV05 SV10",sciencesMath,null,2);

const subsidised={A:"聖方濟各大學",C:"香港珠海學院",H:"香港恒生大學",T:"東華學院",U:"香港都會大學",V:"香港高等教育科技學院",W:"香港伍倫貢學院",Y:"香港樹仁大學"};
const providers={1:"香港城市大學",2:"香港浸會大學",3:"香港理工大學",4:"香港中文大學",5:"香港科技大學",6:"香港大學",7:"嶺南大學",8:"香港教育大學",9:"香港都會大學"};
export function jupasRule(row,marks) {
  if(row.year!=="2027/28" || !row.route.includes("JUPAS")) return;
  const code=row.code;
  if ((code[2]==="S"?subsidised[code[3]]:providers[code[2]])!==row.institution) return;
  if(code==="JS6365") return {slots:[sciences,"*"],min:3,allowM:true};
  if(code==="JS1202") return {slots:["chem",marks.math>=3?"*":"bio bafs design ict phy"],min:3,allowM:true};
  return rules.get(code);
}
