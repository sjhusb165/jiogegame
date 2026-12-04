export default {
async fetch(x,env){


//跨域请求头
const gohomel = {
"Access-Control-Allow-Origin": "*",
"Access-Control-Allow-Methods": "POST, OPTIONS",
"Access-Control-Allow-Headers": "Content-Type",
"Content-Type": "application/json"
};


if (x.method === "OPTIONS") {
return new Response("wtf",{headers : gohomel});};

if (x.method === "POST") {
try{

//综合变量  
//查更jc币
let body = await x.json();
//用户信息登录
let useweb = body.xioyima || body.code;
//用户信息
let user = await env.GEJ.prepare("SELECT * FROM users WHERE code = ?").bind(useweb).first();


if (body.whyhomea === "/bianjc") {
  
await env.GEJ.prepare("UPDATE users SET jcbisu = ? WHERE code = ?").bind(body.newjc, body.code).run();
return new Response(JSON.stringify({ success: true }), { headers: gohomel });
};

//老虎机
if(body.whyhomea === "laohujijc"){
//id
let usercode = body.code;
//倍率
let laobalijs = body.laobalijs;
//投注
let usertoujs = body.usertou;
//idjc前查
let user = await env.GEJ.prepare("SELECT * FROM users WHERE code = ?").bind(usercode).first();
//前jc
 let userjc = Number(user.jcbisu); 
//待返回jc数
let newjc = null;
//现倍后
let newojca = null;

//计算jc
if (laobalijs >= 1) {
newojca = usertoujs * laobalijs;
newjc = userjc + newojca;
} else {
newjc = userjc - usertoujs + (usertoujs * laobalijs);
}


await env.GEJ.prepare("UPDATE users SET jcbisu = ? WHERE code = ?").bind(newjc, usercode).run();

let me = await env.GEJ.prepare("SELECT jcbisu FROM users WHERE code = ?").bind(usercode).first();
newojca = me.jcbisu;

return  new Response(JSON.stringify({
code : usercode,
newjchtml : me.jcbisu - userjc,
jaijcv : newojca
}),{headers:gohomel});
}


//校验登录码
if (user) {
return new Response(JSON.stringify({
  success: true,
  message: "校验成功，正在尝试登录中",
  jcbisu: user.jcbisu,
  onlyi : user,
  usersuo : useweb  
}), { headers: gohomel }); 

} else {
return new Response(JSON.stringify({
  success: false,
  message: "识别码不存在，请重新输入"
}), { headers: gohomel });

};}catch (error) {
return new Response(JSON.stringify({
success: false,
message: "服务器解析出错" + error.message;
}), { status: 500, headers: gohomel });
}

//老虎机
};


}




}



  

