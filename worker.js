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
//查更jc币
let body = await x.json();
  
if (body.whyhomea === "/bianjc") {
  
await env.GEJ.prepare("UPDATE users SET jcbisu = ? WHERE code = ?").bind(body.newjc, body.code).run();
return new Response(JSON.stringify({ success: true }), { headers: gohomel });
};

let useweb = body.xioyima;
let user = await env.GEJ.prepare("SELECT * FROM users WHERE code = ?").bind(useweb).first();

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
message: "服务器解析出错"
}), { status: 500, headers: gohomel });
}



}


}




}



  

